import { p, ul, ol, b, quote, table, vs, checks, story, chat, receipt, range, cycle, quad, fig, row, node, arr, loop } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w08-07-mengejar-diam-diam-malam-hari',
    title: 'Mengejar Diam-diam: Rencana yang Terasa Bertanggung Jawab',
    excerpt: 'Lembur tanpa memberi tahu siapa pun terlihat seperti pengorbanan. Lihat apa yang terjadi pada pekerjaan, badan, dan orang yang menunggu hasilnya.',
    tags: ['Lembur', 'Tanggung jawab'],
    lead: 'Pulang, mandi, makan, buka laptop lagi pukul delapan. Dua malam seperti itu dan tidak ada yang perlu tahu. Di atas kertas, rencananya hampir tanpa cela.',
    sections: [
      { id: 'rencana', title: 'Rencana yang tampak rapi', body:
        p('Kamu sedang membuat fitur impor barang untuk aplikasi kasir warung. Pemilik warung cukup memotret atau mengunggah daftar barangnya, lalu ratusan barang masuk sekaligus. Janjinya hari Jumat, dan sejak kemarin kamu tahu pekerjaannya kurang sekitar delapan jam.',
          'Delapan jam terdengar seperti dua malam. Kamu tidak perlu merepotkan siapa pun, tidak perlu menjelaskan, dan pada hari Jumat semuanya tampak seperti rencana semula. Kamu bahkan merasa agak bangga karena memilih jalan yang berat.',
          'Justru karena terasa mulia, rencana ini jarang diperiksa. Coba kita jalankan pelan-pelan dan lihat apa yang terjadi di dalamnya.') },
      { id: 'malam', title: 'Dua malam yang sebenarnya', body:
        story('Dari “kurang delapan jam” ke Jumat', 'Contoh jam. Polanya yang perlu dilihat: setiap malam menutup satu lubang dan menemukan lubang lain.',
          { at: 'Rabu 20.00', title: 'Mulai dengan segar', text: 'Unggah berkas berhasil. Dua ratus barang masuk tanpa masalah.', mood: 'up' },
          { at: 'Rabu 23.00', title: 'Temuan baru', text: 'Barang yang sama ditulis dengan nama berbeda, jadi stoknya terbelah dua.', mood: 'down' },
          { at: 'Kamis 01.15', title: 'Laptop ditutup', text: 'Satu masalah selesai, dua masalah baru masuk daftar.' },
          { at: 'Kamis 09.00', title: 'Membayar semalam', text: 'Dua jam mencari kesalahan yang dibuat sambil mengantuk.', mood: 'down' },
          { at: 'Kamis 10.00', title: 'Ditanya di rapat', text: '“Sedikit lagi.”', tag: 'masih rahasia' }) +
        p('Perhatikan baris keempat. Jam yang kamu tambahkan pada malam hari sebagian diambil kembali pada pagi hari. Kerjamu bertambah panjang, sementara jarak ke garis akhir hampir tidak berubah.') },
      { id: 'kenapa-bengkak', title: 'Kenapa sisanya terus bertambah', body:
        p('Pekerjaan yang terlambat biasanya terlambat karena ada sesuatu yang belum diketahui. Kalau semua bagiannya sudah dikenal, kamu akan menyadarinya sejak awal. Artinya, angka delapan jam tadi dihitung dari daftar yang belum lengkap.',
          'Lembur menambah waktu, dan waktu memang mempercepat pekerjaan yang sudah jelas. Terhadap bagian yang belum jelas, waktu tambahan sering kali hanya mempercepat datangnya temuan berikutnya. Itu tetap berguna, asal temuannya sampai ke orang yang perlu tahu. Dalam rencana diam-diam, temuan itu berhenti di laptopmu.') },
      { id: 'taruhan', title: 'Siapa yang menanggung kalau meleset', body:
        p('Kalau pengejaran ini berhasil, tidak ada yang tahu ada bahaya. Kalau gagal, orang baru tahu hari Jumat, saat pilihan mereka tinggal menerima. Di antara dua ujung itu, ' + b('kamulah satu-satunya orang yang bisa memilih') + ', padahal akibatnya dibagi ramai-ramai.') +
        vs('Lembur yang sama, akibat berbeda', 'Diam-diam', 'Diketahui',
          ['Gagal berarti kejutan', 'Gagal berarti cadangan dipakai'],
          ['Temuan baru disimpan', 'Temuan baru mengubah rencana'],
          ['Kamu sendirian memilih', 'Orang yang terkena ikut memilih'],
          ['Berhasil pun tidak ada pelajaran', 'Berhasil dan perkiraan berikutnya lebih baik']) +
        p('Baris terakhir sering luput. Pengejaran yang berhasil diam-diam meninggalkan catatan palsu: tim percaya fitur sebesar itu selesai dalam lima hari kerja biasa. Bulan depan kamu akan diminta mengulanginya, dengan ukuran yang sama kelirunya.') },
      { id: 'jalan', title: 'Lembur boleh, rahasianya yang dilepas', body:
        p('Kamu tetap boleh memutuskan bekerja malam itu. Ada kalanya menambah beberapa jam adalah pilihan paling masuk akal, terutama bila sisanya sudah jelas. Yang perlu berubah adalah urutannya: kabar dulu, laptop kemudian.') +
        quote('“Impor barang berisiko tidak selesai Jumat. Malam ini kucoba selesaikan pencocokan nama barang. Besok jam sebelas kukabari hasilnya, supaya kita sempat menyiapkan cadangan.”') +
        p('Setelah pesan itu terkirim, malammu terasa berbeda. Kamu mengerjakan sesuatu yang sedang diusahakan bersama. Kalau pukul sebelas malam muncul temuan baru, kamu bisa berhenti dan tidur, karena besok sudah ada tempat untuk membicarakannya.') },
      { id: 'batas', title: 'Kapan tidak perlu mengabarkan', body:
        p('Kalau sisanya setengah jam merapikan tampilan dan kamu memang lebih suka mengerjakannya malam hari, tidak ada yang perlu diumumkan. Tidak ada tanggal yang dipertaruhkan di sana.',
          'Hal lain yang patut dijaga: jangan sampai keterbukaan berubah menjadi pameran begadang. Pesanmu perlu menyebut risikonya, sedangkan jumlah jam tidurmu boleh disimpan sendiri. Kalau lembur menjadi pola tiap pekan, yang harus dibicarakan adalah jumlah pekerjaannya.',
          'Malam ini, sebelum membuka laptop, periksa satu hal. Apakah ada orang yang akan terkejut kalau usahamu gagal? Kabari dia lebih dulu.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w08-08-pukul-satu-lewat',
    title: 'Pukul Satu Lewat, Laptop Ditutup, Kepala Belum Mau Tidur',
    excerpt: 'Satu masalah selesai, dua muncul, dan besok kamu akan ditanya lagi. Panduan memakai sisa malam dan menit-menit pertama pagi tanpa makin tenggelam.',
    tags: ['Lembur', 'Kebiasaan kerja'],
    lead: 'Lampu kamar sudah mati, tetapi kamu masih menyusun jawaban untuk rapat enam jam lagi. Versi jujurnya panjang. Versi satunya cuma dua kata.',
    sections: [
      { id: 'di-kasur', title: 'Yang terasa di jam itu', body:
        p('Malam ini kamu mengerjakan formulir pendaftaran siswa baru untuk sebuah sekolah. Unggahan kartu keluarga akhirnya berhasil. Lalu kamu menyadari foto dari ponsel tertentu terlalu besar, dan pendaftar yang gagal mengunggah harus mengisi semuanya dari awal.',
          'Pendaftaran dibuka Senin. Belum ada yang tahu kamu begadang, apalagi tahu soal dua masalah baru itu. Kamu berbaring sambil menyusun kalimat, menghapusnya di kepala, lalu menyusun lagi.',
          'Rasa gelisah itu sering disangka beban pekerjaan. Coba perhatikan isinya. Biasanya yang berputar adalah wajah orang yang akan bertanya besok, sedangkan soal ukuran foto malah jarang lewat.') },
      { id: 'tanda', title: 'Tanda bahwa pengejaran ini sudah kalah', body:
        p('Begadang satu malam tidak selalu buruk. Yang perlu kamu kenali adalah titik ketika malam itu berhenti menolong:') +
        ul('Daftar sisa pekerjaan lebih panjang daripada saat kamu mulai pukul delapan.',
          'Kamu memperbaiki baris yang sama untuk ketiga kalinya dan tidak ingat kenapa versi pertama salah.',
          'Kamu mulai melewati pengujian karena “besok saja dicek”.',
          'Rencana untuk besok malam sudah terbentuk, padahal malam ini belum selesai.') +
        p('Tanda keempat menunjukkan bahwa kamu sedang memperpanjang rencana yang belum terbukti. Dua malam menjadi tiga, dan setiap perpanjangan diputuskan pada jam ketika penilaianmu paling lemah.') },
      { id: 'sepuluh', title: 'Sepuluh menit sebelum benar-benar tidur', body:
        p('Jangan memutuskan nasib proyek pada jam segini. Cukup selamatkan informasi supaya dirimu besok pagi tidak mulai dari nol, dan supaya kepalamu berhenti mengulang.') +
        ol(b('Simpan pekerjaan apa adanya.') + ' Taruh di cabang terpisah dan beri catatan “belum diuji”. Jangan menggabungkannya ke versi yang dipakai orang lain.',
          b('Tulis dua masalah barunya,') + ' masing-masing satu kalimat. Tidak perlu solusinya.',
          b('Tulis satu kalimat pembuka untuk besok.') + ' Contohnya: “Formulir pendaftaran berisiko belum siap Senin.”',
          b('Jadwalkan pengingat') + ' setengah jam sebelum rapat dengan isi: kirim kalimat itu.') +
        p('Kenapa tidak dikirim malam ini juga? Boleh saja kalau keadaannya mendesak, misalnya ada pengumuman yang akan terbit subuh. Selain itu, pesan pukul satu dini hari membuat penerimanya cemas tanpa bisa berbuat apa-apa. Menulisnya sekarang dan mengirimnya pagi memberi manfaat yang sama dengan lebih sedikit kekacauan.') },
      { id: 'pagi', title: 'Pagi harinya, sebelum namamu dipanggil', body:
        chat('Pesan yang dikirim setengah jam sebelum rapat', 'Orang yang menunggu mendapat waktu berpikir, dan kamu tidak perlu membuka kabar di depan banyak orang.',
          { who: 'Kamu', text: 'Pagi. Formulir pendaftaran berisiko belum siap Senin.', me: true },
          { who: 'Kamu', text: 'Semalam kucoba kejar. Unggah berkas jalan, tapi foto besar masih gagal dan isian pendaftar hilang.', me: true },
          { who: 'Koordinator', text: 'Waduh. Senin sudah diumumkan ke orang tua.' },
          { who: 'Kamu', text: 'Makanya kubilang sekarang. Boleh lima menit sebelum rapat?', me: true }) +
        p('Reaksi pertama hampir pasti tidak menyenangkan. “Waduh” adalah jawaban yang wajar. Tahan dorongan untuk langsung menawarkan malam kedua, karena janji itu lahir dari keinginan meredakan suasana. Biarkan orang di seberang mencerna dulu.',
          'Setelah percakapan itu, barulah kalian bisa memutuskan bersama. Mungkin sekolah menerima berkas kertas untuk hari pertama, mungkin unggahannya ditunda. Pilihan semacam itu tidak pernah muncul di kamar yang gelap, sebab kamu tidak tahu loket sekolah punya petugas tambahan.') },
      { id: 'kode-malam', title: 'Perlakukan kode malam dengan curiga', body:
        p('Sebelum melanjutkan, baca ulang yang kamu tulis setelah pukul sebelas seolah itu buatan orang lain. Tidak perlu semuanya. Lihat bagian yang menghapus, menimpa, atau mengubah syarat. Di sanalah kesalahan orang mengantuk biasanya bersembunyi.',
          'Kalau ada bagian yang tidak bisa kamu jelaskan, kembalikan ke versi sebelumnya dan tulis ulang. Rasanya seperti membuang hasil semalam. Kenyataannya kamu memotong jam pencarian yang akan datang.') },
      { id: 'kalau-berhasil', title: 'Kalau ternyata malam itu berhasil', body:
        p('Bisa saja semuanya beres pukul satu. Selamat, dan tetap ceritakan singkat: “Kemarin sempat berisiko, semalam kuselesaikan dengan lembur. Ukuran sebenarnya sekitar dua hari lebih besar dari perkiraan.” Kalimat itu menjaga perkiraan berikutnya tetap waras.',
          'Lalu beri dirimu waktu pulih. Kurang tidur tidak lunas hanya karena pekerjaannya selesai. Hindari menyentuh hal yang berbahaya pada hari itu, seperti menghapus data atau merilis perubahan besar.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w08-09-taruhan-milik-orang-lain',
    title: 'Saat Kamu Bertaruh, tetapi Uangnya Milik Orang Lain',
    excerpt: 'Keputusan mengejar sendirian memindahkan risiko kepada orang yang tidak diajak bicara. Kenali prinsipnya, contohnya di penjahit, dan pengecualiannya.',
    tags: ['Risiko', 'Tanggung jawab'],
    lead: 'Penjahit berkata jasmu siap Sabtu pagi. Ia tahu mesinnya sedang rusak, tetapi memilih diam dan berharap. Pernikahannya Sabtu siang, dan yang akan berdiri tanpa jas itu kamu.',
    sections: [
      { id: 'prinsip', title: 'Dua pertanyaan tentang risiko', body:
        p('Setiap risiko punya dua sisi: siapa yang memutuskan mengambilnya, dan siapa yang membayar kalau gagal. Kalau orangnya sama, keputusannya sehat walaupun berani. Kamu boleh menabung dengan cara nekat memakai uangmu sendiri.',
          'Masalah muncul ketika keduanya terpisah dan pihak yang membayar tidak diberi tahu. Penjahit tadi memutuskan, kamu yang membayar. Ia bahkan bisa merasa sedang berbuat baik, karena tidak ingin membuatmu khawatir.',
          'Prinsipnya: ' + b('risiko boleh diambil bersama orang yang akan menanggungnya, atau setidaknya dengan sepengetahuannya.')) },
      { id: 'peta', title: 'Kapan sebuah taruhan menjadi tidak adil', body:
        quad('Siapa memutuskan, siapa menanggung', 'Kotak yang disorot terasa paling heroik bagi pelakunya, dan paling mengejutkan bagi orang lain.',
          ['Kamu yang menanggung', 'Orang lain menanggung'], ['Tanpa memberi tahu', 'Sudah dibicarakan'],
          [['Urusan pribadi', 'Belajar alat baru di akhir pekan'], ['Taruhan diam-diam', 'Tanggal goyah, kamu lembur sendirian'], ['Nekat yang jelas', 'Kamu siap menerima akibatnya'], ['Risiko bersama', 'Mereka tahu dan menyiapkan cadangan']], 1) +
        p('Perpindahan dari kotak kanan atas ke kanan bawah tidak membutuhkan solusi atau tambahan tenaga. Ia hanya membutuhkan satu pesan. Peluang gagalnya bisa tetap sama, tetapi akibat gagalnya sudah jauh berkurang.') },
      { id: 'kenapa', title: 'Kenapa pengetahuan mengubah segalanya', body:
        p('Bayangkan kamu mengerjakan transfer terjadwal untuk aplikasi bank kecil. Peluncurannya Senin, dan kamu menilai peluangnya tinggal separuh. Kalau tim layanan nasabah tahu sejak Kamis, mereka bisa menunda pengumuman, menyiapkan jawaban, atau meluncurkan untuk sebagian nasabah dulu.',
          'Setiap pilihan itu punya masa berlaku. Pengumuman bisa ditahan sebelum terkirim. Jadwal petugas bisa diubah sebelum mereka berangkat. Dengan menyimpan kabarnya, kamu ikut menghanguskan pilihan mereka satu per satu, walaupun niatmu melindungi mereka dari kerepotan.') +
        table(['Pihak', 'Kalau tahu Kamis', 'Kalau baru tahu Senin'],
          ['Layanan nasabah', 'Menahan pengumuman', 'Menjawab keluhan'],
          ['Pemasaran', 'Mengganti materi', 'Meminta maaf di depan umum'],
          ['Nasabah', 'Membayar dengan cara lama', 'Tagihannya telat'],
          ['Kamu', 'Satu percakapan canggung', 'Banyak percakapan sekaligus']) +
        p('Baris terakhir menarik. Bahkan dari sudut kepentinganmu sendiri, taruhan diam-diam jarang menjadi pilihan yang murah.') },
      { id: 'menipu', title: 'Kenapa pelakunya tidak merasa berjudi', body:
        p('Lembur menuntut pengorbanan yang nyata. Kamu mengantuk, melewatkan makan malam, dan punggungmu pegal. Karena sudah membayar sesuatu, kamu merasa seluruh risikonya milikmu.',
          'Padahal yang kamu bayar adalah biaya mencoba. Biaya gagal tetap berada di pihak lain, dan mereka belum menerima tagihannya. Dua biaya itu mudah tertukar karena yang pertama sangat terasa di badan.',
          'Ada pula efek kemenangan. Sekali berhasil, cara ini terlihat seperti keahlian. Kamu akan mengulanginya dengan taruhan yang sedikit lebih besar, tanpa pernah menghitung berapa kali kamu nyaris jatuh.') },
      { id: 'lain', title: 'Prinsip yang sama di tempat lain', body:
        p('Sopir travel yang mengantuk lalu memilih terus menyetir sedang memakai logika ini. Ia ingin penumpang tiba tepat waktu. Penumpang yang tahu kemungkinan besar akan memintanya berhenti setengah jam di tempat istirahat.',
          'Contoh yang lebih ringan: panitia acara yang tahu pembicaranya belum pasti datang, tetapi tetap menyebarkan poster dengan namanya. Peserta yang membeli tiket karena pembicara itu ikut bertaruh tanpa sadar. Menulis “dalam konfirmasi” di poster membuat taruhannya terbuka, dan sebagian orang tetap akan membeli.') },
      { id: 'retak', title: 'Batas prinsip ini', body:
        p('Kalau diterapkan tanpa ukuran, prinsip ini membuatmu meminta persetujuan untuk setiap langkah. Setiap baris kode membawa risiko kecil. Tim mempekerjakanmu justru supaya risiko sehari-hari itu kamu urus sendiri.',
          'Batas yang masuk akal: bicarakan bila kegagalannya akan mengubah rencana orang lain, dan urus sendiri bila kamu bisa memperbaikinya tanpa ada yang terganggu.',
          'Ada juga keadaan darurat. Saat layanan sedang mati, orang yang berjaga perlu bertindak cepat dengan wewenang yang sudah disepakati sebelumnya. Persetujuannya terjadi di muka, ketika kalian menyusun aturan jaga. Kabarnya tetap harus menyusul begitu keadaan terkendali.',
          'Untuk pekerjaanmu hari ini, coba lengkapi satu kalimat: “Kalau ini gagal, yang paling repot adalah ___.” Bila nama di titik-titik itu selain namamu, tanyakan apakah ia sudah tahu.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w08-10-hitungan-lembur-yang-keliru',
    title: 'Mitos: Kurang Delapan Jam, Berarti Dua Malam Lembur',
    excerpt: 'Hitungan lembur terdengar seperti matematika sederhana. Sayangnya, jam malam tidak setajam jam pagi, dan sisa pekerjaan jarang diam menunggu.',
    tags: ['Lembur', 'Estimasi'],
    lead: 'Delapan dibagi empat sama dengan dua. Hitungannya benar, tetapi angka yang dimasukkan ke dalamnya hampir semuanya tebakan.',
    sections: [
      { id: 'terasa', title: 'Kenapa hitungan ini meyakinkan', body:
        p('Kamu mengerjakan pemilihan kursi untuk aplikasi tiket bioskop. Masih ada sisa pekerjaan yang kamu taksir delapan jam. Kalau tiap malam kamu punya empat jam kosong, dua malam sudah cukup. Rasanya seperti menghitung sisa cicilan.',
          'Pengalaman ikut mendukung. Kamu mungkin pernah begadang sebelum ujian atau menyelesaikan makalah semalam suntuk. Yang teringat adalah pagi ketika semuanya beres. Malam-malam yang gagal biasanya tersimpan dengan nama lain, seperti “waktu itu soalnya memang susah”.',
          'Hitungan itu berdiri di atas dua anggapan: semua jam sama nilainya, dan sisa pekerjaannya tetap. Keduanya layak diperiksa.') },
      { id: 'jam', title: 'Anggapan pertama: semua jam sama', body:
        p('Empat jam pada malam hari datang setelah kamu bekerja seharian. Perhatianmu sudah terpakai. Untuk pekerjaan yang berulang, seperti merapikan teks tombol, penurunannya mungkin tidak terlalu terasa. Untuk pekerjaan yang menuntut banyak hal diingat sekaligus, misalnya mencegah dua orang membeli kursi yang sama, bedanya besar.',
          'Kesalahan juga punya jadwal bayar yang menipu. Ia dibuat malam hari dan ditagih esok paginya, ketika kamu mencari kenapa kursi baris F selalu terlihat penuh. Karena tagihannya jatuh pada jam kerja biasa, kamu jarang mencatatnya sebagai biaya lembur.') +
        receipt('Struk satu malam lembur', 'Contoh rincian. Setiap malam berbeda, tetapi baris bawahnya jarang kosong.', 'sekitar satu setengah jam bersih',
          ['Waktu di depan laptop', '4 jam'],
          ['Mengingat lagi posisi terakhir', '− setengah jam'],
          ['Mencari kesalahan sendiri esok pagi', '− satu setengah jam'],
          ['Kerja siang yang melambat', '− setengah jam']) },
      { id: 'sisa', title: 'Anggapan kedua: sisanya tetap', body:
        p('Taksiran delapan jam dibuat dari hal yang sudah kamu lihat. Padahal pekerjaan itu terlambat karena ada yang tidak terlihat sejak awal. Kemungkinan masih ada temuan lain cukup besar, sehingga lebih jujur menulisnya sebagai rentang.') +
        range('Sisa pekerjaan pemilihan kursi', 'Contoh angka. Semakin banyak bagian yang belum pernah dicoba, semakin lebar batangnya.', 'jam', 24,
          { name: 'Tampilan denah', from: 2, to: 3, note: 'sudah pernah dibuat' },
          { name: 'Kursi ditahan sementara', from: 3, to: 9, note: 'baru separuh paham' },
          { name: 'Dua pembeli bersamaan', from: 3, to: 12, note: 'belum pernah dicoba' }) +
        p('Jumlah angka terkecilnya memang delapan. Itulah angka yang masuk ke hitungan dua malam tadi. Jumlah angka terbesarnya dua puluh empat, dan ujung itu tidak pernah kamu ucapkan kepada siapa pun.') },
      { id: 'biaya', title: 'Harga yang muncul kalau mitos ini dipercaya', body:
        p('Kerugian terbesarnya ada pada waktu yang dipakai untuk menunggu bukti. Kamu baru mengakui hitungannya salah setelah malam kedua habis. Dua hari yang bisa dipakai orang lain untuk bersiap sudah hilang, dan kamu tiba di percakapan sulit itu dalam keadaan paling lelah.',
          'Mitos ini juga merusak perkiraan tim. Bila lembur selalu dianggap cadangan gratis, jadwal akan disusun tanpa ruang. Orang yang tidak bisa begadang karena merawat anak atau kuliah malam lalu tampak lambat, padahal mereka bekerja sesuai jam yang disepakati.') },
      { id: 'ganti', title: 'Hitung ulang dulu, baru putuskan', body:
        p('Sebelum memilih lembur, ganti pertanyaan “berapa malam?” dengan “apa yang belum kuketahui?”. Kalau sisanya sebagian besar belum diketahui, malam pertama sebaiknya dipakai untuk mencari tahu. Cobalah bagian paling gelap selama satu jam, lalu perbarui rentangnya.') +
        vs('Mengganti cara menghitung', 'Mitos', 'Yang lebih jujur',
          ['Sisa delapan jam', 'Sisa delapan sampai dua puluh empat jam'],
          ['Empat jam per malam', 'Mungkin separuhnya yang bersih'],
          ['Mulai dari yang gampang', 'Mulai dari yang belum pernah dicoba'],
          ['Kabari kalau gagal', 'Kabari sebelum mencoba']) +
        p('Hasil satu jam itu bisa menyenangkan. Bagian yang kamu takutkan ternyata sudah tersedia di pustaka yang dipakai, dan lembur menjadi masuk akal. Bisa juga sebaliknya, dan kamu baru saja menghemat dua malam.') },
      { id: 'benar', title: 'Kapan hitungan sederhana ini benar', body:
        p('Ada pekerjaan yang ukurannya memang bisa dipegang. Memindahkan tiga puluh poster film ke format baru, menyalin teks bantuan, atau mengulang langkah yang kemarin sudah berhasil. Setiap potongnya mirip, jadi waktu tambahan benar-benar mengurangi sisanya. Asal kamu cukup istirahat dan kejadiannya jarang, satu malam bisa menyelesaikan urusan.',
          'Cirinya mudah dikenali. Kamu bisa menyebut langkah berikutnya sampai selesai tanpa kata “semoga”. Begitu kata itu muncul, keluarkan pekerjaannya dari hitungan malam dan masukkan ke percakapan dengan orang yang menunggu.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w08-11-lima-menit-sebelum-lembur',
    title: 'Lima Menit di Atas Kertas Sebelum Memutuskan Lembur',
    excerpt: 'Empat langkah singkat untuk memeriksa apakah tanggalmu masih sehat. Ada contoh lengkap dari laporan stok apotek dan pesan yang bisa langsung dikirim.',
    tags: ['Lembur', 'Kebiasaan kerja'],
    lead: 'Ambil kertas, matikan layar sebentar. Dalam lima menit kamu akan tahu apakah malam ini sebaiknya dipakai mengejar, mencari tahu, atau tidur.',
    sections: [
      { id: 'bahan', title: 'Yang kamu butuhkan', body:
        p('Satu lembar kertas, satu pena, dan pengatur waktu. Kertas dipilih dengan sengaja. Di laptop, kamu akan tergoda membuka kode dan “sekalian memperbaiki satu hal”. Pemeriksaan ini hanya menghasilkan keputusan, belum menghasilkan perbaikan.',
          'Lakukan sebelum pulang kalau bisa, selagi orang yang menunggu masih bisa dihubungi. Kalau baru ingat setelah makan malam, tetap kerjakan.') +
        fig('Alur lima menit', 'Kabar dikirim sebelum memilih, sehingga apa pun pilihannya kamu tidak menyimpan rahasia.',
          row(node('Tulis', 'sisa pekerjaan'), arr(), node('Tandai', 'yang belum dicoba'), arr(), node('Kabari', 'yang menunggu', true), arr(), node('Pilih', 'lembur atau tidak')),
          loop('Ada temuan baru malam itu? Ulangi dari “Tulis” besok pagi.')) },
      { id: 'langkah', title: 'Empat langkahnya', body:
        ol(b('Tulis sisa pekerjaan satu per satu.') + ' Gunakan kata kerja dan benda yang jelas, misalnya “cocokkan satuan boks dan strip”. Tulisan seperti “rapikan sisanya” harus dipecah lagi.',
          b('Beri tanda tanya pada yang belum pernah kamu coba sama sekali.') + ' Pernah membaca dokumentasinya belum dihitung sebagai mencoba.',
          b('Hitung tanda tanyanya.') + ' Kalau lebih dari satu, anggap tanggalnya sudah goyah, walaupun hatimu masih berkata cukup.',
          b('Kirim satu pesan kepada orang yang menunggu.') + ' Isinya risiko dan waktu kabar berikutnya. Jangan tunggu angka yang sempurna.') +
        p('Kenapa ambangnya satu? Satu hal yang belum diketahui masih bisa kamu selidiki malam ini dan jawab besok. Dua atau lebih sering saling mengubah: jawaban yang pertama menggeser ukuran yang kedua. Ambang ini patokan praktis, jadi silakan perketat kalau pekerjaanmu menyangkut uang atau kesehatan.') },
      { id: 'contoh', title: 'Contoh: laporan stok apotek', body:
        p('Kamu diminta membuat laporan stok harian untuk apotek dengan tiga cabang, dijanjikan Kamis pagi. Sekarang Selasa pukul lima sore. Begini isi kertasnya:') +
        table(['Sisa pekerjaan', 'Pernah dicoba?', 'Catatan'],
          ['Tabel stok per cabang', 'Ya', 'Tinggal merapikan'],
          ['Unduh ke lembar kerja', 'Ya', 'Pernah dibuat di laporan lain'],
          ['Satukan satuan boks dan strip', '?', 'Tiap cabang mencatat berbeda'],
          ['Stok obat yang dekat kedaluwarsa', '?', 'Belum tahu datanya disimpan di mana'],
          ['Kirim otomatis jam enam pagi', 'Ya', 'Pakai penjadwal yang ada']) +
        p('Ada dua tanda tanya, jadi tanggalnya dianggap goyah. Perhatikan bahwa tiga dari lima baris sudah jelas. Kalau hanya mengandalkan perasaan, kamu akan berkata “sebagian besar sudah aman” dan langsung lembur.') },
      { id: 'pesan', title: 'Pesan yang keluar dari kertas itu', body:
        quote('“Laporan stok berisiko tidak siap Kamis pagi. Penyebabnya satuan obat di tiap cabang dicatat berbeda, dan data kedaluwarsa belum kutemukan. Malam ini kucek dulu yang pertama. Besok siang kukabari lagi.”') +
        p('Kepala apotek mungkin langsung membalas, “Kedaluwarsa dicatat di buku gudang, belum masuk komputer.” Satu balasan itu bisa menghemat berjam-jam pencarian. Orang yang menunggu sering memegang potongan informasi yang kamu butuhkan, dan ia baru bisa memberikannya setelah tahu kamu mencarinya.',
          'Kalau kamu belum bisa menyebut sebabnya, versi terpendeknya tetap berguna: “Tanggalnya berisiko, besok siang kukabari.”') },
      { id: 'pilih', title: 'Baru sekarang memilih', body:
        p('Dengan kertas dan pesan yang sudah terkirim, pilihannya menjadi lebih tenang:') +
        ul(b('Semua baris sudah jelas dan jumlahnya kecil:') + ' lembur masuk akal, asalkan badanmu sanggup.',
          b('Ada tanda tanya:') + ' pakai paling lama dua jam untuk mencobanya. Tujuannya jawaban, belum hasil yang rapi.',
          b('Tanda tanyanya butuh orang lain:') + ' tidur. Data di buku gudang tidak akan muncul karena kamu begadang.') +
        checks('Sebelum laptop dibuka malam ini',
          'Setiap sisa pekerjaan tertulis dengan kata kerja yang jelas.',
          'Yang belum pernah kucoba sudah ditandai.',
          'Orang yang menunggu sudah tahu tanggalnya berisiko.',
          'Aku menulis jam berhenti untuk malam ini.',
          'Aku tahu pertanyaan mana yang ingin kujawab malam ini.') },
      { id: 'batas', title: 'Kalau cara ini terasa berlebihan', body:
        p('Untuk sisa pekerjaan yang hanya satu baris dan sudah jelas, lewati saja kertasnya. Metode ini berguna ketika daftarnya mulai terasa kabur di kepala.',
          'Ada pula tim yang memang menunggu kabar lewat papan tugas. Kalau begitu, pindahkan tanda tanyanya ke sana supaya terlihat orang lain. Kertasnya boleh dibuang. Yang penting, pagi harinya kamu menepati “besok siang kukabari”, termasuk ketika kabarnya cuma “belum ketemu”.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w08-12-membuka-catatan-begadang',
    title: 'Membuka Lagi Malam yang Tidak Pernah Kamu Ceritakan',
    excerpt: 'Apakah begadang terakhirmu mengejar pekerjaan atau menghindari percakapan? Enam pertanyaan untuk menilainya dengan adil, tanpa menghakimi diri sendiri.',
    tags: ['Refleksi', 'Lembur'],
    lead: 'Ada malam yang hanya diketahui oleh kamu, laptopmu, dan riwayat perubahan kode pukul 00.47. Malam itu menyimpan informasi yang lebih berguna daripada rasa bangga atau sesal.',
    sections: [
      { id: 'kumpulkan', title: 'Kumpulkan buktinya dulu', body:
        p('Ingatan tentang begadang cenderung memihak. Kalau berhasil, ia menjadi kisah perjuangan. Kalau gagal, ia menjadi kisah sial. Karena itu, mulai dari jejak yang tidak bisa dirayu.',
          'Buka riwayat perubahan, percakapan, atau kalender dari pekerjaan terakhir yang kamu kejar malam-malam. Bisa penggajian untuk pabrik roti, bisa tugas kuliah yang dibuat bersama. Catat tiga hal: apa sisa pekerjaannya saat mulai, apa sisanya saat berhenti, dan siapa yang tahu.',
          'Kalau catatan jamnya tidak ada, perkiraan kasar pun cukup. Kamu sedang mencari pola, jadi ketepatan menit tidak penting.') },
      { id: 'enam', title: 'Enam pertanyaan', body:
        ol('Saat memutuskan lembur, apakah aku tahu persis apa yang tersisa?',
          'Berapa bagian dari malam itu yang harus kuulang atau kuperbaiki esoknya?',
          'Siapa orang pertama yang akan terkena kalau malam itu gagal?',
          'Apakah orang itu tahu? Kalau tidak, apa kalimat yang tidak kukirim?',
          'Apa yang kurasakan ketika membayangkan mengirimnya?',
          'Setelah selesai, apakah ada yang berubah dari caraku memperkirakan?') +
        p('Tulis jawabannya pendek saja. Bila satu pertanyaan terasa ingin kamu lompati, beri tanda bintang. Biasanya di sana ada isi yang paling berharga.') },
      { id: 'pola', title: 'Baca polanya', body:
        p('Jawabanmu mungkin condong ke salah satu dari empat pola ini. Orang yang sama bisa punya pola berbeda untuk proyek yang berbeda.') +
        table(['Pola', 'Cirinya', 'Yang layak dicoba'],
          ['Pengejar yang jelas', 'Sisanya diketahui, selesai, ada yang tahu', 'Pertahankan, jaga agar tetap jarang'],
          ['Pengejar yang menebak', 'Sisanya bertambah sepanjang malam', 'Satu jam mencari tahu sebelum mengejar'],
          ['Penghindar percakapan', 'Pertanyaan 4 dan 5 paling berat', 'Kirim pesan risiko lebih dulu'],
          ['Penambal jadwal', 'Terjadi hampir setiap pekan', 'Bicarakan jumlah pekerjaannya']) +
        p('Pola ketiga paling sering menyamar sebagai pola pertama. Bedanya terlihat pada pertanyaan nomor lima. Kalau bayangan mengirim pesan terasa lebih berat daripada empat jam kerja tambahan, malam itu sebagian dipakai untuk menghindar. Itu manusiawi, dan sekarang kamu tahu namanya.') },
      { id: 'lingkar', title: 'Lingkaran yang mungkin sedang kamu jalani', body:
        cycle('Bagaimana satu malam mengundang malam berikutnya', 'Lingkarannya paling mudah diputus di langkah ketiga, sebab di sana cukup satu kalimat.', 'Diam',
          ['Tanggal goyah.', 'Kamu tahu lebih dulu daripada siapa pun.'],
          ['Mengejar sendirian.', 'Kadang berhasil, kadang tidak.'],
          ['Tidak diceritakan.', 'Tim menganggap ukurannya sudah pas.'],
          ['Jadwal berikutnya sama ketat.', 'Perkiraannya memakai angka yang keliru.']) +
        p('Lihat pertanyaan nomor enam lagi. Kalau jawabanmu “tidak ada yang berubah”, kemungkinan kamu akan bertemu malam yang mirip dalam waktu dekat. Penyebabnya bisa jadi sesederhana informasi yang tidak pernah sampai ke orang yang menyusun jadwal.') },
      { id: 'ulang', title: 'Kalau malam itu diulang', body:
        p('Bayangkan kamu kembali ke pukul enam sore pada hari itu. Pengetahuanmu sama terbatasnya, hanya saja kali ini kamu wajib memberi tahu satu orang sebelum pulang. Siapa yang kamu pilih, dan apa kalimatnya?',
          'Tulis kalimat itu sekarang, lengkap. Lalu bayangkan tiga balasan yang mungkin datang: yang terburuk, yang terbaik, dan yang paling masuk akal. Kebanyakan orang menyadari bahwa selama ini mereka hanya pernah membayangkan yang terburuk.',
          'Mungkin kamu juga sampai pada kesimpulan bahwa diam waktu itu tepat, karena memang tidak ada yang terkena. Jawaban itu sah. Refleksi yang jujur boleh membebaskanmu.') },
      { id: 'langkah', title: 'Satu perjanjian kecil', body:
        p('Pilih satu orang yang kamu percaya di tempat kerja, lalu buat perjanjian ringan. Setiap kali kamu berniat membuka laptop malam hari untuk mengejar tanggal, kirim satu pesan kepadanya.') +
        quote('“Malam ini aku mengejar [pekerjaan]. Tanggalnya [aman/berisiko]. Yang menunggu [sudah/belum] tahu.”') +
        p('Orang itu tidak harus membantu. Tugasnya hanya membuat malam itu tidak lagi sendirian. Kamu juga akan terpaksa memilih kata di dalam kurung, dan ketika pilihannya “berisiko” dan “belum”, langkah berikutnya sudah tertulis di depan mata.',
          'Coba selama sebulan. Setelah itu baca lagi pesan-pesannya. Kamu akan punya catatan yang lebih adil daripada ingatan, lengkap dengan malam yang memang layak dan malam yang sebaiknya dipakai tidur.') },
    ],
  },
];
