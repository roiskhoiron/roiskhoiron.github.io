import { p, ul, ol, b, quote, table, vs, checks, story, chat, fig, node, arr, row, receipt, hub, range, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w42-25-mengajak-qa-sejak-awal',
    title: 'Mengajak QA Sejak Awal, Ketika Rancangannya Masih di Kertas',
    excerpt: 'Dua puluh menit bersama QA sebelum menulis kode bisa mengubah rancangan dengan satu coretan. Ada harganya, dan ada pekerjaan yang tidak membutuhkannya.',
    tags: ['QA', 'Perencanaan'],
    lead: 'Pertanyaan QA hampir selalu bagus. Yang sering buruk adalah waktu datangnya. Kabar baiknya, waktu adalah bagian yang bisa kamu atur.',
    sections: [
      { id: 'urutan', title: 'Memindahkan pertanyaan ke depan', body:
        p('Bayangkan fitur berikutnya adalah kirim saldo ke teman. Kebiasaan lamamu: tulis kode, coba sendiri, serahkan, tunggu tiketnya pulang. Kali ini kamu menarik kursi ke meja QA sebelum ada satu baris pun, membawa kertas dengan dua kotak bertuliskan “pengirim” dan “penerima”.',
          'Kamu bercerita tiga menit. Lalu pertanyaan berdatangan. Kalau penerimanya sudah menutup akun? Kalau mengirim ke diri sendiri? Kalau dua kiriman terjadi bersamaan dan saldonya hanya cukup untuk satu? Fitur lama mana yang ikut membaca angka saldo?',
          'Pertanyaan-pertanyaan itu akan muncul juga dalam urutan lama. Bedanya, saat ini belum ada yang perlu dibongkar.') },
      { id: 'pilah', title: 'Sembilan pertanyaan, dua yang mengubah gambar', body:
        p('Sebagian besar pertanyaan tidak mengguncang apa pun. Setelah dicatat, pilah menurut akibatnya:') +
        table(['Jenis', 'Contoh', 'Yang kamu lakukan'],
          ['Mengubah rancangan', 'Penerima sudah menutup akun', 'Coret dan gambar ulang sekarang'],
          ['Menunggu jawaban orang lain', 'Batas kirim per hari', 'Tulis nama penjawabnya'],
          ['Menjadi bahan uji', 'Kirim ke diri sendiri', 'Tempel di tiket'],
          ['Di luar cakupan', 'Kirim terjadwal', 'Catat sebagai usulan']) +
        p('Pertanyaan tentang akun yang ditutup mengubah gambar, karena uang yang terkirim harus punya tempat. Kamu menambahkan satu kotak: periksa penerima lebih dulu, tahan kirimannya, dan kembalikan kalau gagal. Mengubah rancangan pada saat itu berarti mencoret satu kotak dan menggambar kotak lain di sebelahnya.') },
      { id: 'kenapa', title: 'Kenapa harus orang QA', body:
        p('Kamu bisa saja bertanya kepada sesama programmer, dan itu juga berguna. Hanya saja, mereka cenderung membahas ' + b('bagaimana membuatnya') + ': tabelnya apa, pustakanya apa. Orang QA terbiasa bertanya ' + b('bagaimana rusaknya') + '. Kepala mereka penuh dengan sisa kecelakaan dari fitur-fitur sebelumnya.') +
        hub('Pertanyaan yang biasa dibawa QA', 'Enam arah yang jarang muncul bersamaan di kepala satu orang.', 'Kirim saldo', 'rancangan di kertas',
          ['Orang', 'Siapa lagi yang terlibat?'],
          ['Keadaan', 'Akun tutup, saldo pas-pasan'],
          ['Waktu', 'Bersamaan atau terlambat'],
          ['Batal', 'Bisakah ditarik kembali?'],
          ['Fitur lama', 'Siapa yang membaca saldo?'],
          ['Kabar', 'Apa yang dilihat pengguna?']) },
      { id: 'harga', title: 'Harganya nyata', body:
        p('Jangan menjual cara ini sebagai sesuatu yang gratis. QA meninggalkan pekerjaan orang lain untuk duduk bersamamu, dan antreannya bisa menumpuk. Kodemu mulai lebih lambat. Beberapa pertanyaan tidak terjawab hari itu juga karena harus menunggu bagian keuangan, dan menunggu terasa lebih berat daripada mengetik.',
          'Orang yang menghitung kemajuan dari jumlah kode akan melihat hari pertama yang kosong. Jelaskan apa yang kamu dapat: dua perubahan rancangan yang tidak perlu dibongkar di akhir. Kalau diminta bukti, tunjukkan riwayat tiket fitur sebelumnya dan tandai temuan yang sebenarnya bisa ditanyakan di kertas.') },
      { id: 'hasil', title: 'Hasil yang masuk akal untuk diharapkan', body:
        p('Tiketmu mungkin tetap kembali. Ada hal yang baru terlihat setelah aplikasinya bisa disentuh. Yang berubah biasanya ' + b('jenis') + ' kembalinya. Dari “seluruh alurnya harus diulang” menjadi “tulisan di tombolnya membingungkan”.',
          'Ada perubahan lain yang lebih sulit diukur. QA yang ikut sejak awal menguji dengan pemahaman tentang alasan di balik rancangan. Ia tidak lagi menemukan fiturmu sebagai kotak tertutup. Percakapan kalian pun dimulai dari sisi meja yang sama, sebelum ada yang harus dipertahankan.') },
      { id: 'kapan', title: 'Kapan layak, kapan tidak', body:
        p('Layak untuk fitur yang memindahkan uang, mengubah data penting, melewati banyak layar, atau menyentuh aturan yang belum tertulis. Tidak perlu untuk mengganti teks, merapikan jarak, atau menambah satu kolom yang hanya ditampilkan.',
          'Kalau QA sedang kewalahan, pertemuannya bisa diganti dengan satu gambar dan tiga kalimat di pesan, ditambah pertanyaan: “Apa yang pertama terpikir bakal rusak?” Hasilnya tidak selengkap duduk bersama, dan masih jauh lebih baik daripada menunggu sampai semuanya jadi.',
          'Mulai dari fitur berikutnya yang membuatmu agak gugup. Rasa gugup itu biasanya berarti ada pertanyaan yang belum bisa kamu sebutkan, dan ada orang yang pekerjaannya memang menyebutkannya.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w42-26-belum-ada-yang-bisa-diuji',
    title: '“Mana Aplikasinya?” Saat Kamu Datang Hanya Membawa Kertas',
    excerpt: 'Pertama kali mengajak QA bicara sebelum ada kode, suasananya bisa canggung. Begini cara membuka percakapannya dan mendapatkan pertanyaan yang berguna.',
    tags: ['QA', 'Komunikasi'],
    lead: 'Orang di seberang meja melihat tanganmu, mencari HP atau laptop. Kamu hanya memegang selembar kertas dan pulpen, dan untuk beberapa detik tidak ada yang tahu harus mulai dari mana.',
    sections: [
      { id: 'canggung', title: 'Percakapan yang belum punya bentuk', body:
        chat('Kursi yang baru ditarik', 'Kebingungannya masuk akal. Biasanya kamu datang ketika semuanya sudah jadi.',
          { who: 'Kamu', text: 'Ada dua puluh menit?', me: true },
          { who: 'QA', text: 'Boleh. Mana aplikasinya?' },
          { who: 'Kamu', text: 'Belum ada. Kodenya juga belum.', me: true },
          { who: 'QA', text: 'Terus aku nguji apa?' }) +
        p('Jawaban untuk pertanyaan terakhir itu: rencananya. Hanya saja, kebanyakan orang belum pernah diminta menguji rencana. Bagi QA, ajakan ini bisa terdengar seperti pekerjaan tambahan, atau malah seperti jebakan supaya ia ikut bertanggung jawab kalau rancangannya keliru.') },
      { id: 'terjadi', title: 'Yang sedang dipelajari kedua pihak', body:
        p('Kamu sedang belajar memperlihatkan sesuatu yang belum rapi. Itu tidak nyaman bagi orang yang terbiasa menyerahkan pekerjaan setelah berfungsi. QA sedang belajar memberi pertanyaan tanpa layar untuk ditunjuk.',
          'Karena sama-sama baru, percakapan pertama sering terasa kering. Ada jeda. Ada pertanyaan yang terlalu umum. Jangan menilai cara ini dari satu pertemuan. Pada pertemuan kedua atau ketiga, kalian biasanya sudah punya irama, dan QA mulai datang dengan pertanyaan yang disiapkan sejak pagi.') },
      { id: 'mulai', title: 'Sepuluh menit pertamanya', body:
        p('Ambil contoh fitur titip paket di pos satpam perumahan. Kurir menitipkan, satpam mencatat, penghuni mengambil.') +
        story('Dari kertas kosong ke pertanyaan pertama', 'Menitnya contoh. Yang penting gambarnya hadir sebelum penjelasan panjang.',
          { at: 'Menit 0–1', title: 'Sebut tujuannya', text: '“Aku mau tahu apa yang bakal rusak sebelum kutulis.”' },
          { at: 'Menit 1–4', title: 'Gambar tiga kotak', text: 'Kurir, satpam, penghuni. Beri anak panah di antaranya.' },
          { at: 'Menit 4–5', title: 'Serahkan pulpennya', text: 'Biarkan QA mencoret langsung di atas gambarmu.', tag: 'kunci' },
          { at: 'Menit 5–10', title: 'Tunjuk satu kotak', text: '“Kalau satpamnya ganti sif sebelum paket diambil?”', mood: 'up' }) +
        p('Menyerahkan pulpen terdengar sepele, tetapi mengubah banyak hal. Selama pulpen di tanganmu, gambar itu milikmu dan orang lain hanya berkomentar. Setelah berpindah, ia menjadi milik bersama.') },
      { id: 'pancing', title: 'Kalau pertanyaannya belum keluar', body:
        p('Ada kalanya QA memandangi kertas dan berkata, “Kayaknya aman.” Jangan langsung lega. Tanyakan sesuatu yang bisa dijawab dari ingatan:') +
        ul('“Fitur mana yang mirip ini, dan dulu rusaknya di mana?”',
          '“Kalau kamu mau merusaknya, dari kotak mana mulainya?”',
          '“Siapa yang bakal menelepon duluan kalau ini salah?”',
          '“Bagian mana yang paling merepotkan untuk diuji nanti?”') +
        p('Pertanyaan pertama sering paling ampuh. Orang lebih mudah mengingat kecelakaan daripada membayangkannya. Untuk titip paket, mungkin yang keluar adalah cerita tentang dua penghuni bernama sama, atau foto paket yang gagal terunggah karena sinyal di pos lemah.') },
      { id: 'tahan', title: 'Dua hal yang perlu kamu tahan', body:
        p('Tahan keinginan untuk menjawab. Setiap pertanyaan yang langsung kamu bantah dengan “itu nggak mungkin” akan mengurangi keberanian untuk pertanyaan berikutnya. Tulis dulu semuanya, bahas belakangan.',
          'Tahan juga keinginan untuk menjelaskan teknologinya. Begitu kamu bercerita tentang tabel dan antrean pesan, percakapan berpindah ke wilayahmu dan QA akan lebih banyak mengangguk. Tetaplah pada kejadian: siapa, melakukan apa, lalu apa akibatnya.',
          'Untuk pertanyaan yang tidak bisa kamu jawab, cukup katakan “belum tahu”, lalu tulis siapa yang mungkin tahu. Mengaku belum tahu saat ini hampir tidak berbiaya.') },
      { id: 'tutup', title: 'Menutupnya supaya orangnya mau diajak lagi', body:
        p('Akhiri tepat waktu, walau masih seru. Sebutkan apa yang berubah karena pertemuan ini: “Kotak satpam jadi butuh serah terima sif. Tanpa kamu, itu baru ketahuan setelah jadi.” Kalimat itu menunjukkan bahwa dua puluh menitnya terpakai.',
          'Foto kertasnya, tempel di tiket, dan sebut nama QA sebagai orang yang ikut merancang. Nama itu tanda penghargaan. Tanggung jawab atas rancangannya tetap di tanganmu, dan ada baiknya itu diucapkan dengan jelas supaya ajakanmu tidak lagi terasa seperti jebakan.',
          'Kalau fiturnya ternyata kecil dan pertanyaannya habis dalam empat menit, bubar saja. Sisa enam belas menit adalah hadiah untuk kalian berdua.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w42-27-pertanyaan-sama-harga-berbeda',
    title: 'Pertanyaan yang Sama, Harga yang Berbeda',
    excerpt: 'Satu pertanyaan bisa dijawab dengan coretan, bongkar pasang, atau permintaan maaf. Yang menentukan harganya adalah kapan pertanyaan itu diajukan.',
    tags: ['Perencanaan', 'Kualitas'],
    lead: '“Kalau orangnya batal datang, slotnya ke mana?” Kalimat itu tidak berubah satu huruf pun dari awal proyek sampai setelah rilis. Tagihannya yang berubah.',
    sections: [
      { id: 'prinsip', title: 'Jawaban makin mahal karena makin banyak yang bersandar', body:
        p('Ambil aplikasi donor darah yang mengatur jadwal pendonor. Pertanyaan tentang slot yang batal bisa muncul kapan saja. Isi jawabannya kurang lebih sama: slot dilepas dan ditawarkan kepada orang berikutnya. Yang berbeda adalah berapa banyak hal yang sudah berdiri di atas anggapan bahwa semua orang pasti datang.') +
        table(['Ditanyakan saat', 'Bentuk jawabannya', 'Yang ikut berubah'],
          ['Masih di kertas', 'Satu coretan', 'Gambar'],
          ['Kode sedang ditulis', 'Menulis ulang satu bagian', 'Kode'],
          ['Kode sudah jadi', 'Bongkar pasang dan uji ulang', 'Kode, tes, jadwal'],
          ['Sudah dipakai orang', 'Perbaikan dan permintaan maaf', 'Kode, data, petugas, kepercayaan']) +
        p('Prinsipnya: ' + b('harga sebuah pertanyaan ditentukan oleh apa saja yang sudah dibangun di atas jawabannya.') + ' Waktu hanya terlihat sebagai penyebab karena seiring waktu, makin banyak yang dibangun.') },
      { id: 'kenapa', title: 'Bagian yang paling mahal jarang kodenya', body:
        p('Mengubah kode setelah jadi memang merepotkan, tetapi masih bisa ditaksir. Yang membengkak adalah sisanya. Data yang telanjur tersimpan dengan bentuk lama harus dirapikan. Petugas yang sudah dilatih harus diberi tahu cara baru. Poster di ruang tunggu harus dicetak ulang.',
          'Ada juga biaya yang tidak tercatat, yaitu keengganan. Setelah sesuatu berdiri, orang cenderung menyesuaikan pertanyaan supaya tidak perlu membongkar. “Ya sudah, petugasnya saja yang menelepon kalau ada yang batal.” Kalimat itu terdengar hemat, dan menambah satu pekerjaan harian untuk seseorang selama bertahun-tahun.') },
      { id: 'jahit', title: 'Penjahit bertanya sebelum menggunting', body:
        p('Penjahit kebaya menghabiskan banyak waktu dengan meteran dan pertanyaan. Mau dipakai duduk lama? Nanti pakai sepatu hak? Kainnya boleh susut? Baginya, satu guntingan memisahkan dua dunia. Sebelum digunting, semua bisa berubah dengan kapur. Setelahnya, kesalahan harus disembunyikan di lipatan.',
          'Pekerjaanmu punya guntingannya sendiri. Bentuk data yang disimpan adalah salah satunya. Alamat layanan yang dipakai aplikasi lain juga begitu, demikian pula janji yang sudah diumumkan. Kenali titik-titik itu, lalu kumpulkan pertanyaan sebelum melewatinya.') +
        fig('Tiga guntingan dalam sebuah fitur', 'Pertanyaan yang menyangkut kotak bertanda sebaiknya selesai sebelum kotaknya dilewati.',
          row(node('Gambar', 'bebas dicoret'), arr(), node('Bentuk data', 'guntingan pertama', true), arr(), node('Dipakai tim lain', 'guntingan kedua', true), arr(), node('Diumumkan', 'guntingan ketiga', true))) },
      { id: 'jangan', title: 'Tidak semua pertanyaan perlu didahulukan', body:
        p('Kalau semuanya harus dijawab di awal, fiturnya tidak akan pernah mulai. Sebagian pertanyaan tetap murah sampai akhir, dan menjawabnya terlalu cepat malah membuang waktu. Pakai pertanyaan pembanding ini: “Kalau jawabannya ternyata lain, apa yang harus dibongkar?”') +
        vs('Memilah pertanyaan donor darah', 'Bisa menunggu', 'Tanyakan sekarang',
          ['Warna penanda slot penuh', 'Apa yang terjadi pada slot yang batal'],
          ['Isi kalimat pengingat', 'Apakah satu orang boleh punya dua jadwal'],
          ['Urutan tampilan lokasi', 'Siapa yang boleh melihat golongan darah'],
          ['Animasi saat berhasil', 'Apakah riwayat donor boleh dihapus']) +
        p('Kolom kanan semuanya menyentuh bentuk data atau hak akses. Itu tempat guntingan paling sulit disambung lagi.') },
      { id: 'retak', title: 'Kapan prinsip ini melemah', body:
        p('Kalau perubahan di tempatmu memang murah, jaraknya mengecil. Tim dengan tes otomatis yang baik, rilis kecil yang sering, dan sakelar fitur bisa menjawab banyak pertanyaan sambil berjalan. Mereka tetap berhati-hati pada data dan janji ke luar, tetapi tidak perlu gelisah tentang susunan layar.',
          'Ada juga pertanyaan yang jawabannya tidak tersedia di awal. Apakah pendonor lebih suka memilih jam atau cukup memilih pagi dan sore? Duduk berdiskusi tidak akan memberi tahu. Buat versi sederhananya, lihat orang memakainya, lalu ubah. Untuk pertanyaan semacam ini, menunggu adalah pilihan yang tepat.') },
      { id: 'pakai', title: 'Siapa yang pandai mengajukannya', body:
        p('Orang yang paling terlatih membuat pertanyaan “kalau begini bagaimana?” biasanya bekerja sebagai penguji. Selama ini kepandaian itu dipakai di titik paling mahal, yaitu ketika semuanya sudah berdiri. Memindahkannya ke depan tidak menambah keahlian baru di timmu. Kamu hanya memakainya saat harganya masih murah.',
          'Pada fitur berikutnya, tulis tiga pertanyaan yang paling kamu takutkan muncul di hari terakhir. Lalu ajukan hari ini, selagi jawabannya masih muat di selembar kertas. Kalau ketiganya sudah punya jawaban yang tertulis, mulailah menulis kode dengan tenang. Kalau satu saja membuatmu diam cukup lama, kamu baru menemukan guntingan yang nyaris salah tempat.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w42-28-diajak-awal-pasti-tidak-kembali',
    title: 'Mitos: Kalau QA Ikut dari Awal, Tiket Tidak Akan Kembali',
    excerpt: 'Melibatkan QA lebih awal mengurangi kejutan besar, tetapi tidak menghapus semua temuan. Ukur dengan harapan yang tepat supaya cara baiknya tidak ditinggalkan.',
    tags: ['QA', 'Harapan'],
    lead: 'Kamu sudah duduk bersama QA, menggambar, mencatat semua pertanyaannya. Dua pekan kemudian tiketnya tetap dibuka lagi. Rasanya seperti ditipu oleh saran yang bagus.',
    sections: [
      { id: 'janji', title: 'Janji yang terlalu besar', body:
        p('Mitos ini lahir dari niat baik. Orang yang ingin meyakinkan tim untuk mengubah cara kerja sering menjual hasilnya secara berlebihan: ajak QA dari awal, dan masalahnya hilang. Kalimat itu mudah dijual kepada atasan. Ia juga mudah dibuktikan salah.',
          'Ketika tiket pertama kembali, orang yang sejak awal ragu punya bahan untuk berkata, “Tuh, sama saja.” Cara kerja yang sebenarnya berguna lalu ditinggalkan, hanya karena gagal memenuhi janji yang tidak pernah bisa ia tepati.') },
      { id: 'sentuh', title: 'Hal yang tidak bisa terlihat di kertas', body:
        p('Ambil aplikasi pesan makanan untuk kantin pabrik. Sebelum menulis kode, kalian sudah membahas menu habis, jam istirahat yang berbeda, dan saldo yang kurang. Semua beres. Setelah aplikasinya bisa disentuh, muncullah temuan berikut:') +
        ul('Tombol Tambah dan Kurang terlalu rapat untuk jari yang memakai sarung tangan.',
          'Gambar menu lama terbuka, sehingga orang mengira layarnya macet.',
          'Setelah memesan, orang tidak yakin harus menunggu di meja atau di konter.',
          'Di bawah lampu pabrik, tulisan abu-abu nyaris tidak terbaca.') +
        p('Tidak ada percakapan yang bisa meramal semua ini. Kertas menunjukkan alur dan aturan dengan baik, tetapi tidak punya berat, kecepatan, atau silau. Temuan semacam itu hanya lahir dari pemakaian.') },
      { id: 'pindah', title: 'Yang berubah adalah jenis kembalinya', body:
        p('Daripada menghitung apakah tiket kembali, lihat apa yang dibawanya.') +
        vs('Isi tiket yang kembali', 'QA diajak di akhir', 'QA diajak di awal',
          ['Aturan jam istirahat belum terpikir', 'Tombol terlalu rapat'],
          ['Saldo bisa minus', 'Kalimat setelah memesan membingungkan'],
          ['Bentuk datanya harus diubah', 'Gambar perlu dikecilkan'],
          ['Rilis mundur sepekan', 'Rilis mundur sehari, atau tetap']) +
        p('Kolom kanan masih pekerjaan. Bedanya, semua bisa diselesaikan di tempatnya sendiri tanpa merobohkan bagian lain. ' + b('Kejutan besar berkurang, perbaikan kecil tetap ada.')) },
      { id: 'ukur', title: 'Ukuran yang lebih adil', body:
        p('Untuk tiga atau empat fitur, catat berapa lama perbaikan setiap kali tiket kembali. Perkiraan kasar sudah cukup.') +
        range('Lama perbaikan tiap kali tiket kembali', 'Angka contoh. Isi dengan catatan timmu sendiri.', 'jam', 24,
          { name: 'Alur harus diubah', from: 12, to: 24, note: 'kejutan besar' },
          { name: 'Aturan kecil terlewat', from: 3, to: 6 },
          { name: 'Rasa saat dipakai', from: 1, to: 3 }) +
        p('Kalau setelah beberapa fitur baris paling atas makin jarang terisi, cara ini bekerja, meskipun jumlah tiket yang kembali tidak berubah banyak. Bahkan bisa saja jumlahnya naik, karena QA kini punya waktu untuk memperhatikan hal yang dulu tidak sempat disentuh.') },
      { id: 'biaya', title: 'Apa ruginya mempercayai mitos ini', body:
        p('Kerugian pertama sudah disebut: cara yang baik dibuang terlalu cepat. Kerugian kedua lebih halus. Kalau tiket yang kembali dianggap kegagalan, orang akan mencari cara supaya tiket tidak kembali. QA mungkin mulai menyampaikan temuan lewat bisikan supaya catatannya tetap bersih, dan programmer mungkin menunda menyerahkan sampai semuanya sempurna. Angkanya membaik, aplikasinya tidak.',
          'Kerugian ketiga menimpa QA. Setelah ikut merancang, ia bisa merasa ikut bersalah untuk setiap bug yang lolos. Lama-lama undangan duduk di awal terasa seperti tanda tangan di surat perjanjian, dan ia mulai menghindarinya.') },
      { id: 'benar', title: 'Kapan mitosnya hampir benar', body:
        p('Untuk pekerjaan yang isinya aturan murni tanpa layar baru, pertemuan awal bisa menghapus hampir semua temuan. Menghitung potongan gaji, misalnya, bisa diselesaikan dengan selusin contoh yang disepakati lebih dulu. Kalau semua contoh cocok, jarang ada yang tersisa untuk dikembalikan.',
          'Untuk sisanya, sampaikan harapan yang lebih jujur sejak awal: “Tiketnya masih akan kembali. Yang ingin kita hilangkan adalah kejutan yang memaksa kita mengulang.” Kalimat itu memang kurang menggugah. Sebagai gantinya, ia masih benar ketika tiket pertama dibuka lagi, dan tidak ada yang perlu merasa ditipu.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w42-29-dua-puluh-menit-sebelum-kode',
    title: 'Dua Puluh Menit Bersama QA Sebelum Menulis Kode',
    excerpt: 'Susunan acara, contoh lengkap fitur ubah jadwal dokter gigi, cara menandai pertanyaan, dan format daftar yang bisa langsung ditempel di tiket.',
    tags: ['Perencanaan', 'Praktik'],
    lead: 'Pertemuan ini punya satu hasil: daftar pertanyaan yang sudah ditandai. Kalau pulang tanpa daftar itu, yang terjadi hanya mengobrol.',
    sections: [
      { id: 'susunan', title: 'Susunan dua puluh menitnya', body:
        table(['Menit', 'Yang terjadi', 'Siapa yang bicara'],
          ['0–3', 'Ceritakan fiturnya sambil menggambar', 'Kamu'],
          ['3–13', 'Kumpulkan pertanyaan tanpa dibantah', 'QA'],
          ['13–17', 'Tandai setiap pertanyaan', 'Berdua'],
          ['17–20', 'Tetapkan siapa menjawab apa', 'Berdua']) +
        p('Bawa kertas, pulpen dua warna, dan satu penanda waktu. Cukup berdua, atau bertiga dengan orang yang memahami aturan bisnisnya. Lebih dari itu, pertemuannya cenderung berubah menjadi rapat.') },
      { id: 'cerita', title: 'Menit 0–3: cerita yang cukup pendek', body:
        p('Contoh kita fitur ubah jadwal di klinik gigi. Pasien yang sudah punya janji ingin memindahkannya tanpa menelepon. Ceritanya cukup begini:') +
        quote('“Pasien buka janji temunya, tekan Ubah Jadwal, pilih waktu lain, lalu simpan. Jadwal lama dilepas, klinik mendapat kabar. Sekarang mereka harus menelepon, dan resepsionis sering kewalahan pagi-pagi.”') +
        p('Sambil bicara, gambar tiga kotak: janji lama, pilihan waktu, janji baru. Tahan diri untuk tidak menjelaskan cara membuatnya. Kalau ceritamu lebih dari tiga menit, fiturnya mungkin terlalu besar dan perlu dipotong lebih dulu.') },
      { id: 'tanya', title: 'Menit 3–13: tulis apa adanya', body:
        p('Biarkan pertanyaan mengalir, dan tulis dengan kata-kata QA sendiri. Dari contoh ini, delapan pertanyaan terkumpul:') +
        ol('Boleh mengubah satu jam sebelum janji?',
          'Kalau waktu barunya keburu diambil orang saat ia memilih?',
          'Berapa kali boleh berpindah?',
          'Dokternya harus sama?',
          'Perawatan yang butuh dua jam bisa pindah ke slot setengah jam?',
          'Pengingat yang lama ikut hilang?',
          'Uang muka yang sudah dibayar bagaimana?',
          'Kalau yang mengubah anaknya, dari HP lain?') +
        p('Kamu mungkin gatal menjawab nomor tiga dengan “ya bebas lah”. Tulis saja dulu. Jawaban cepat memutus aliran, dan pertanyaan yang kelima sering lahir karena yang ketiga dibiarkan.') },
      { id: 'tandai', title: 'Menit 13–17: tiga tanda', body:
        p('Beri tanda pada masing-masing. ' + b('R') + ' untuk yang mengubah rancangan, ' + b('T') + ' untuk yang harus ditanyakan kepada orang lain, dan ' + b('U') + ' untuk yang cukup menjadi bahan uji. Satu pertanyaan boleh punya dua tanda.') +
        table(['No', 'Tanda', 'Catatan'],
          ['1', 'T', 'Resepsionis kepala: batas perubahan'],
          ['2', 'R, U', 'Slot baru ditahan dulu, jadwal lama dilepas paling akhir'],
          ['3', 'T', 'Pemilik klinik'],
          ['4', 'T', 'Dokter'],
          ['5', 'R', 'Pilihan waktu menyesuaikan lama perawatan'],
          ['6', 'U', 'Cek pengingat lama dan baru'],
          ['7', 'T', 'Bagian keuangan'],
          ['8', 'U', 'Coba dari dua perangkat']) +
        p('Nomor dua menarik. Tanpa pertanyaan itu, kamu mungkin melepas jadwal lama lebih dulu. Kalau waktu barunya ternyata sudah diambil, pasien kehilangan keduanya. Mengubah urutan di kertas butuh satu anak panah.') },
      { id: 'tempel', title: 'Menit 17–20: jadikan bagian dari tiket', body:
        p('Pindahkan hasilnya ke tiket dalam bentuk yang bisa dipakai lagi. Salin dan isi:') +
        quote(b('Mengubah rancangan:') + ' [apa yang berubah, dan alasannya]',
          b('Menunggu jawaban:') + ' [pertanyaan] · [nama] · [kapan ditanyakan]',
          b('Bahan uji:') + ' [keadaan] · [yang seharusnya terjadi]',
          b('Sengaja tidak dikerjakan:') + ' [apa, dan sampai kapan]') +
        p('Baris kedua wajib punya nama. Pertanyaan tanpa nama akan ditemukan lagi oleh QA pada hari terakhir, dengan jawaban yang tetap kosong. Selama menunggu, kamu boleh mengerjakan bagian yang tidak bergantung padanya.') +
        checks('Sebelum bubar',
          'Setiap pertanyaan punya tanda.',
          'Yang mengubah rancangan sudah digambar ulang.',
          'Yang menunggu jawaban punya nama dan tanggal.',
          'Bahan ujinya sudah ada di tiket.',
          'Kita selesai tepat waktu.') },
      { id: 'pilih', title: 'Pilih fiturnya dengan hemat', body:
        p('Pakai untuk fitur yang menyangkut uang, data penting, atau banyak layar. Kalau setiap tiket mendapat acara ini, QA tidak akan sempat menguji apa pun. Satu atau dua kali untuk setiap putaran kerja sudah banyak.',
          'Setelah fiturnya terbit, bandingkan daftar itu dengan tiket yang benar-benar kembali. Temuan yang tidak ada di daftar menunjukkan jenis pertanyaan yang belum terbiasa kalian ajukan. Tambahkan satu di pertemuan berikutnya, dan daftar kalian perlahan menjadi lebih tajam.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w42-30-kapan-qa-masuk-ke-pekerjaanmu',
    title: 'Kapan Orang Pertama Bertanya “Kalau Begini Bagaimana?”',
    excerpt: 'Di timmu, QA mendengar sebuah fitur saat masih gagasan atau saat sudah jadi? Petakan letaknya, termasuk kalau timmu tidak punya QA sama sekali.',
    tags: ['Refleksi', 'Kerja tim'],
    lead: 'Setiap fitur akhirnya bertemu orang yang bertanya “kalau begini bagaimana?” Bisa seorang penguji, bisa rekan yang iseng, bisa juga pengguna yang sedang kesal. Yang bisa kamu pilih hanya siapa dan kapan.',
    sections: [
      { id: 'telusur', title: 'Telusuri satu fitur terakhir', body:
        p('Ambil fitur yang baru saja terbit. Cari bukti tertulisnya: pesan, tiket, undangan rapat. Lalu temukan momen ketika orang yang tugasnya menguji pertama kali mendengar bahwa fitur itu ada.',
          'Jangan pakai perkiraan. Banyak orang mengira QA sudah tahu sejak awal karena pernah disebut sambil lalu di rapat. Mendengar judulnya berbeda dengan mendapat kesempatan bertanya.') +
        fig('Di mana titik pertamanya?', 'Beri tanda pada kotak yang sesuai dengan fiturmu.',
          row(node('Gagasan', 'belum ada tiket'), arr(), node('Tiket ditulis', 'rancangan terbuka'), arr(), node('Kode jadi', 'rancangan terkunci'), arr(), node('Siap terbit', 'tanggal terkunci'))) },
      { id: 'arti', title: 'Apa yang biasanya menyertai tiap titik', body:
        ul(b('Saat masih gagasan.') + ' Pertanyaannya luas dan bisa mengubah arah. Risikonya, banyak gagasan tidak jadi dikerjakan, sehingga waktu QA ikut terbuang.',
          b('Saat tiketnya ditulis.') + ' Biasanya titik paling seimbang. Bentuknya sudah cukup jelas untuk dipertanyakan dan masih murah untuk diubah.',
          b('Saat kodenya jadi.') + ' Temuannya tepat, perbaikannya mahal, dan percakapannya mudah berubah menjadi tawar-menawar.',
          b('Saat siap terbit.') + ' QA hanya bisa berkata ya, atau menjadi orang yang merusak suasana.') +
        p('Kalau titikmu berada di dua yang terakhir, lihat apakah selalu begitu atau hanya pada jenis pekerjaan tertentu. Mungkin fitur besar dibahas bersama, sedangkan permintaan mendadak selalu melompat. Permintaan mendadak itulah yang paling sering membawa anggapan yang belum diperiksa.') },
      { id: 'kenapa', title: 'Kenapa titiknya ada di sana?', body:
        p('Jarang ada orang yang memutuskan bahwa QA harus diberi tahu terakhir. Titik itu terbentuk sendiri oleh kebiasaan. Coba cocokkan dengan keadaanmu.') +
        dots('Yang mendorong QA ke belakang', 'Isi sendiri titiknya. Contoh ini milik sebuah tim khayalan yang sibuk.',
          ['Urutan kolom di papan', 5, 'Kolom “Uji” memang berada di ujung.'],
          ['Antreannya penuh', 4, 'Tidak tega mengganggu.'],
          ['Tidak diundang ke rapat', 3, 'Tidak ada yang sengaja, tidak ada yang sadar.'],
          ['Rancangan terasa urusan teknis', 3, 'Padahal pertanyaannya tentang orang.']) +
        p('Penyebab yang paling banyak titiknya juga yang paling pantas diubah. Kalau urutan kolom penyebabnya, tambahkan satu kolom “Dipertanyakan” sebelum kode dimulai. Kalau antreannya penuh, bicarakan jumlah pekerjaan yang masuk sekaligus.') },
      { id: 'tanpa-qa', title: 'Kalau timmu tidak punya QA', body:
        p('Perannya tetap ada, hanya belum punya pemilik. Siapa yang paling sering bertanya “kalau begini bagaimana?” Sebut namanya. Bila selalu orang yang sama, tanyakan apakah ia menikmatinya atau diam-diam lelah dianggap pesimis.',
          'Peran itu bisa digilir. Untuk setiap fitur, tunjuk satu orang yang tidak ikut menulis kodenya sebagai penanya. Tugasnya selama dua puluh menit adalah mencari cara fitur itu rusak. Karena ditunjuk, ia tidak perlu merasa sungkan, dan minggu berikutnya giliran berpindah.',
          'Kalau kamu bekerja sendirian, pinjam orang dari luar. Pemilik warung yang akan memakai aplikasinya, saudara yang gaptek, atau teman yang kerjanya tidak berhubungan. Mereka tidak akan menyebut kondisi balapan, tetapi mereka akan bertanya mengapa tombolnya ada dua.') },
      { id: 'sisi', title: 'Tanyakan juga ke orangnya', body:
        p('Jawabanmu baru separuh cerita. Kalau ada QA di timmu, ajukan pertanyaan ini kepadanya dan dengarkan tanpa menyela:') +
        quote('“Dari fitur terakhir, pertanyaan apa yang ingin kamu ajukan sejak awal, tapi baru sempat setelah jadi?”') +
        p('Kalau ia langsung punya tiga contoh, kamu baru saja mendapat bahan untuk pertemuan berikutnya. Kalau ia bilang tidak ada, mungkin titiknya sudah pas, atau mungkin ia sudah berhenti berharap diajak. Nada suaranya biasanya membedakan.') },
      { id: 'langkah', title: 'Geser satu kotak saja', body:
        p('Kamu tidak perlu memindahkan QA dari ujung ke pangkal sekaligus. Pilih satu fitur, dan geser titiknya satu kotak ke kiri. Dari “siap terbit” menjadi “kode jadi”, atau dari “kode jadi” menjadi “tiket ditulis”.',
          'Setelah fiturnya selesai, bandingkan dengan yang sebelumnya. Apakah pertanyaannya datang lebih awal? Apakah ada yang mengubah rancangan? Kalau jawabannya ya, geser fitur berikutnya juga. Perubahan sekecil ini jarang ditolak orang, dan setelah beberapa kali, tidak ada lagi yang ingat bahwa dulu letaknya di ujung.') },
    ],
  },
];
