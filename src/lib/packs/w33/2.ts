import { p, ul, ol, b, quote, table, vs, checks, story, chat, fig, node, arr, row, quad, anatomy } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w33-07-dua-belas-halaman-satu-pertanyaan',
    title: 'Dua Belas Halaman yang Tidak Menjawab Satu Pertanyaan',
    excerpt: 'Presentasi yang lengkap dan benar masih bisa gagal total. Penyebabnya sering satu: tidak ada halaman yang menjelaskan akibat kalau pekerjaan itu ditunda.',
    tags: ['Utang teknis', 'Presentasi'],
    lead: 'Pendengarmu menyimak sampai habis, bahkan mencatat. Lalu ia mengajukan pertanyaan yang sama persis dengan sebelum kamu mulai.',
    sections: [
      { id: 'obat', title: 'Ketika obatnya adalah penjelasan lagi', body:
        p('Permintaanmu untuk membenahi aplikasi penyewaan mobil ditolak. Diagnosismu cepat: atasan belum paham. Maka resepnya juga jelas, yaitu penjelasan yang lebih lengkap.',
          'Dua malam kemudian ada dua belas halaman. Diagram panah antarmodul, istilah coupling dan race condition, angka cakupan tes, potongan kode merah di sebelah potongan kode hijau. Semuanya benar. Kamu bahkan sudah berlatih di depan cermin.',
          'Di akhir presentasi, atasanmu menutup buku catatannya. “Terima kasih, saya jadi tahu ini rumit. Kalau ditunda sampai tahun depan, apa yang terjadi?” Kamu mundur satu halaman, lalu satu lagi. Jawabannya tidak ada di sana.') },
      { id: 'arah', title: 'Dua arah penjelasan', body:
        p('Dua belas halaman itu menghadap ke dalam. Isinya menjawab “apa yang salah dengan kode ini?”, pertanyaan yang menarik bagi orang yang akan memperbaikinya. Atasanmu berdiri di luar dan menghadap ke bisnis: mobil, penyewa, jadwal, uang.') +
        fig('Dari kode ke keputusan', 'Presentasi yang gagal biasanya berhenti di kotak kedua.',
          row(node('Kode', 'Jadwal mobil dihitung di tiga tempat'), arr(), node('Sifatnya', 'Saling bergantung, sulit diubah'), arr(), node('Kejadian', 'Satu mobil disewakan ke dua orang', true), arr(), node('Akibat', 'Penyewa dialihkan, ongkos bertambah'))) +
        p('Kamu paling nyaman di dua kotak pertama karena di sanalah kamu bekerja setiap hari. Keputusan diambil di dua kotak terakhir. Jarak itu harus ada yang menyeberangi, dan atasanmu tidak punya peta untuk melakukannya sendiri.') +
        p('Coba cek dengan kata kerja. Di halaman yang menghadap ke dalam, pelakunya adalah benda: modul memanggil, tabel bergantung, fungsi menghitung. Di halaman yang menghadap ke luar, pelakunya orang: penyewa menunggu, petugas menelepon, sopir berangkat dua kali. Kalau tidak ada orang sampai halaman terakhir, kamu tahu apa yang kurang.') },
      { id: 'susah', title: '“Makin susah dirawat” terdengar seperti apa', body:
        p('Terdesak, kebanyakan orang menjawab, “Makin susah dirawat.” Lalu datang pertanyaan lanjutan yang mematikan: susah untuk siapa? Untuk kami.',
          'Dari seberang meja, permintaan itu sekarang berbunyi: beri kami tiga pekan supaya pekerjaan kami lebih nyaman. Wajar kalau kalah dari fitur yang ditunggu penyewa.',
          'Padahal “susah dirawat” menyimpan akibat yang nyata, hanya belum diuraikan. Susah dirawat berarti mengubah tarif akhir pekan butuh lima hari, padahal dulu satu hari. Berarti setiap perubahan berpeluang salah hitung. Berarti kalau satu orang sakit, tidak ada yang bisa menggantikan. Tiga kalimat itu masing-masing bisa ditimbang.') +
        vs('Uraikan sampai terasa di luar', 'Keluhan tim', 'Akibat yang bisa ditimbang',
          ['Modulnya saling bergantung', 'Ubah tarif, laporan ikut salah'],
          ['Tidak ada tes', 'Kesalahan baru diketahui dari penyewa'],
          ['Hanya satu orang yang paham', 'Ia cuti, perbaikan ikut berhenti']) },
      { id: 'susun', title: 'Susunan yang dibalik', body:
        p('Kalau kesempatan bicaramu berikutnya cuma lima menit, pakai urutan ini:') +
        ol(b('Akibat kalau ditunda.') + ' Satu atau dua kalimat, menyebut siapa yang menanggung.',
          b('Buktinya sejauh ini.') + ' Kejadian yang pernah tercatat dan seberapa sering.',
          b('Permintaanmu.') + ' Berapa lama dan apa yang ikut mundur.',
          b('Penyebab teknisnya.') + ' Satu kalimat, dengan tawaran menjelaskan lebih jauh bila diminta.') +
        p('Urutan ini terasa terbalik bagi orang teknis, yang terbiasa membangun dari sebab ke akibat. Bagi pendengar, akibat di depan memberi alasan untuk mendengarkan sisanya. Diagrammu tetap berguna. Letakkan di lampiran, dan buka ketika ada yang bertanya “kok bisa?”. Pada saat itu ia akan benar-benar disimak.') +
        p('Sediakan juga jeda setelah bagian pertama. Orang yang baru mendengar akibatnya sering ingin langsung bertanya, dan pertanyaan itu menunjukkan bagian mana yang ia timbang. Menjawabnya lebih berguna daripada menyelesaikan urutan yang sudah kamu latih.') },
      { id: 'kosong', title: 'Kalau jawabannya tidak kamu ketahui', body:
        p('Pertanyaan “apa yang terjadi kalau ditunda?” kadang tidak punya jawaban pasti, dan mengatakannya lebih baik daripada menebak. “Saya belum tahu seberapa sering ini terjadi. Beri saya satu hari untuk mencocokkan jadwal dengan keluhan” adalah jawaban yang dihormati banyak orang.',
          'Jawaban yang paling membebaskan mungkin “tidak terjadi apa-apa”. Ada kode kusut yang akan tetap kusut dan tetap bekerja selama bertahun-tahun karena tidak ada yang perlu mengubahnya. Menemukan itu di mejamu sendiri menghemat dua malam membuat halaman presentasi.') },
      { id: 'pendengar', title: 'Kapan dua belas halaman itu tepat', body:
        p('Pendengar yang berbeda mengubah semuanya. Di depan sesama tim teknis yang akan memilih rancangan, diagram dan potongan kode justru bahan utamanya. Auditor keamanan juga akan menagih rinciannya. Kesalahannya ada pada pasangan antara bahan dan ruangan.',
          'Jadi sebelum membuka perangkat presentasi, tulis nama orang yang akan memutuskan dan satu pertanyaan yang paling mungkin ia ajukan. Buat halaman untuk pertanyaan itu lebih dulu. Sering kali, setelah halaman itu selesai, kamu mendapati sebelas halaman lainnya tidak perlu dibuat.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w33-08-mencari-halaman-yang-tidak-ada',
    title: 'Kamu Membolak-balik Slide, Jawabannya Tidak Pernah Ditulis',
    excerpt: 'Satu pertanyaan sederhana di akhir presentasi, dan slide yang kamu cari ternyata tidak ada. Panduan untuk menit yang sunyi itu dan sehari sesudahnya.',
    tags: ['Presentasi', 'Rapat'],
    lead: 'Jarimu menekan tombol mundur. Halaman sembilan, delapan, tujuh. Kamu yakin pernah menuliskannya. Ruangan menunggu.',
    sections: [
      { id: 'sunyi', title: 'Kesunyian yang khas', body:
        p('Kamu baru selesai menjelaskan kenapa bagian pemilihan kursi di aplikasi bioskop perlu dibenahi. Penjelasannya rapi. Lalu pemilik bertanya, “Kalau kita biarkan sampai libur akhir tahun, apa yang terjadi?”',
          'Yang membuat momen ini membingungkan adalah rasa yakin bahwa jawabannya ada. Kamu memikirkan akibatnya setiap hari, jadi kamu merasa sudah menuliskannya. Padahal yang kamu pikirkan selama menyusun slide adalah penyebabnya. Akibatnya terasa terlalu jelas untuk disebut.') },
      { id: 'terjadi', title: 'Pertanyaan itu kabar baik', body:
        p('Orang yang ingin menolak biasanya cukup berkata “nanti kita lihat”. Pertanyaan tentang penundaan datang dari orang yang sedang menimbang. Ia sudah menerima bahwa masalahnya ada, dan sekarang mencari ukurannya untuk dibandingkan dengan hal lain di mejanya.',
          'Di kepalamu, kesunyian itu terasa seperti ujian yang gagal. Dari sisi pemilik, ia hanya sedang menunggu satu informasi. Kalau kamu menyadari perbedaan ini, tanganmu lebih mudah berhenti menekan tombol mundur.') +
        anatomy('Membongkar satu pertanyaan', 'Setiap potongannya memberi tahu bahan yang diperlukan.',
          ['Kalau kita biarkan', 'Ia sudah memasukkan “tidak berbuat apa-apa” sebagai pilihan yang sah.'],
          ['sampai libur akhir tahun,', 'Ia punya batas waktu yang berarti baginya. Catat tanggal itu.'],
          ['apa yang terjadi?', 'Ia meminta kejadian, dengan orang dan akibatnya.']) +
        p('Perhatikan juga apa yang tidak ia tanyakan. Ia tidak meminta bukti bahwa kodenya buruk, dan tidak mempertanyakan kemampuanmu. Artinya sebagian besar slide tadi sudah diterima begitu saja. Yang tersisa hanya satu lubang, dan ia menunjukkannya kepadamu dengan jelas.') },
      { id: 'tanda', title: 'Petunjuk yang muncul sebelum rapat', body:
        ul('Judul semua slide-mu adalah kata benda teknis: Arsitektur, Dependensi, Cakupan Tes.',
          'Tidak ada satu pun slide yang menyebut penonton bioskop atau petugas loket.',
          'Saat berlatih, bagian yang paling lancar adalah diagramnya, dan bagian penutupnya selalu kamu lewati.',
          'Rekan yang menonton latihanmu berkomentar “lengkap banget”, tanpa bertanya apa-apa.') +
        p('Petunjuk terakhir mudah disalahartikan sebagai pujian. Pendengar yang mengerti dan peduli biasanya punya pertanyaan.') },
      { id: 'menit', title: 'Yang dilakukan pada menit itu', body:
        p('Berhentilah mencari. Tutup slide-nya, atau minimal lepaskan tanganmu dari papan ketik, lalu bicaralah langsung kepada orangnya.') +
        chat('Jawaban tanpa slide', 'Kamu menyebut yang diketahui, mengakui yang belum, dan memberi jam.',
          { who: 'Pemilik', text: 'Kalau dibiarkan sampai libur akhir tahun, apa yang terjadi?' },
          { who: 'Kamu', text: 'Itu tidak ada di slide saya, dan seharusnya ada. Yang saya tahu: dua orang bisa mendapat kursi yang sama kalau memilih hampir bersamaan.', me: true },
          { who: 'Kamu', text: 'Yang belum saya tahu, seberapa sering itu sudah terjadi. Besok jam dua saya bawa hitungannya.', me: true },
          { who: 'Pemilik', text: 'Oke. Bawa juga tanggal kejadiannya.' }) +
        p('Kalimat “seharusnya ada” singkat dan ampuh. Ia menunjukkan bahwa kamu menangkap maksud pertanyaannya. Sesudah itu jangan menebak angka. Tebakan yang diucapkan di rapat cepat berubah menjadi fakta di catatan orang lain.') +
        p('Kalau pemilik mendesak meminta perkiraan saat itu juga, beri batas yang kamu yakini: “Paling sedikit sekali, karena saya ingat satu kejadian. Lebih dari itu saya harus cek.” Batas bawah yang jujur masih memberinya pegangan.') },
      { id: 'sehari', title: 'Sehari untuk menulis halaman itu', body:
        story('Dari pertanyaan ke satu halaman', 'Jamnya contoh. Pencarian dibatasi supaya hasilnya benar-benar siap besok.',
          { at: 'Sore ini', title: 'Tulis pertanyaannya utuh', text: 'Salin kata-katanya persis, termasuk batas waktu yang ia sebut.' },
          { at: 'Pagi', title: 'Cari kejadiannya', text: 'Buka catatan pengembalian uang dan tanya petugas loket. Cocokkan dengan jam pemesanan.' },
          { at: 'Siang', title: 'Bandingkan dengan masa depan', text: 'Film besar dan libur panjang membuat orang memesan berbarengan. Apakah itu memperbesar peluangnya?', tag: 'jawaban inti' },
          { at: 'Jam 2', title: 'Datang dengan satu halaman', text: 'Kejadian, seberapa sering, dan yang mungkin terjadi di akhir tahun. Tanpa diagram.', mood: 'up' }) +
        p('Bisa saja pencarianmu menghasilkan angka yang mengecewakan: sekali dalam setahun, dan langsung beres dengan mengganti kursi. Bawa juga hasil itu. Kamu sudah berjanji memberi jawaban, dan jawaban yang melemahkan permintaanmu tetap sebuah jawaban.') +
        p('Cocokkan juga dengan cara loket menanganinya. Mungkin penonton kedua selalu dipindah ke kursi lain tanpa dicatat, sehingga hitunganmu terlalu kecil. Kalau begitu, tulis bahwa angkanya adalah batas bawah dan sebutkan alasannya. Satu kalimat dari petugas loket tentang repotnya memindahkan penonton pada malam ramai bisa melengkapi angka yang kurang itu.') },
      { id: 'sesudah', title: 'Yang tersisa sesudahnya', body:
        p('Simpan pertanyaan itu di tempat yang mudah dilihat. Orang yang sama kemungkinan akan menanyakannya lagi untuk urusan lain, dengan kata yang sedikit berbeda. Lain kali, halaman pertamamu sudah punya judul.',
          'Rasa malunya sendiri biasanya hilang lebih cepat daripada yang kamu kira. Kebanyakan orang di ruangan itu hanya akan mengingat bahwa keesokan harinya kamu datang tepat waktu membawa jawabannya.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w33-09-lebih-lengkap-belum-tentu-jelas',
    title: 'Menambah Detail Tidak Selalu Menambah Jelas',
    excerpt: 'Saat penjelasan ditolak, naluri kita menambah diagram dan istilah. Pelajari kenapa itu sering memperburuk, dan cara mengetahui detail mana yang dibutuhkan.',
    tags: ['Komunikasi', 'Presentasi'],
    lead: 'Jelas dan lengkap terdengar seperti dua sifat yang selalu datang bersama. Dalam praktiknya, keduanya sering berebut tempat di halaman yang sama.',
    sections: [
      { id: 'montir', title: 'Dua montir di bengkel yang sama', body:
        p('Mobilmu berbunyi aneh. Montir pertama menjelaskan selama sepuluh menit: jenis bantalan roda, beban radial, merek pelumas. Montir kedua berkata, “Bantalan roda depan sudah aus. Kalau dipakai dalam kota masih bisa beberapa hari, tapi jangan dibawa ke luar kota. Rodanya bisa macet.”',
          'Montir pertama memberimu lebih banyak informasi. Montir kedua memberimu sesuatu yang bisa kamu putuskan: batalkan perjalanan akhir pekan atau perbaiki hari ini.',
          'Perbedaannya terletak pada pertanyaan mana yang dijawab, dan montir kedua kebetulan menjawab pertanyaan yang kamu bawa ke bengkel.') },
      { id: 'prinsip', title: 'Prinsipnya: detail melayani keputusan', body:
        p(b('Sebuah detail membuat penjelasan lebih jelas hanya kalau detail itu bisa mengubah keputusan pendengarnya.') + ' “Jangan dibawa ke luar kota” mengubah rencana. Merek pelumas tidak.',
          'Dari prinsip ini kamu mendapat alat penyaring yang mudah. Ambil satu detail dari penjelasanmu, lalu bayangkan kenyataannya kebalikan dari itu. Kalau keputusan pendengar akan tetap sama, detail tersebut milik lampiran.') +
        quad('Peta untuk setiap detail', 'Letakkan detailmu di salah satu kotak sebelum memasukkannya ke halaman utama.',
          ['Mudah dipahami', 'Butuh latar teknis'], ['Mengubah keputusan', 'Tidak mengubah'],
          [['Taruh di depan', 'Kejadian, frekuensi, biaya, tanggal'], ['Terjemahkan dulu', 'Penyebab yang membuat masalah akan membesar'],
            ['Sebut kalau ada waktu', 'Latar belakang, sejarah'], ['Simpan di lampiran', 'Diagram modul, potongan kode']], 0) +
        p('Perhatikan bahwa ukurannya ada pada pendengar. Merek pelumas menjadi penting kalau pemilik mobilnya alergi biaya dan bisa memilih merek lain. Jadi sebelum menyaring, kamu perlu tahu keputusan apa yang sedang ia hadapi. Kalau belum tahu, tanyakan di awal: “Yang perlu Ibu putuskan hari ini apa?” Pertanyaan itu sering memangkas separuh bahanmu dalam sekali jalan.') },
      { id: 'kenapa', title: 'Kenapa naluri menambah begitu kuat', body:
        p('Pertama, menambah detail adalah hal yang kita kuasai. Di tengah penolakan, orang kembali ke wilayah yang membuatnya merasa mampu.',
          'Kedua, penolakan sering dibaca sebagai “aku belum percaya”, padahal isinya mungkin “aku belum melihat akibatnya”. Untuk ketidakpercayaan, bukti teknis memang menolong. Untuk akibat yang hilang, bukti teknis hanya menebalkan bagian yang sudah diterima.',
          'Ketiga, detail melindungi penulisnya. Kalau nanti ada yang salah, kita bisa berkata semuanya sudah tertulis di halaman delapan. Perlindungan itu semu, karena risiko yang terkubur di halaman delapan praktis belum disampaikan.') +
        table(['Ucapan pendengar', 'Kemungkinan artinya', 'Yang menolong'],
          ['“Rumit juga ya.”', 'Sudah percaya, belum tahu artinya baginya', 'Akibat dan siapa yang kena'],
          ['“Masa sih sering?”', 'Meragukan ukurannya', 'Tanggal dan jumlah kejadian'],
          ['“Kok bisa begitu?”', 'Ingin tahu penyebab', 'Sekarang diagrammu berguna'],
          ['“Kita lihat nanti.”', 'Belum ada alasan memilih sekarang', 'Apa yang berubah kalau menunggu']) },
      { id: 'lapis', title: 'Berlapis, supaya tidak ada yang hilang', body:
        p('Meringkas terasa berbahaya karena ada yang dibuang. Jalan keluarnya adalah menyusun lapisan. Lapisan pertama satu kalimat, lapisan kedua setengah halaman, lapisan ketiga seluruh rinciannya. Setiap lapisan harus utuh dibaca sendiri.',
          'Untuk aplikasi pencatatan pasien, lapisan pertamanya: “Riwayat alergi kadang tidak ikut terbaca saat pasien pindah cabang.” Lapisan kedua memuat berapa kali itu ditemukan, bagaimana petugas menyiasatinya, dan berapa lama perbaikannya. Lapisan ketiga menjelaskan dua basis data yang tidak sinkron.',
          'Pendengar yang memilih seberapa dalam ia mau turun. Tugasmu memastikan tangganya ada.') +
        p('Uji lapisan pertama dengan membayangkan listrik padam tepat setelah kamu mengucapkannya. Kalau pendengarmu pulang hanya dengan satu kalimat itu, apakah ia membawa hal yang benar? “Riwayat alergi kadang tidak terbaca” lulus. “Kami punya masalah sinkronisasi” tidak lulus, sebab ia akan pulang tanpa tahu bahwa ada pasien yang bisa menerima obat yang keliru. Lapisan kedua dan ketiga boleh menyusul lewat dokumen, pada waktu yang ia pilih sendiri.') },
      { id: 'batas', title: 'Saat ringkas justru menyesatkan', body:
        p('Prinsip ini punya sisi gelap. Ringkasan bisa dipakai untuk menyembunyikan keraguan. “Aman” lebih pendek daripada “aman selama tidak ada dua cabang yang mengubah data pasien yang sama”, dan yang pendek itu keliru.',
          'Detail yang menyatakan batas dan ketidakpastian selalu lolos saringan, sebab ia bisa mengubah keputusan. Demikian pula ketika keputusannya memang teknis: rekan yang harus memilih antara dua rancangan membutuhkan rincian yang akan membuat manajer mengantuk.') },
      { id: 'coba', title: 'Percobaan kecil', body:
        p('Ambil penjelasan terakhir yang menurutmu sudah lengkap. Coret setiap detail yang tidak akan mengubah keputusan pembacanya, lalu lihat apa yang tersisa. Kalau yang tersisa hampir kosong, masalahnya ketahuan: kamu punya banyak sebab dan belum menulis akibatnya. Tambahkan satu kalimat itu, dan penjelasanmu akan lebih jelas walaupun panjangnya tinggal seperempat.') +
        p('Kirim versi pendek itu kepada orang yang dulu menolak, dan lihat apakah pertanyaannya berubah.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w33-10-ditolak-karena-tidak-paham',
    title: '“Dia Menolak karena Tidak Paham Teknologi”, Yakin?',
    excerpt: 'Kesimpulan ini nyaman dan hampir tidak bisa dibuktikan salah. Coba balik arahnya: seberapa paham kita tentang pekerjaan orang yang menolak itu?',
    tags: ['Komunikasi', 'Kerja tim'],
    lead: 'Sesudah permintaan ditolak, ada penjelasan yang langsung terasa pas. Ia tidak memerlukan bukti, dan ia membebaskanmu dari pekerjaan apa pun.',
    sections: [
      { id: 'nyaman', title: 'Kesimpulan yang terlalu nyaman', body:
        p('Kamu meminta tiga pekan untuk membenahi aplikasi pemesanan di sebuah percetakan. Pemiliknya menolak. Dalam perjalanan pulang, penjelasannya sudah tersusun: beliau orang mesin cetak, mana mengerti soal perangkat lunak.',
          'Penjelasan itu enak karena salahnya ada di orang lain, dan karena sebagian memang benar. Pemilik percetakan tidak tahu apa itu ketergantungan antarmodul. Namun ia juga tidak tahu cara kerja kompresor mesinnya, dan tetap bisa memutuskan kapan kompresor itu diganti.',
          'Ia sanggup memutuskan soal kompresor karena teknisinya datang membawa kalimat: “Kalau putus di tengah pesanan kalender, mesin berhenti dua hari.” Kompresor itu tetap misteri. Akibatnya jelas.') },
      { id: 'balik', title: 'Balik pertanyaannya', body:
        p('Sekarang giliranmu dinilai dengan ukuran yang sama. Berapa banyak dari pertanyaan ini yang bisa kamu jawab tentang orang yang menolakmu?') +
        checks('Seberapa paham kamu tentang pekerjaannya?',
          'Aku tahu bulan mana yang paling sibuk baginya.',
          'Aku tahu keluhan yang paling sering sampai ke mejanya.',
          'Aku tahu pilihan lain yang bersaing dengan permintaanku.',
          'Aku tahu kepada siapa ia harus menjelaskan keputusannya.',
          'Aku tahu apa yang membuatnya lembur belakangan ini.') +
        p('Kalau sebagian besar kosong, ketidakpahamannya ternyata berlaku dua arah. Bedanya, kamulah yang sedang meminta sesuatu, sehingga kamu pula yang lebih berkepentingan menyeberang.') +
        p('Mengisi kotak yang kosong itu tidak sulit. Tanyakan kepada bagian produksi kapan mesin paling penuh. Perhatikan apa yang selalu ia tanyakan lebih dulu di rapat. Baca pengumuman yang ia kirim ke pelanggan. Dalam sepekan kamu akan tahu lebih banyak tentang keputusannya daripada yang kamu pelajari selama setahun mengeluhkannya.') },
      { id: 'menimbang', title: 'Keputusan butuh bahan pembanding', body:
        p('Atasan memilih dengan membandingkan. Di mejanya ada mesin yang perlu diservis, pelanggan besar yang menagih, dan permintaanmu. Dua yang pertama datang dengan akibat dan angka. Permintaanmu datang dengan kata “berantakan”.') +
        table(['Permintaan', 'Kalau ditunda', 'Bisa dibandingkan?'],
          ['Servis mesin lipat', 'Pesanan undangan terlambat', 'Ya'],
          ['Bonus pelanggan besar', 'Kontrak bisa pindah', 'Ya'],
          ['Benahi modul pesanan', '“Makin susah dirawat”', 'Tidak']) +
        p('Dengan bahan seperti itu, memilih dua baris pertama adalah keputusan yang wajar. Orang yang sangat paham teknologi pun mungkin memilih sama kalau hanya diberi tabel ini.') },
      { id: 'biaya', title: 'Yang hilang kalau kamu tetap percaya', body:
        p('Mitos ini menghentikan usaha pada titik yang salah. Kalau masalahnya ada pada kemampuan orang lain, tidak ada yang bisa kamu perbaiki, jadi kamu berhenti mencoba. Beberapa bulan kemudian aplikasinya salah menghitung lembar pesanan besar, dan kamu berkata, “Sudah kubilang.”',
          'Padahal yang pernah kamu katakan hanya bahwa kodenya berantakan. Pemilik tidak pernah mendengar bahwa hitungan lembar bisa keliru. Ia akan merasa disembunyikan, dan perasaan itu beralasan.',
          'Sikapmu juga bocor. Orang cepat menangkap nada “sudahlah, Bapak tidak akan mengerti”. Setelah itu, penjelasan yang bagus pun didengar dengan waspada.') },
      { id: 'pengganti', title: 'Anggapan yang lebih produktif', body:
        p('Mulailah dari anggapan ini: ' + b('dengan informasi yang ia punya, penolakannya masuk akal.') + ' Anggapan itu belum tentu selalu benar, tetapi ia menghasilkan pertanyaan yang bisa ditindaklanjuti: informasi apa yang belum ia punya?',
          'Cara tercepat mengetahuinya adalah bertanya langsung, dengan nada ingin tahu:') +
        quote('“Boleh saya tahu apa yang membuat Bapak memilih menundanya? Saya mau tahu bagian mana yang belum saya jelaskan, atau pertimbangan apa yang belum saya lihat.”') +
        p('Jawabannya mungkin mengejutkan. Barangkali musim kalender tinggal sebulan dan ia takut ada perubahan apa pun di aplikasi. Itu alasan yang bagus, dan kamu sendiri akan menyarankan hal serupa kalau tahu.') +
        p('Dengarkan jawabannya tanpa langsung membantah. Kalau kamu menyela dengan penjelasan teknis, ia akan mengira pertanyaanmu tadi hanya jalan memutar untuk berdebat lagi. Catat, ucapkan terima kasih, dan kembali beberapa hari kemudian dengan usul yang sudah memperhitungkan alasannya. Usul kedua yang memuat kata-katanya sendiri biasanya disambut dengan suasana yang lain sama sekali.') },
      { id: 'benar', title: 'Saat ketidakpahaman memang sebabnya', body:
        p('Kadang mitos ini tepat. Ada keputusan yang meleset karena pendengar keliru memahami istilah, misalnya mengira “migrasi” berarti membeli server baru yang mahal. Ada juga yang mengira aplikasi, sekali jadi, tidak pernah perlu dirawat.',
          'Tandanya bisa diperiksa: minta ia mengulang dengan kata-katanya sendiri apa yang kamu minta. Kalau ulangannya meleset, ada salah paham yang bisa diluruskan dalam satu menit, sering cukup dengan perumpamaan mesin yang perlu diminyaki. Kalau ulangannya tepat dan ia tetap menolak, ia paham. Ia hanya menimbang dengan cara yang berbeda, dan di situlah percakapan yang sebenarnya baru dimulai.') +
        p('Bedakan keduanya sebelum memilih langkah, sebab meluruskan istilah kepada orang yang sudah paham hanya membuatnya merasa diremehkan.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w33-11-uji-presentasi-kalau-ditunda-setahun',
    title: 'Uji Presentasimu: “Kalau Ditunda Setahun, Lalu Apa?”',
    excerpt: 'Metode lima langkah untuk merombak presentasi teknis dengan satu pertanyaan, dikerjakan utuh pada contoh aplikasi pengiriman paket. Selesai dalam satu jam.',
    tags: ['Presentasi', 'Latihan'],
    lead: 'Uji ini hanya memerlukan secarik kertas dan kesediaan memindahkan halaman kesayanganmu ke belakang.',
    sections: [
      { id: 'bahan', title: 'Contoh yang akan kita bongkar', body:
        p('Sebuah jasa pengiriman punya aplikasi pelacakan paket. Bagian yang menghitung perkiraan tiba sudah tua, dan kamu ingin waktu dua pekan untuk menatanya. Presentasimu berisi enam halaman: arsitektur saat ini, masalah ketergantungan, contoh kode, arsitektur usulan, rencana kerja, dan terima kasih.',
          'Rapatnya besok. Kita punya satu jam.') +
        p('Angka dan nama halamannya boleh kamu ganti dengan milikmu.') },
      { id: 'satu', title: 'Langkah 1: tulis pertanyaannya di kertas', body:
        p('Tulis tangan, besar-besar: ' + b('“Kalau ditunda setahun, apa yang terjadi, dan pada siapa?”') + ' Letakkan di samping layar. Setahun dipilih karena cukup panjang untuk memaksa kejujuran. Kalau yang ditanyakan hanya sebulan, hampir semua hal tampak aman.',
          'Lalu telusuri keenam halaman dan cari yang menjawabnya. Hasilnya di contoh kita: tidak ada. Halaman kedua menyebut “berpotensi menimbulkan masalah”, dan itu belum bisa disebut jawaban.') +
        p('Tandai juga halaman yang hampir menjawab. Kalimat “berpotensi menimbulkan masalah” tadi menyimpan sesuatu: masalah apa, bagi siapa, kapan? Tulis ketiga pertanyaan itu di pinggir halaman. Bahan jawabanmu sering sudah ada di sana, hanya berhenti satu langkah terlalu cepat.') },
      { id: 'dua', title: 'Langkah 2: jawab dengan tiga lapis waktu', body:
        p('Menebak setahun ke depan terasa sulit, jadi bangun dari yang sudah diketahui. Isi tabel kecil ini:') +
        table(['Waktu', 'Pertanyaan bantu', 'Contoh jawaban'],
          ['Yang sudah terjadi', 'Apa yang tercatat tiga bulan terakhir?', 'Sebelas paket diberi perkiraan tiba di hari libur'],
          ['Yang sedang berjalan', 'Siapa yang menyiasatinya sekarang?', 'Layanan pelanggan mengoreksi lewat telepon'],
          ['Yang akan datang', 'Rencana apa yang memperbesarnya?', 'Layanan kirim hari yang sama dibuka bulan April']) +
        p('Angka dan tanggalnya contoh. Dua baris pertama harus kamu ambil dari catatan. Baris ketiga adalah perkiraan, jadi beri tahu pembaca bahwa itu perkiraan. Kalau baris ketiga kosong, tulis saja “kemungkinan tetap seperti sekarang”.') +
        p('Batasi pencarian sekitar dua puluh menit. Kalau catatannya sulit dibuka, tanyakan kepada layanan pelanggan berapa kira-kira telepon semacam itu dalam sepekan, dan tulis bahwa angkanya berasal dari ingatan. Perkiraan yang diberi label masih lebih menolong daripada baris kosong.') },
      { id: 'tiga', title: 'Langkah 3: jadikan satu halaman, taruh di depan', body:
        p('Rangkai ketiganya menjadi halaman pertama. Judulnya pun berupa kalimat, supaya orang yang hanya melihat sekilas tetap menangkapnya.') +
        quote(b('Perkiraan tiba kita salah di sekitar hari libur, dan layanan baru akan memperbanyaknya'),
          'Tiga bulan ini tercatat sebelas paket. Pelanggan menelepon, lalu petugas mengoreksi satu per satu. Layanan kirim hari yang sama memakai hitungan yang sama. Kalau dibiarkan, kami perkirakan telepon semacam ini bertambah mulai April. Sebagian besar paket lain tetap benar.') +
        p('Kalimat terakhir menjaga ukuran. Tanpanya, pendengar bisa mengira seluruh pelacakan kacau, dan kepercayaannya akan turun ketika tahu kenyataannya.') +
        p('Tahan keinginan menambahkan logo, gambar, atau grafik di halaman ini. Satu judul dan satu paragraf sudah cukup. Kalau rapatmu dipotong menjadi lima menit, halaman inilah yang akan dibahas, dan ia harus bisa berdiri tanpa ditemani suaramu.') },
      { id: 'empat', title: 'Langkah 4: pindahkan istilah ke lampiran', body:
        fig('Susunan baru', 'Tidak ada yang dibuang. Halaman teknis berpindah tempat, dan hanya dibuka kalau ditanya.',
          row(node('1', 'Akibat kalau ditunda', true), arr(), node('2', 'Usulan, biaya, yang mundur'), arr(), node('3', 'Rencana dan tanggal cek')),
          row(node('Lampiran', 'Arsitektur, ketergantungan, contoh kode'))) +
        p('Baca ulang tiga halaman depan dan cari istilah yang tersisa. “Ketergantungan antarmodul” menjadi “satu perubahan di hitungan libur ikut mengubah tarif”. Kalau suatu istilah tidak bisa dihindari, jelaskan dalam setengah kalimat pada saat pertama kali muncul.') },
      { id: 'lima', title: 'Langkah 5: latihan dengan satu penanya', body:
        p('Cari satu rekan dan beri ia tugas tunggal: setelah halaman pertama, bertanya “lalu kenapa?” sampai tiga kali. Kalau pada pertanyaan ketiga kamu masih menjawab dengan orang dan kejadian, kamu siap. Kalau kamu mulai membuka diagram, kembali ke langkah kedua.') +
        checks('Lolos uji kalau',
          'Halaman pertama menjawab “apa yang terjadi, dan pada siapa”.',
          'Setiap angka punya sumber yang bisa kutunjukkan.',
          'Perkiraan ditandai sebagai perkiraan.',
          'Bagian yang berjalan baik juga disebut.',
          'Presentasi masih masuk akal kalau hanya halaman pertama yang sempat dibahas.') +
        p('Minta rekanmu mencatat kata yang membuatnya mengernyit selama latihan. Perbaiki malam itu juga, lalu ucapkan halaman pertama sekali lagi tanpa melihat layar. Kalau kamu bisa menceritakannya sambil berjalan ke dapur, kamu sudah menguasai isinya.') },
      { id: 'batal', title: 'Hasil yang membatalkan rapat', body:
        p('Kadang langkah kedua menghasilkan tiga baris kosong. Tidak ada kejadian, tidak ada yang menyiasati, tidak ada rencana yang memperbesar. Batalkan rapatnya dan ucapkan alasannya singkat: “Setelah saya periksa, ini bisa menunggu.” Satu jam latihan baru saja mengembalikan waktu beberapa orang.',
          'Simpan catatannya beserta tanggal. Keadaan berubah, dan ketika layanan baru diumumkan setengah tahun lagi, baris ketiga mungkin tidak kosong lagi.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w33-12-pertanyaan-yang-membuat-terdiam',
    title: 'Pertanyaan Sederhana yang Pernah Membuatmu Terdiam',
    excerpt: 'Pertanyaan yang membuatmu kehilangan kata biasanya menunjuk satu bagian yang belum dipikirkan. Panduan membongkarnya kembali, tanpa menghukum diri.',
    tags: ['Refleksi', 'Komunikasi'],
    lead: 'Jawaban terbaik sering datang saat kamu sedang mencuci piring, tiga jam setelah rapat bubar. Jawaban yang terlambat itu masih bisa dipakai.',
    sections: [
      { id: 'panggil', title: 'Panggil kembali momennya', body:
        p('Ingat satu waktu ketika kamu sudah menyiapkan penjelasan panjang, lalu satu pertanyaan pendek membuatmu diam. Tulis pertanyaannya sedekat mungkin dengan aslinya, dan siapa yang mengucapkannya.',
          'Kalau yang teringat lebih dulu adalah rasa panas di wajah, biarkan sebentar. Yang kita cari hanya kalimatnya. Rasa malu cenderung membesarkan nada bertanya, sehingga kalimat yang sebenarnya biasa terdengar seperti serangan.') },
      { id: 'jenis', title: 'Jenis pertanyaannya apa?', body:
        p('Pertanyaan yang menghentikan orang umumnya jatuh ke salah satu jenis di bawah. Contohnya memakai rapat tentang aplikasi pemesanan katering.') +
        table(['Jenis', 'Contoh', 'Yang ditunjuknya'],
          ['Akibat', '“Kalau tidak dikerjakan kenapa?”', 'Kamu menyiapkan sebab, belum akibat'],
          ['Ukuran', '“Seberapa sering?”', 'Kamu punya kesan, belum punya catatan'],
          ['Pembanding', '“Kenapa ini dulu, kenapa jangan menu diet?”', 'Kamu melihat pekerjaanmu sendirian'],
          ['Pemilik', '“Siapa yang minta ini?”', 'Alasannya mungkin datang darimu sendiri'],
          ['Akhir', '“Kapan bisa dibilang beres?”', 'Pekerjaannya belum punya batas']) +
        p('Cocokkan milikmu. Kalau ternyata kamu pernah terdiam beberapa kali pada jenis yang sama, itu temuan yang paling berharga dari latihan ini. Kamu tahu persis apa yang harus disiapkan lebih dulu setiap kali.') +
        p('Jenis “pembanding” patut mendapat perhatian lebih. Pertanyaan itu mudah terdengar seperti sindiran, padahal isinya nyata: ada menu diet yang ditunggu pelanggan, dan waktu tim hanya satu. Orang yang mengajukannya sedang berbagi masalah yang ia hadapi setiap hari, yaitu memilih di antara hal yang sama-sama terdengar penting.') },
      { id: 'reaksi', title: 'Apa yang kamu lakukan saat diam?', body:
        ul(b('Mengulang penjelasan dengan kata lain.') + ' Biasanya karena kamu mendengar “aku tidak mengerti”, padahal yang ditanyakan hal lain.',
          b('Menebak angka.') + ' Tekanan untuk terlihat siap lebih besar daripada keberanian berkata “belum tahu”.',
          b('Menjadi defensif.') + ' Pertanyaannya menyentuh sesuatu yang sudah kamu ragukan sendiri.',
          b('Berkata “nanti saya cek”, lalu lupa.') + ' Niatnya baik, dan yang diingat orang adalah kabar yang tidak pernah datang.') +
        p('Kenali reaksi bawaanmu tanpa menghakiminya. Reaksi itu akan muncul lagi, dan mengenalinya memberimu jeda sekitar satu tarikan napas untuk memilih yang lain.') +
        p('Coba ingat juga reaksi orang yang bertanya setelah kamu menjawab. Apakah ia bertanya lagi, mengangguk lalu pindah topik, atau menutup bukunya? Pertanyaan lanjutan berarti ia masih menunggu. Anggukan yang terlalu cepat sering berarti ia berhenti berharap mendapat jawabannya, dan itu lebih patut kamu tindak lanjuti daripada pertanyaan yang terang-terangan.') },
      { id: 'jawaban', title: 'Tulis jawaban yang terlambat', body:
        p('Sekarang jawab pertanyaan itu di kertas, seolah orangnya masih menunggu. Batasi tiga kalimat. Kalau jawabannya membutuhkan data yang tidak kamu punya, tulis di mana data itu bisa ditemukan.') +
        chat('Contoh jawaban yang datang belakangan', 'Tiga kalimat, tanpa istilah, dengan bagian yang belum diketahui.',
          { who: 'Kepala dapur', text: 'Kalau tidak dikerjakan, kenapa?' },
          { who: 'Kamu', text: 'Pesanan yang diubah setelah jam empat kadang tidak sampai ke dapur. Kemarin lusa itu terjadi pada satu acara kantor. Saya belum tahu seberapa sering, tapi bisa saya hitung dari catatan komplain.', me: true }) +
        p('Bandingkan dengan yang kamu ucapkan waktu itu. Jaraknya biasanya sempit: satu kejadian dan satu pengakuan. Pengetahuannya sudah kamu miliki, hanya belum pernah diminta keluar dalam bentuk ini.') },
      { id: 'kirim', title: 'Masih bisakah dikirim?', body:
        p('Sering kali bisa, dan sering kali disambut. Kalau keputusannya masih terbuka, kirim pesan pendek: “Kemarin Ibu bertanya soal akibatnya, dan jawaban saya kurang. Ini yang seharusnya saya sampaikan.” Orang jarang menerima pesan seperti itu, sehingga kesannya bertahan.',
          'Kalau keputusannya sudah lewat lama, simpan saja. Jangan membuka kembali urusan yang sudah selesai hanya untuk memperbaiki citramu. Jawabannya akan berguna pada kesempatan berikutnya.') +
        p('Pesan itu sebaiknya pendek dan tidak meminta apa pun. Begitu kamu menambahkan “jadi bisakah dipertimbangkan lagi?”, penerimanya akan membacanya sebagai bujukan. Biarkan jawabannya bekerja sendiri.') },
      { id: 'cermin', title: 'Yang mungkin terungkap tentang dirimu', body:
        p('Ada kemungkinan pertanyaan itu membuatmu diam karena jawabannya “tidak ada”. Kamu ingin mengerjakan sesuatu, dan belum pernah memeriksa apakah ada yang memerlukannya. Ini wajar. Rasa ingin merapikan adalah dorongan yang baik, dan ia tetap perlu ditemani alasan ketika memakai waktu orang lain.',
          'Mungkin juga kamu mendapati bahwa orang yang bertanya sebenarnya menolongmu. Coba ingat lagi nadanya setelah mengetahui jenis pertanyaannya. Apakah masih terdengar menyudutkan, atau mulai terdengar seperti orang yang sedang berusaha mengerti?') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Tulis pertanyaan yang paling sering menghentikanmu di bagian atas dokumen kosong, dan jadikan itu pola awal untuk penjelasan berikutnya. Sebelum mengetik hal lain, jawab dulu baris itu. Kalau kamu ingin lebih yakin, mintalah orang yang dulu bertanya untuk membaca rancanganmu lebih awal. Ia sudah terbukti pandai menemukan bagian yang kosong.') },
    ],
  },
];
