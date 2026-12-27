import { p, ul, ol, b, table, vs, checks, story, chat, screens, fig, node, arr, row, ask, loop, pre } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w19-19-tombol-kembali-versi-lama',
    title: 'Tombol “Kembali ke Versi Lama” yang Ternyata Tidak Ada',
    excerpt: 'Di kepala, rollback itu satu klik. Kenyataannya ada pertanyaan, perintah, dan pembuktian di baliknya. Inilah isi perjalanan mundur satu versi yang sebenarnya.',
    tags: ['Rollback', 'Rilis'],
    lead: '“Ya sudah, kembalikan saja ke yang kemarin.” Semua orang mengangguk. Lalu ruangan hening, karena masing-masing menunggu orang lain yang tahu caranya.',
    sections: [
      { id: 'koperasi', title: 'Keputusan mudah, pelaksanaan samar', body:
        p('Bayangkan aplikasi koperasi simpan pinjam. Sejak versi baru naik siang tadi, anggota tidak bisa melihat saldo. Belum ada yang tahu kenapa. Versi kemarin sehat, dan seseorang mengusulkan untuk kembali ke sana.',
          'Keberatan pertama biasanya berbunyi, “tapi penyebabnya belum ketemu”. Justru keadaan itulah alasan terkuat untuk mundur. Kalau sebabnya sudah diketahui, kamu punya pilihan memperbaikinya. Selama belum diketahui, satu-satunya keadaan yang kamu tahu sehat adalah versi kemarin.',
          'Mengembalikan versi, atau rollback, berarti menjalankan lagi paket yang sebelumnya sudah terbukti bekerja. Kamu tidak menulis kode baru. Karena itu kamu juga tidak perlu memahami apa yang salah pada kode yang baru.',
          'Petugas koperasi yang berhadapan dengan anggota tentu lebih suka kabar ini daripada kabar tentang kemajuan pencarian. Ia bisa mulai berkata, “sebentar lagi seperti kemarin”, dan kalimat itu punya arti yang jelas.') },
      { id: 'data', title: 'Satu pertanyaan sebelum bergerak', body:
        p('Ada satu hal yang bisa mengubah rollback menjadi gangguan kedua: data. Kode bisa kembali ke kemarin dalam hitungan menit. Data tidak ikut kembali. Versi lama akan membaca data yang sudah disentuh versi baru, dan ia belum tentu mengerti.') +
        table(['Yang dilakukan versi baru', 'Nasib versi lama'],
          ['Menambah kolom yang boleh kosong', 'Biasanya aman, kolomnya diabaikan'],
          ['Menghapus atau mengganti nama kolom', 'Gagal, karena yang dicari tidak ada'],
          ['Menyimpan status baru, misalnya “ditinjau”', 'Bisa bingung atau salah tampil'],
          ['Mengubah arti isi, misalnya rupiah menjadi sen', 'Berjalan, tetapi angkanya salah']) +
        p('Baris terakhir paling berbahaya karena tidak ada galat yang muncul. Saldo tampil dengan rapi dan nilainya keliru seratus kali lipat. Jadi pertanyaannya berbunyi: ' + b('apakah versi baru mengubah bentuk atau arti data?') + ' Tanyakan kepada orang yang menulis perubahan itu, lalu lihat sendiri berkas perubahan basis datanya.') },
      { id: 'dibalik', title: 'Yang ada di balik satu tombol', body:
        p('Setelah jawabannya aman, barulah kamu mencari tombolnya. Di beberapa layanan memang ada tombol. Di banyak tempat, yang ada adalah serangkaian hal yang harus kamu ketahui:') +
        ul('Versi mana yang terakhir sehat. “Yang kemarin” belum tentu tepat kalau kemarin ada dua rilis.',
          'Di mana paketnya, dan apakah masih disimpan.',
          'Perintah apa yang menjalankannya, dan siapa yang boleh menjalankan.',
          'Pengaturan apa yang ikut berubah pada rilis itu dan harus ikut dikembalikan.',
          'Berapa lama prosesnya, supaya orang lapangan bisa diberi jam yang masuk akal.') +
        p('Kalau semua itu tersimpan di kepala satu orang, tombolmu sebenarnya adalah orang tersebut. Tombolnya bisa sakit, cuti, atau sedang di atas motor.',
          'Satu hal lagi yang perlu diputuskan adalah siapa yang boleh berkata “ya, mundur”. Kalau jawabannya harus menunggu persetujuan dari orang yang sedang di pesawat, perintah tercepat pun tidak menolong. Sepakati wewenangnya sebelum ada gangguan.',
          'Sebelum menjalankan perintahnya, simpan dulu bukti dari versi yang rusak: catatan galat, nomor versi, dan beberapa contoh kejadian. Beberapa sistem membuang catatan lama ketika paketnya diganti, dan kamu akan memerlukannya nanti untuk mencari sebab.') },
      { id: 'bukti', title: 'Berjalan belum berarti pulih', body:
        p('Perintah selesai, layar menulis “sukses”. Yang terbukti baru satu hal: paket lama menyala. Anggota koperasi belum tentu sudah melihat saldonya. Mungkin simpanan sementara di server masih berisi data dari versi baru. Mungkin baru separuh server yang berganti.') +
        fig('Dari keputusan sampai benar-benar pulih', 'Orang sering berhenti di kotak kedua.',
          row(node('Putuskan', 'Data aman, versi jelas'), arr(), node('Jalankan', 'Paket lama menyala'), arr(), node('Buktikan', 'Satu anggota membuka saldonya', true), arr(), node('Pantau', 'Kegagalan baru berhenti'))) +
        p('Telepon satu petugas dan minta seorang anggota mencoba sendiri. Lalu periksa cabang yang lain dan lihat apakah kegagalan baru masih muncul di catatan. Setelah keduanya bersih, tulis jam pulihnya.',
          'Sebabnya mungkin masih misterius pada saat itu. Rasanya memang ganjil, menyelesaikan gangguan tanpa memahaminya. Orang yang akhirnya bisa menarik simpanannya sore itu tidak merasakan keganjilan apa pun.') },
      { id: 'batas', title: 'Yang tidak disembuhkan oleh mundur', body:
        p('Rollback menolong kalau gangguannya datang bersama rilis. Kalau penyedia pesan singkat sedang mati, versi mana pun akan gagal mengirim kode masuk. Kalau ruang penyimpanan penuh, versi lama akan ikut kehabisan tempat.',
          'Rollback juga tidak memperbaiki data yang telanjur rusak. Kalau versi baru sempat mencatat bunga dua kali, kembali ke versi lama hanya menghentikan pencatatan salah berikutnya. Yang sudah salah harus dibetulkan sebagai pekerjaan tersendiri, dan daftar anggotanya perlu kamu simpan sejak sekarang.',
          'Selain itu, periksa isi lain dari versi yang akan kamu tinggalkan. Kalau di dalamnya ada tambalan keamanan, mundur membuka lubangnya lagi. Kadang pilihan yang lebih baik adalah mematikan satu fitur saja. Semua ini bisa dijawab dalam beberapa menit, asal ada yang menanyakannya sebelum menekan tombol yang ternyata tidak ada itu.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w19-20-satu-orang-mencoba-sendiri',
    title: 'Versi Lama Sudah Jalan, Sekarang Biarkan Satu Orang Mencoba',
    excerpt: 'Status server hijau, tetapi belum ada yang bersorak. Kenali jeda pendek sebelum gangguan boleh disebut pulih, dan isi jeda itu dengan satu percobaan nyata.',
    tags: ['Rollback', 'Pengujian'],
    lead: 'Teleponnya masih tersambung. Kamu mendengar langkah kaki, bunyi kunci, lalu tidak ada apa-apa selama beberapa detik. Tidak ada satu orang pun di ruangan yang mengetik.',
    sections: [
      { id: 'momen', title: 'Beberapa detik yang panjang', body:
        p('Loker paket di lobi beberapa apartemen menolak semua kode ambil sejak siang. Timmu baru saja mengembalikan versi kemarin. Layar menunjukkan semua layanan hijau. Seseorang sudah mulai menulis “sudah normal ya” di grup.',
          'Kamu meminta ia menunggu, lalu menelepon satpam di apartemen yang paling ramai.') +
        chat('Uji yang paling pendek dan paling jujur', 'Kuncinya ada pada permintaan pertama: jangan dibantu.',
          { who: 'Kamu', text: 'Pak, ada penghuni yang mau ambil paket?', me: true },
          { who: 'Satpam', text: 'Ada satu. Saya bukakan pakai kunci cadangan?' },
          { who: 'Kamu', text: 'Jangan dulu. Biarkan dia pakai kode seperti biasa.', me: true },
          { who: 'Satpam', text: 'Sebentar... Nah, kebuka, Mas.' })+
        p('Baru sekarang kamu tahu sesuatu yang tidak diketahui layar hijau tadi: kode milik orang sungguhan, di loker sungguhan, membuka pintu sungguhan.',
          'Perhatikan juga godaan di baris kedua. Satpam itu ingin menolong, dan kunci cadangan ada di tangannya. Kalau kamu tidak melarangnya, percakapan akan tetap berakhir dengan pintu terbuka, dan kamu tidak belajar apa-apa tentang sistemnya.') },
      { id: 'terjadi', title: 'Kenapa layar hijau tidak cukup', body:
        p('Pemeriksaan otomatis menjawab pertanyaan yang ditulis orang jauh sebelum hari ini. Biasanya: apakah layanan menyala dan membalas? Loker yang tadi siang menolak semua kode pun mungkin menyala dan membalas dengan cepat. Balasannya saja yang salah.',
          'Ada bagian lain yang tidak terlihat dari server. Perangkat di lobi mungkin menyimpan daftar kode sendiri dan baru memperbaruinya setiap beberapa menit. Kode yang dibuat selama gangguan mungkin tetap cacat meskipun kode baru sudah benar.',
          'Satu orang yang mencoba dengan cara biasa melewati seluruh rantai itu sekaligus. Kamu tidak perlu menebak bagian mana yang belum ikut sembuh.',
          'Itu pula sebabnya uji ini tidak bisa digantikan oleh rekan di ruangan yang membuka aplikasi dari laptopnya. Ia hanya melewati separuh rantai, yaitu separuh yang memang sudah kamu lihat.') },
      { id: 'tanda', title: 'Tanda bahwa kamu terlalu cepat lega', body:
        ul('Pesan “sudah normal” ditulis sebelum ada satu pengguna pun yang berhasil.',
          'Yang mencoba adalah anggota tim sendiri, dengan akun uji yang tidak pernah kena masalah.',
          'Petugas lapangan masih membantu dengan cara darurat, sehingga tidak ada yang tahu apakah cara biasa bekerja.',
          'Hanya satu lokasi yang diperiksa, padahal yang kena beberapa.') +
        p('Tanda ketiga mudah terlewat. Orang yang baik hati akan terus membukakan pintu. Selama ia melakukannya, gangguan yang belum sembuh pun akan terlihat sembuh.',
          'Ada tanda kelima yang datang dari dalam dirimu. Kamu enggan menelepon karena takut mendengar jawabannya. Rasa enggan itu petunjuk yang bagus bahwa teleponnya perlu dilakukan sekarang.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah versi lama menyala', body:
        ol(b('Pilih satu orang yang tadi gagal.') + ' Kasusnya lebih meyakinkan daripada pengguna baru, karena datanya lahir saat gangguan.',
          b('Minta ia memakai cara biasa.') + ' Petugas berdiri di dekatnya, tetapi tangannya diam.',
          b('Dengarkan hasilnya langsung.') + ' Tetap di telepon. Laporan yang datang belakangan sering sudah diringkas menjadi “aman”.',
          b('Ulangi di lokasi lain.') + ' Satu percobaan per lokasi sudah cukup untuk awal.',
          b('Lihat catatan kegagalan.') + ' Bandingkan sepuluh menit sebelum dan sesudah. Angka barunya harus berhenti, dan percobaan yang berhasil harus muncul.') +
        screens('Tiga keadaan yang mirip dari jauh', 'Hanya layar ketiga yang boleh disebut pulih.',
          { name: 'Menyala', state: 'loading', text: 'Layanan aktif, belum dicoba' },
          { name: 'Dibantu', state: 'empty', text: 'Pintu dibuka petugas' },
          { name: 'Pulih', state: 'ok', text: 'Penghuni membuka sendiri' }) },
      { id: 'gagal', title: 'Kalau percobaannya gagal', body:
        p('Kecewa boleh, panik tidak perlu. Kamu baru saja menemukan sisa masalah saat hanya satu orang yang mencoba, sebelum pengumuman menyuruh semua penghuni turun ke lobi.',
          'Sampaikan terima kasih kepada penghuni yang mencoba, dan persilakan satpam membukakan lokernya dengan kunci cadangan. Ia sudah membantu timmu. Tidak perlu membuatnya berdiri di sana sampai percobaan ketiga.',
          'Tanyakan dulu apakah gagalnya sama seperti tadi siang. Kalau sama persis, mungkin versi lama belum sampai ke perangkat, atau masalahnya memang tidak datang dari rilis. Kalau berbeda, mungkin hanya data yang dibuat selama gangguan yang masih cacat. Coba satu kode yang baru dibuat untuk membedakannya.',
          'Untuk sistem yang tidak bisa dicoba orang sungguhan, misalnya penarikan dana atau pengiriman obat, pilih kasus yang paling kecil dan paling mudah dibatalkan, dengan izin orang yang bersangkutan. Jangan memakai pelanggan sebagai kelinci percobaan tanpa ia tahu.',
          'Setelah dua atau tiga lokasi berhasil, barulah pesan “sudah normal” dikirim. Sertakan jamnya dan minta orang melapor kalau masih gagal. Lalu, kalau mau, silakan bersorak pelan.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w19-21-pulih-tanpa-jawaban',
    title: 'Memulihkan Tidak Butuh Jawaban, Cukup Keadaan yang Sehat',
    excerpt: 'Kamu bisa kembali ke keadaan yang tadi pagi bekerja tanpa tahu apa yang rusak siang ini. Kenapa itu masuk akal, dan syarat apa yang membuatnya berlaku.',
    tags: ['Rollback', 'Cara berpikir'],
    lead: 'Listrik rumah padam satu sisi. Kamu mencabut setrika yang baru dicolokkan, menaikkan sakelarnya, dan lampu menyala. Tidak ada yang menuntutmu menjelaskan isi setrika itu sebelum makan malam.',
    sections: [
      { id: 'setrika', title: 'Setrika yang dicabut dulu', body:
        p('Yang kamu lakukan di depan kotak sakelar itu terasa wajar. Kamu tidak tahu apakah kabelnya terkelupas, pemanasnya rusak, atau bebannya terlalu besar. Kamu tahu satu hal: sebelum setrika dicolokkan, semuanya baik. Maka kamu kembali ke sebelum itu.',
          'Besok, dengan cahaya matahari dan obeng, kamu bisa memeriksanya. Setrikanya tidak akan ke mana-mana. Orang rumah sementara itu sudah mandi, makan, dan tidur dengan lampu menyala.',
          'Saat mengurus aplikasi, orang yang sama mendadak merasa harus menjelaskan setrikanya dulu.',
          'Sebagian karena bangga pada keahliannya. Sebagian lagi karena khawatir dikira menyapu masalah ke bawah karpet. Kedua alasan itu bisa dihormati tanpa membiarkan rumahnya gelap.') },
      { id: 'prinsip', title: 'Dua pertanyaan yang boleh dipisah', body:
        p('“Bagaimana supaya bekerja lagi?” dan “kenapa tadi berhenti?” sering diajukan dalam satu tarikan napas. Untuk masalah kecil keduanya memang terjawab bersamaan. Untuk gangguan yang sedang berlangsung, memisahkannya memberimu kebebasan.',
          'Memulihkan memerlukan sebuah tujuan, yaitu keadaan yang diketahui sehat, dan sebuah jalan ke sana. Itu saja. Penjelasan tidak termasuk dalam daftar.',
          'Contohnya layanan pinjam buku digital yang mendadak menolak semua peminjaman. Tujuannya: versi tadi pagi. Jalannya: menjalankan kembali paket versi itu. Orang yang ingin membaca malam ini sudah tertolong, sementara tim masih punya selusin teori yang belum diuji.') +
        vs('Bekal yang berbeda untuk dua pekerjaan', 'Untuk memahami', 'Untuk memulihkan',
          ['Alur kode dari awal sampai akhir', 'Versi terakhir yang sehat'],
          ['Sebab yang bisa dibuktikan', 'Waktu mulai yang cocok dengan rilis'],
          ['Waktu dan kepala yang tenang', 'Perintah yang tertulis'],
          ['Bisa dikerjakan besok', 'Dikerjakan sekarang']) },
      { id: 'kenapa', title: 'Kenapa menunda jawaban itu aman', body:
        p('Kode yang bermasalah tersimpan di riwayat. Ia tidak berubah semalaman. Catatan galat tersimpan, asalkan kamu menyalinnya sebelum mundur. Rekaman jam dan contoh kasus bisa dibaca kapan saja. Hampir semua bahan untuk mencari sebab punya umur lebih panjang daripada kesabaran orang yang sedang tertahan.',
          'Mencari dalam keadaan tenang juga lebih cepat. Kamu bisa menjalankan versi yang rusak di server uji, mengubah satu hal, mengulang, dan membatalkan. Di server yang sedang dipakai orang, setiap percobaan ikut dirasakan oleh orang lain.',
          'Ada juga manfaat bagi kepalamu. Dugaan yang ditulis sambil dikejar biasanya sempit, karena kamu hanya mencari yang bisa segera diperbaiki. Dugaan yang ditulis esok paginya lebih berani memeriksa sebab yang lebih dalam.',
          'Ada sebagian petunjuk yang memang hilang setelah mundur, misalnya isi memori atau antrean yang sedang macet. Kalau kamu bisa mengambil salinannya dalam satu atau dua menit, ambillah. Kalau perlu setengah jam, relakan. Kamu selalu bisa memunculkan masalah yang sama di tempat uji, atau menambah pencatatan supaya kejadian berikutnya lebih mudah dibaca.') },
      { id: 'syarat', title: 'Syarat supaya prinsip ini berlaku', body:
        ol(b('Ada keadaan sehat yang jelas.') + ' “Dulu kayaknya baik” belum cukup. Kamu perlu tahu versi mana, dan kapan terakhir kali terbukti bekerja.',
          b('Jalan kembalinya tidak merusak.') + ' Versi lama harus bisa membaca data yang ada sekarang.',
          b('Gangguannya datang bersama perubahan itu.') + ' Kalau jamnya tidak cocok, mundur hanya memindahkan masalah.') +
        p('Kalau salah satu syarat tidak terpenuhi, kamu mungkin memang perlu memahami lebih banyak sebelum bergerak. Setidaknya sekarang kamu tahu apa yang harus dipahami, dan itu jauh lebih sempit daripada seluruh kode.',
          'Syarat ketiga yang paling sering dilompati. Orang melihat ada rilis hari ini, lalu langsung menyalahkannya. Cocokkan jamnya dulu. Kalau keluhan pertama lebih tua daripada rilis itu, mundur akan memakan waktu dan tidak menyembuhkan apa-apa.') },
      { id: 'lain', title: 'Prinsip yang sama di ruang gawat darurat', body:
        p('Petugas medis yang menerima pasien dengan pendarahan berat akan menghentikan darahnya lebih dulu. Cerita lengkap tentang bagaimana lukanya terjadi menyusul. Mereka tetap bertanya beberapa hal, seperti alergi obat, karena jawabannya memengaruhi tindakan sekarang. Pertanyaan yang tidak mengubah tindakan boleh menunggu.',
          'Kamu bisa meminjam saringan itu. Saat gangguan, untuk setiap hal yang ingin kamu ketahui, tanyakan: apakah jawabannya mengubah langkah berikutnya? “Apakah bentuk data berubah?” lolos. “Siapa yang menulis fungsi ini?” tidak.',
          'Pertanyaan yang tidak lolos tidak perlu dibuang. Tulis di daftar terpisah. Orang lebih mudah melepaskan rasa penasaran kalau tahu ada tempat menyimpannya, dan daftar itu menjadi bahan awal pencarian esok hari.') },
      { id: 'utang', title: 'Jangan sampai jawabannya tidak pernah dicari', body:
        p('Pemisahan ini punya risiko yang nyata. Setelah semuanya kembali normal, tekanan hilang, dan pertanyaan kedua mudah terlupakan. Dua pekan kemudian versi yang sama dinaikkan lagi dengan masalah yang sama di dalamnya.',
          'Jadi sebelum ruangan bubar, tentukan siapa yang akan mencari sebabnya dan kapan. Tahan juga rilis berikutnya dari bagian itu sampai jawabannya ada. Setrika tadi sebaiknya diberi kertas bertuliskan “jangan dicolok dulu”, supaya tidak ada penghuni rumah yang mengulang malam yang sama.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w19-22-mitos-rollback-kalah',
    title: 'Mitos: Rollback Berarti Mengaku Kalah',
    excerpt: 'Mundur satu versi terasa seperti gagal di depan umum, jadi tim bertahan di versi yang rusak. Lihat dari sisi pengguna, dan artinya menjadi sangat berbeda.',
    tags: ['Rollback', 'Budaya tim'],
    lead: 'Dua pekan kerja, satu demo yang mendapat tepuk tangan, lalu seseorang mengusulkan untuk mencabutnya sore ini juga. Wajar kalau ada yang langsung berkata, “kasih aku sepuluh menit lagi”.',
    sections: [
      { id: 'terasa', title: 'Kenapa mundur terasa memalukan', body:
        p('Kata-katanya sendiri sudah tidak bersahabat. Mundur, dicabut, dibatalkan, balik ke yang lama. Semuanya terdengar seperti kehilangan sesuatu. Sebaliknya, “sedang diperbaiki” terdengar gigih.',
          'Lalu ada penonton. Rilis biasanya diumumkan, kadang dirayakan. Penulis perubahannya diketahui semua orang. Mengembalikan versi membuat nama itu terlihat sekali lagi, kali ini di sebelah kata “gagal”.',
          'Di beberapa tim, perasaan itu diperkuat oleh kebiasaan. Orang bertanya “rilis siapa ini?” sebelum bertanya “berapa yang kena?”. Setelah melihatnya sekali, siapa pun akan berusaha keras supaya rilisnya sendiri tidak pernah ditarik.') },
      { id: 'biaya', title: 'Apa yang dibayar demi tidak terlihat kalah', body:
        p('Ambil contoh aplikasi pemesanan lapangan futsal. Setelah rilis sore, jadwal yang sudah dipesan tampil kosong, sehingga dua kelompok datang pada jam yang sama. Penulisnya yakin bisa memperbaikinya di tempat.') +
        story('Bertahan demi muka', 'Contoh. Setiap langkah terasa masuk akal ketika diambil.',
          { at: '17.05', title: 'Usul mundur ditolak', text: '“Tinggal satu baris kok.”' },
          { at: '17.20', title: 'Perbaikan pertama', text: 'Jadwal tampil, tetapi jam malamnya hilang.', mood: 'down' },
          { at: '17.45', title: 'Perbaikan kedua', text: 'Dipasang tergesa tanpa ada yang memeriksa.', mood: 'down' },
          { at: '18.10', title: 'Akhirnya mundur juga', text: 'Sekarang dengan lebih banyak pesanan ganda.', tag: 'satu jam kemudian' }) +
        p('Kalau tujuannya menghindari malu, rencana itu gagal total. Gangguan yang selesai dalam lima belas menit akan terlupakan pekan depan. Gangguan satu jam dengan dua regu futsal yang berebut lapangan akan diceritakan bertahun-tahun.',
          'Ada juga harga yang dibayar penulisnya sendiri. Menulis perbaikan sambil ditunggu banyak orang termasuk pekerjaan paling melelahkan yang ada. Mundur di awal akan memberinya malam yang biasa, dan pagi berikutnya untuk mencari sebab dengan kepala jernih.') },
      { id: 'pengguna', title: 'Tidak ada yang melihat nomor versi', body:
        p('Pemilik lapangan tidak tahu aplikasinya berada di versi berapa. Ia melihat apakah jadwalnya benar. Bagi orang itu, kembali ke versi kemarin tidak terlihat sebagai kemunduran. Ia melihat sistem yang rusak, lalu tidak rusak lagi.',
          'Di ujung lain, rekan-rekanmu melihat hal yang berbeda tetapi sama baiknya. Mereka melihat tim yang tahu cara pulang. Kemampuan itu tidak muncul sendiri. Ada orang yang menyimpan paket lama, menulis perintahnya, dan memikirkan bentuk data sebelum rilis.',
          'Ada keuntungan jangka panjang yang sering luput. Tim yang bisa mundur dalam beberapa menit berani merilis lebih sering dan lebih kecil. Tim yang takut mundur akan menumpuk perubahan, dan rilis yang besar justru lebih sulit diselamatkan.',
          'Bandingkan dengan pendaki yang berbalik ketika cuaca memburuk. Orang yang paham gunung tidak menyebutnya kalah. Mereka justru bertanya-tanya tentang pendaki yang memaksa naik.') },
      { id: 'kata', title: 'Mengubah cara tim membicarakannya', body:
        table(['Yang biasa terdengar', 'Yang bisa dicoba'],
          ['“Rilismu ditarik”', '“Kita kembali ke versi kemarin dulu”'],
          ['“Gagal rilis”', '“Rilisnya ditunda sampai sebabnya jelas”'],
          ['“Siapa yang bikin?”', '“Perubahan apa yang naik sore ini?”'],
          ['“Untung cepat ketahuan”', '“Terima kasih sudah cepat bilang”']) +
        p('Kalimat hanya separuh dari pekerjaan. Separuh lainnya adalah reaksi orang yang paling didengar di tim. Kalau ia pernah berkata, “aku pernah mundur tiga kali dalam sehari”, orang lain akan lebih ringan mengusulkannya.',
          'Perhatikan juga apa yang terjadi sehari sesudahnya. Kalau orang yang mengusulkan mundur mendapat ucapan terima kasih, usul berikutnya akan datang lebih cepat. Kalau ia mendapat sindiran, tim akan belajar untuk diam.',
          'Kamu juga bisa menghapus unsur keputusan pribadi. Sepakati pemicunya sebelum rilis, misalnya: kalau dalam lima belas menit pertama ada pesanan ganda, kita kembali. Saat itu terjadi, tidak ada orang yang kalah. Kesepakatannya yang berjalan.',
          'Pemicu yang baik menyebut angka dan jam, serta dirasakan pengguna. “Kalau ada masalah serius” terlalu lentur. Begitu ada yang harus menafsirkan kata serius, gengsi kembali ikut bicara.') },
      { id: 'benar', title: 'Kapan mundur memang patut disesali', body:
        p('Mitos ini punya sebutir kebenaran. Kalau tim mundur hampir setiap rilis, ada yang tidak beres sebelum rilis: pengujian yang tipis, perubahan yang terlalu besar, atau server uji yang jauh berbeda dari kenyataan. Rollback menyelamatkan pengguna. Ia tidak menyembuhkan kebiasaan yang membuatnya sering dibutuhkan.',
          'Mundur karena panik juga bisa keliru. Kalau satu keluhan tentang warna tombol membuat semua orang menarik rilis, orang kehilangan perbaikan lain yang berguna tanpa alasan yang sepadan. Lihat dulu dampaknya.',
          'Di antara kedua ujung itu, anggap rollback seperti payung di tas. Memakainya tidak berarti kamu salah membaca langit. Artinya hujan memang turun, dan kamu sudah memikirkannya sejak pagi.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w19-23-urutan-mundur-aman',
    title: 'Mundur Satu Versi dengan Aman, Langkah demi Langkah',
    excerpt: 'Lima langkah dari memeriksa bentuk data sampai menulis jam pulih, dikerjakan pada satu contoh lengkap: ongkos kirim toko daring yang mendadak nol rupiah.',
    tags: ['Rollback', 'Rilis'],
    lead: 'Rollback yang baik terasa membosankan. Setiap langkahnya menjawab satu pertanyaan, dan kamu tidak pindah ke langkah berikutnya sebelum jawabannya ada.',
    sections: [
      { id: 'kasus', title: 'Kasusnya: semua ongkos kirim nol', body:
        p('Sebuah toko daring merilis versi 42 pukul 14.00. Setengah jam kemudian bagian gudang bertanya kenapa semua pesanan gratis ongkir. Sebabnya belum diketahui. Versi 41 menghitung dengan benar sampai pukul 13.59.',
          'Tim sepakat mundur. Satu orang menjalankan perintah, satu orang membaca langkah dan mencatat jam. Pembagian ini membuat orang yang mengetik tidak perlu mengingat apa pun.',
          'Pembaca langkah juga bertugas mengulang keras-keras apa yang akan dijalankan sebelum tombol ditekan. “Versi 41, di server utama, benar?” Dua detik itu mencegah salah server, kesalahan yang terdengar konyol dan cukup sering terjadi.') },
      { id: 'data', title: 'Langkah 1: periksa bentuk data dan pengaturan', body:
        p('Buka daftar perubahan versi 42 dan cari dua hal: perubahan basis data, serta perubahan pengaturan.') +
        table(['Yang dicari', 'Temuan', 'Keputusan'],
          ['Kolom dihapus atau diganti nama', 'Tidak ada', 'Aman'],
          ['Kolom baru', 'Satu, boleh kosong', 'Aman, biarkan saja'],
          ['Status atau format baru', 'Tidak ada', 'Aman'],
          ['Pengaturan', 'Satuan berat dari gram ke kilogram', 'Harus ikut kembali']) +
        p('Baris terakhir hampir terlewat. Kalau hanya kodenya yang mundur, versi 41 akan membaca angka kilogram sebagai gram. Ongkos kirimnya tetap salah, hanya dengan cara yang lain. Jadi pengaturan dan kode dikembalikan berpasangan.',
          'Kolom baru tadi sengaja dibiarkan. Menghapusnya di tengah gangguan menambah risiko tanpa menolong siapa pun.',
          'Kalau tidak ada yang yakin apakah versi lama bisa membaca data yang sekarang, coba dulu di server uji dengan salinan struktur basis data terbaru. Lima menit di sana lebih murah daripada dua gangguan yang bertumpuk.') },
      { id: 'kembali', title: 'Langkah 2: simpan bukti, lalu kembalikan', body:
        p('Salin catatan galat dan sepuluh contoh nomor pesanan yang ongkosnya nol. Setelah itu tentukan versinya dengan nama yang tepat. Katakan “versi 41”, jangan “yang sebelumnya”.',
          'Perintahnya berbeda di setiap sistem. Kalau timmu memakai Kubernetes, bentuknya kira-kira seperti ini:') +
        pre('# lihat riwayat, pastikan nomornya\nkubectl rollout history deployment/toko\n\n# kembali ke revisi yang memuat versi 41 (contoh: 17)\nkubectl rollout undo deployment/toko --to-revision=17\n\n# tunggu sampai semua salinan berganti\nkubectl rollout status deployment/toko') +
        p('Nomor revisi di sana adalah nomor milik Kubernetes dan belum tentu sama dengan nomor versi aplikasimu, jadi cocokkan dulu dari riwayatnya. Pengaturan yang disimpan terpisah juga tidak ikut kembali oleh perintah ini. Kalau rilismu lewat layanan lain, cari padanannya: menjalankan ulang rilis lama, atau memasang paket versi 41. Hindari membangun ulang paket dari kode lama kalau paket aslinya masih ada, karena hasil bangunannya bisa sedikit berbeda.') },
      { id: 'uji', title: 'Langkah 3 dan 4: uji satu, lalu lihat angkanya', body:
        p('Status server hijau pukul 14.52. Sekarang buat satu kejadian nyata. Seorang rekan memesan satu barang ke alamat yang ongkosnya sudah diketahui. Hasilnya cocok: Rp18.000, sama seperti pagi tadi. Pesanan itu lalu dibatalkan dan dicatat supaya tidak ikut dikirim.',
          'Berikutnya, lihat pesanan orang lain. Dalam sepuluh menit setelah 14.52, berapa yang ongkosnya nol? Kalau masih ada, mungkin sebagian pembeli membuka halaman lama atau ada simpanan sementara yang belum diperbarui.') +
        fig('Jangan berhenti di hijau', 'Dua pemeriksaan ini melihat hal yang berbeda, dan keduanya diperlukan.',
          row(node('Status hijau', '14.52'), arr(), node('Satu pesanan nyata', 'Ongkosnya benar', true), arr(), ask('Masih ada ongkos nol?'), arr('tidak'), node('Pulih', '15.04')),
          loop('Masih ada: cari simpanan sementara, tunggu, lalu periksa lagi.')) },
      { id: 'nyatakan', title: 'Langkah 5: nyatakan pulih dan rapikan', body:
        p('Pukul 15.04 tidak ada lagi ongkos nol. Tulis jamnya dan kabari gudang. Pekerjaan sesudahnya masih ada: pesanan antara 14.00 dan 14.52 perlu diputuskan nasibnya oleh bagian operasional, dan versi 42 ditahan supaya tidak naik lagi secara otomatis pada rilis malam.',
          'Penahanan itu sering terlupa. Banyak sistem memasang versi terbaru setiap kali ada perubahan baru, sehingga satu perbaikan teks yang tidak berhubungan bisa membawa versi 42 kembali.') +
        checks('Lembar rollback',
          'Bentuk dan arti data tidak berubah, atau versi lama terbukti bisa membacanya',
          'Pengaturan yang berubah pada rilis itu ikut dikembalikan',
          'Tidak ada tambalan keamanan yang ikut hilang tanpa disadari',
          'Catatan galat dan contoh kasus sudah disalin',
          'Nomor versi tujuan disebut dengan tepat',
          'Satu kejadian nyata berhasil, di luar status server',
          'Kegagalan baru sudah berhenti di catatan',
          'Jam pulih ditulis dan versi bermasalah ditahan') +
        p('Kalau langkah pertama menemukan kolom yang dihapus atau arti data yang berubah, berhenti di sana. Urutan ini tidak lagi berlaku, dan memperbaiki maju dengan hati-hati mungkin lebih aman daripada memaksa versi lama membaca data yang tidak ia kenal.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w19-24-pengalaman-mundur-satu-versi',
    title: 'Tahukah Kamu Caranya Mundur, Tanpa Membuka Catatan?',
    excerpt: 'Ingat rollback pertamamu, atau bayangkan yang belum pernah terjadi. Pertanyaan-pertanyaan ini menunjukkan seberapa nyata jalan pulang yang timmu miliki.',
    tags: ['Refleksi', 'Rollback'],
    lead: 'Ambil kertas dan tulis perintah untuk mengembalikan aplikasimu ke versi sebelumnya. Jangan membuka apa pun. Berhenti di baris tempat kamu mulai menebak.',
    sections: [
      { id: 'kertas', title: 'Apa yang tertulis di kertasmu', body:
        p('Kebanyakan orang berhenti cukup awal. Ada yang tahu nama alatnya tetapi lupa pilihannya. Ada yang ingat harus menekan sesuatu di sebuah halaman, tetapi tidak ingat halaman mana. Ada yang menulis nama seorang rekan, dan itu pun jawaban yang jujur.',
          'Lupa perintah tidak membuatmu kurang cakap. Tidak ada orang yang menghafal hal yang jarang dipakai. Yang ingin kamu ketahui adalah berapa lama jarak antara kertas itu dan versi lama yang benar-benar berjalan. Tuliskan tebakanmu dalam menit di pojok kertas.',
          'Kalau kamu belum merawat aplikasi sungguhan, pakai proyek belajarmu. Situs pribadi pun punya versi kemarin, dan cara mengembalikannya memberi latihan yang sama.') },
      { id: 'pernah', title: 'Kalau kamu pernah melakukannya', body:
        p('Ingat kembali satu kejadian, sebaiknya yang pertama. Jawab dengan kejadian, jangan dengan pendapat.') +
        ol(b('Siapa yang memutuskan?') + ' Orang yang berwenang, orang yang paling lelah, atau tidak jelas?',
          b('Berapa lama dari usul sampai keputusan?') + ' Lalu berapa lama dari keputusan sampai selesai?',
          b('Apa yang tidak berjalan seperti bayanganmu?') + ' Paket yang sudah terhapus, izin yang kurang, pengaturan yang tertinggal.',
          b('Bagaimana kalian tahu bahwa sudah pulih?') + ' Dari layar, dari pengguna, atau dari berhentinya keluhan?',
          b('Apa yang berubah di timmu sesudahnya?') + ' Kalau tidak ada, apa yang membuatnya lewat begitu saja?') +
        p('Bandingkan dua angka pada pertanyaan kedua. Kalau memutuskan jauh lebih lama daripada mengerjakan, hambatanmu ada pada wewenang atau rasa enggan. Kalau sebaliknya, hambatannya ada pada catatan dan alat. Keduanya perlu diobati dengan cara berbeda.',
          'Pertanyaan keempat juga layak dibaca ulang. Tim yang mengetahui pulihnya dari berhentinya keluhan sebenarnya sedang menebak. Keluhan juga berhenti ketika orang sudah menyerah dan memakai cara lain.') },
      { id: 'belum', title: 'Kalau kamu belum pernah', body:
        p('Kamu tetap bisa memeriksanya lewat percakapan bayangan. Anggap aplikasi kasir yang kamu rawat mulai salah menghitung kembalian sepuluh menit setelah rilis, lalu coba jawab baris demi baris.') +
        chat('Percakapan yang belum terjadi', 'Setiap jawaban “nanti kucari” menambah menit pada tebakanmu tadi.',
          { who: 'Pemilik toko', text: 'Bisa dikembalikan seperti tadi pagi?' },
          { who: 'Kamu', text: 'Bisa. Versi tadi pagi nomornya ...', me: true },
          { who: 'Pemilik toko', text: 'Penjualan sejak tadi hilang tidak?' },
          { who: 'Kamu', text: 'Tidak, karena ...', me: true },
          { who: 'Pemilik toko', text: 'Jam berapa kasirnya bisa dipakai?' }) +
        p('Pertanyaan kedua dari pemilik toko itu sering membuat orang terdiam. Mengembalikan versi aplikasi berbeda dengan mengembalikan basis data dari cadangan. Yang pertama biasanya membiarkan data tetap di tempatnya. Yang kedua bisa membuang semua penjualan sejak cadangan terakhir. Kalau dua hal itu masih tercampur di kepalamu, hari ini saat yang bagus untuk memisahkannya.',
          'Pertanyaan ketiga menuntut angka. Jawaban jujurnya mungkin “aku belum tahu, karena belum pernah mencoba”. Simpan kalimat itu. Ia akan membantumu meminta waktu latihan kepada orang yang mengatur jadwal tim.') },
      { id: 'baca', title: 'Membaca jawabanmu', body:
        table(['Kalau jawabanmu...', 'Jalan pulang timmu...', 'Yang bisa dilakukan'],
          ['Tertulis lengkap di kertas', 'Ada di kepalamu', 'Pindahkan ke catatan bersama'],
          ['“Ada di dokumen, rasanya”', 'Mungkin sudah basi', 'Buka sekarang, cek tanggalnya'],
          ['Nama seorang rekan', 'Bisa cuti', 'Minta ia bercerita, kamu yang menulis'],
          ['Kosong', 'Belum diketahui', 'Tanyakan di pertemuan tim berikutnya']) +
        p('Jawaban “kosong” terdengar paling buruk, padahal bisa jadi paling mudah ditindaklanjuti. Tidak ada orang yang akan berpura-pura bahwa jalannya sudah ada. Baris kedua lebih licik, karena semua orang merasa sudah tenang.',
          'Coba tanyakan kepada dua rekan secara terpisah, lalu bandingkan jawabannya. Kalau keduanya menyebut langkah yang berbeda, kamu menemukan sesuatu yang jauh lebih baik diketahui sekarang daripada saat kasir tidak bisa dipakai.') },
      { id: 'langkah', title: 'Satu langkah untuk hari ini', body:
        p('Cari perintah atau langkah yang benar, lalu tempel di tempat timmu biasa membuka gangguan. Tidak perlu dokumen bagus. Tiga baris cukup: cara melihat versi yang sedang berjalan, cara kembali ke versi tertentu, dan cara memeriksa bahwa hasilnya benar.',
          'Setelah itu tanyakan kepada satu rekan, “kalau aku tidak ada, kamu bisa mengikuti ini?” Perhatikan baris yang membuatnya mengernyit. Di situlah kalimatmu masih mengandalkan sesuatu yang hanya ada di kepalamu.',
          'Perbaiki baris itu saat itu juga, dengan kata-kata yang dipakai rekanmu ketika bertanya. Biasanya kata-katanya lebih jelas daripada versimu.',
          'Simpan juga kertas dengan tebakan menit tadi. Suatu saat kamu akan mencobanya sungguhan di server uji, dan akan menyenangkan melihat seberapa jauh tebakan itu meleset.') },
    ],
  },
];
