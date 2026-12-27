import { p, ul, ol, b, c, pre, table, fig, node, arr, row, story, vs, checks, quote, chat, iceberg, receipt, hub, quad } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w23-13-log-yang-terlalu-banyak-bicara',
    title: 'Saat Log Menjawab Semuanya Kecuali yang Kamu Butuhkan',
    excerpt: 'Ribuan baris log bisa sama membingungkannya dengan tidak ada log. Pahami kenapa, dan gambar jalur datamu sebelum menambah satu baris lagi ke layar.',
    tags: ['Logging', 'Debugging'],
    lead: 'Setiap baris di layar itu jujur. Tidak satu pun bohong, dan kamu tetap tidak tahu apa-apa.',
    sections: [
      { id: 'banjir', title: 'Program akhirnya bercerita, terlalu banyak', body:
        p('Usaha laundry kiloan memakai aplikasimu untuk menghitung tagihan. Seorang pelanggan membawa 6 kilogram dan ditagih untuk 5. Membaca kode tidak memberi jawaban, jadi kamu memutuskan biar programnya yang bercerita. Kamu memasang log di setiap langkah: saat timbangan dibaca, saat paket dipilih, saat diskon dihitung, saat tagihan diperbarui.',
          'Kamu menjalankan rekap satu hari, dan layar langsung dipenuhi tulisan. Ribuan baris lewat lebih cepat daripada yang bisa dibaca siapa pun.',
          'Kamu mencari angka 5. Hasilnya ratusan, karena angka itu muncul di harga, jam, nomor nota, dan berat cucian orang lain. Kamu mencari kata “error”. Kosong. Program ini memang tidak merasa berbuat salah. Lalu kamu menggulir naik turun, berharap ada satu baris yang melompat ke mata.') },
      { id: 'sama', title: 'Pekerjaan lama dengan baju baru', body:
        p('Kalau dilihat dari dekat, menggulir log tanpa tujuan adalah membaca semua kode dalam bentuk lain. Kamu masih menunggu sesuatu tampak aneh. Bedanya, kode satu fungsi hanya beberapa puluh baris, sedangkan log dari fungsi itu berlipat sebanyak nota yang diproses.',
          'Lognya sendiri tidak salah. Ia menjawab persis apa yang diminta: ceritakan semuanya. Yang belum ada adalah pertanyaan yang membuat sebagian besar cerita itu boleh diabaikan.') +
        chat('Percakapan yang tidak berhasil', 'Bayangkan log sebagai saksi yang patuh dan sangat harfiah.',
          { who: 'Kamu', text: 'Apa yang terjadi hari Sabtu?', me: true },
          { who: 'Log', text: 'Nota 1 dibaca. Paket dipilih. Diskon 0. Nota 2 dibaca. Paket dipilih. Diskon 0. Nota 3...' },
          { who: 'Kamu', text: 'Yang salah yang mana?', me: true },
          { who: 'Log', text: 'Tidak ada yang bertanya soal itu waktu saya dipasang.' }) +
        p('Ada satu jebakan lagi. Karena layar penuh, kamu merasa informasinya sudah lengkap. Kalau jawabannya belum terlihat, kesimpulan yang muncul adalah “aku kurang jeli”, lalu kamu menggulir sekali lagi. Padahal bisa saja nilai yang kamu perlukan, yaitu berat yang tersimpan, tidak pernah ditulis di baris mana pun.') },
      { id: 'jalur', title: 'Letakkan keyboard, gambar jalurnya', body:
        p('Pertanyaan yang baik muncul lebih mudah setelah kamu melihat perjalanan datanya. Ambil kertas dan gambar tempat-tempat yang dilewati berat cucian itu, dari timbangan sampai nota.') +
        fig('Jalan yang dilewati 6 kilogram', 'Di ujung kiri angkanya benar, di ujung kanan sudah salah. Perubahannya terjadi di antaranya.',
          row(node('Timbangan', '6,0 kg'), arr(), node('Formulir', 'Diisi petugas'), arr(), node('Tersimpan', 'Berapa?', true)),
          row(node('Paket', 'Harga per kilo'), arr(), node('Tagihan', 'Dihitung'), arr(), node('Nota', '5 kg'))) +
        p('Gambar kecil ini mengubah dua hal. Kamu melihat bahwa hanya ada enam tempat, jauh lebih sedikit daripada ribuan baris tadi. Dan kamu melihat bahwa sebagian besar log yang kamu pasang berada di satu kotak saja, karena di sanalah kebetulan kamu sedang membaca.') },
      { id: 'tanya', title: 'Dari gambar ke satu pertanyaan', body:
        p('Sekarang pertanyaannya hampir tertulis sendiri: ' + b('berapa berat yang tersimpan untuk nota ini?') + ' Untuk menjawabnya kamu mungkin tidak perlu log sama sekali. Cukup buka satu catatan.',
          'Misalkan yang tersimpan 5. Harga, diskon, dan tampilan nota boleh dilupakan. Yang perlu dilihat hanya dari timbangan sampai penyimpanan. Mungkin formulirnya membuang angka di belakang koma saat timbangan menunjukkan 5,9 dan petugas membacanya sebagai 6. Mungkin petugas mengubah berat setelah nota dibuka. Pertanyaan berikutnya sudah sempit.',
          'Kalau memang perlu log, ia sekarang punya tugas. Satu baris di kotak penyimpanan, hanya untuk nota yang bermasalah, menuliskan berat yang diterima dan berat yang disimpan.') },
      { id: 'guna', title: 'Tempat log banyak memang diperlukan', body:
        p('Jangan sampai artikel ini membuatmu menghapus semua pencatatan. Aplikasi yang sudah dipakai orang membutuhkan log yang tetap menyala, karena kamu tidak ada di sana ketika masalah muncul. Bedanya terletak pada persiapannya.') +
        table(['Log dadakan', 'Log yang dirawat'],
          ['Dipasang saat panik', 'Dirancang bersama fiturnya'],
          ['Teks bebas', 'Punya kolom: waktu, nomor nota, kejadian'],
          ['Dibaca dengan menggulir', 'Dicari dengan saringan'],
          ['Dilupakan setelahnya', 'Punya masa simpan']) +
        p('Log yang dirawat boleh banyak karena bisa ditanyai. Kamu menyaring satu nomor nota dan mendapat delapan baris yang berurutan. Banyak atau sedikitnya baris tidak menentukan. Yang menentukan adalah bisa tidaknya kamu mengambil yang relevan.') },
      { id: 'jeda', title: 'Sebelum menambah satu baris', body:
        p('Kalau kamu mendapati diri menggulir lebih dari beberapa menit, berhenti. Itu tanda pertanyaannya belum ada, dan menambah log hanya memperdalam banjirnya. Gambar jalurnya, tandai kotak yang belum kamu ketahui nilainya, lalu pasang log di sana saja.',
          'Setelah nilainya terlihat, cabut lognya. Kotak berikutnya mendapat giliran. Dengan cara ini layar berisi dua atau tiga baris, dan setiap barisnya kamu tunggu.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w23-14-ribuan-baris-tanpa-jawaban',
    title: 'Dua Puluh Menit Menggulir Log Sambil Berharap',
    excerpt: 'Kamu mencari angka, ratusan hasil. Kamu mencari kata error, kosong. Kenali saat log berubah menjadi hiburan yang melelahkan, lalu hentikan dengan rapi.',
    tags: ['Logging', 'Kebiasaan kerja'],
    lead: 'Jarimu di roda tetikus, matamu di aliran teks. Dari jauh kamu tampak sedang bekerja sangat keras.',
    sections: [
      { id: 'layar', title: 'Yang ada di layarmu', body:
        p('Seorang pengemudi ojek online menerima bayaran 14.000, sementara penumpangnya membayar 15.000 tanpa potongan apa pun. Kamu menyalakan log paling lengkap, menjalankan ulang perhitungan malam itu, dan menunggu.') +
        pre('[21:04:11] tarif dihitung\n[21:04:11] masuk hitungOngkos\n[21:04:11] jarak ok\n[21:04:11] tarif dihitung\n[21:04:12] masuk hitungOngkos\n[21:04:12] 15000\n[21:04:12] jarak ok\n... 6.480 baris lagi') +
        p('Kamu mengetik 15000 di kotak pencarian: 312 hasil. Kamu mengetik 14000: 97 hasil. Kamu mengetik “error”: tidak ada. Kamu mencoba “gagal”, “null”, lalu “kosong”. Setelah itu tanganmu kembali ke roda tetikus dan mulai menggulir.') },
      { id: 'tarik', title: 'Kenapa sulit berhenti', body:
        p('Menggulir memberi harapan kecil yang terus diperbarui. Layar berikutnya mungkin memuat jawabannya. Setiap kali tidak ada, biayanya hanya sedetik, jadi kamu lanjut satu layar lagi. Dua puluh menit lewat tanpa pernah terasa sebagai keputusan.',
          'Ada pula perasaan bahwa jawabannya pasti di sana. Mungkin memang benar. Tetapi sebaris “15000” tanpa nomor perjalanan tidak bisa kamu kenali sebagai jawaban, walaupun ia lewat tepat di depan mata. Bisa jadi sudah lewat tiga kali.') +
        p('Orang yang lewat di belakangmu juga ikut memperpanjangnya. Layar penuh teks yang bergerak tampak seperti penyelidikan serius, sehingga tidak ada yang bertanya. Kalau yang terlihat hanya satu lembar kertas berisi lima kotak, seseorang mungkin sudah berhenti dan menawarkan bantuan.') },
      { id: 'tanda', title: 'Tanda yang muncul lebih dulu', body:
        ul('Kata pencarianmu makin umum, dari angka tertentu menjadi “error”.',
          'Kamu tidak bisa mengatakan seperti apa bentuk baris yang kamu cari.',
          'Kamu menggulir ke atas untuk memeriksa bagian yang tadi sudah dilewati.',
          'Kamu berpikir untuk menambah log lagi supaya “lebih jelas”.',
          'Baris-barisnya tidak menyebut perjalanan mana yang sedang dibicarakan.') +
        p('Tanda kedua cukup untuk berhenti saat itu juga. Mencari sesuatu yang belum bisa kamu gambarkan lebih dekat ke berharap daripada mencari.') +
        p('Tanda keempat layak diwaspadai karena menyamar sebagai solusi. Log tambahan membuat aliran berikutnya lebih panjang, dan kamu akan menggulirnya dengan cara yang sama. Selama bentuk barisnya belum bisa kamu sebutkan, tahan tanganmu.') },
      { id: 'sepuluh', title: 'Sepuluh menit yang menggantikannya', body:
        story('Dari aliran teks ke satu baris', 'Urutan contoh untuk ongkos yang selisih seribu.',
          { at: 'Menit 0–1', title: 'Hentikan alirannya', text: 'Simpan log ke berkas kalau perlu. Tutup jendelanya.' },
          { at: 'Menit 1–3', title: 'Pilih satu perjalanan', text: 'Tulis nomornya, ongkos penumpang, dan bayaran pengemudi.' },
          { at: 'Menit 3–6', title: 'Gambar jalannya', text: 'Pesanan, ongkos, potongan, saldo pengemudi, tampilan. Lima kotak.', tag: 'di kertas' },
          { at: 'Menit 6–8', title: 'Lingkari satu kotak', text: 'Berapa potongan yang tercatat untuk perjalanan ini?' },
          { at: 'Menit 8–10', title: 'Tanya hanya itu', text: 'Saring dengan nomor perjalanan, atau lihat datanya langsung.', mood: 'up' }) +
        p('Kalau nomor perjalanan tidak pernah ditulis di log, penyaringan tidak mungkin dilakukan. Itu temuan yang berguna, bahkan sebelum bugnya ketemu. Tambahkan nomor itu pada baris yang sudah ada, dan jangan menambah baris baru.') +
        p('Bagaimana kalau kotak yang kamu lingkari ternyata baik-baik saja? Itu tetap kemajuan. Ongkos yang tercatat benar dan potongan yang tercatat nol berarti selisihnya lahir saat saldo ditulis atau ditampilkan. Dua kotak tersisa, dan kamu tahu nomor perjalanan mana yang harus dipakai untuk memeriksanya. Bandingkan dengan keadaan sepuluh menit sebelumnya, ketika satu-satunya rencana adalah menggulir lebih pelan.') },
      { id: 'baris', title: 'Seperti apa baris yang bisa dikenali', body:
        p('Bandingkan dua cara menulis untuk kejadian yang sama:') +
        pre('15000\n\n[SELISIH] perjalanan=88213 ongkos=15000 potongan=1000 masuk_saldo=14000') +
        p('Baris kedua menjawab tiga pertanyaan sekaligus: perjalanan mana, nilai apa, dan bagaimana hubungannya. Kamu langsung melihat potongan seribu yang tidak tampil di halaman pengemudi. Belum tentu bug hitungan. Mungkin biaya layanan yang memang berlaku, tetapi lupa dijelaskan.',
          'Arah penyelidikannya berubah total oleh satu baris. Enam ribu baris lainnya tidak pernah dibutuhkan.') },
      { id: 'simpan', title: 'Kalau log mentahnya terlanjur menumpuk', body:
        p('Jangan buru-buru dibuang kalau berasal dari kejadian yang sulit diulang. Simpan salinannya di tempat yang aman, beri nama dengan tanggal dan nomor perjalanan, lalu cari dengan pertanyaan yang sudah sempit. Periksa juga apakah di dalamnya ada nomor telepon atau alamat penumpang sebelum kamu mengirimkannya kepada siapa pun.',
          'Kalau berasal dari komputermu sendiri dan bisa dijalankan ulang kapan saja, hapus tanpa rasa bersalah. Menjalankan ulang dengan dua baris yang tepat lebih murah daripada menambang enam ribu baris yang tidak pernah kamu minta.',
          'Lalu catat berapa lama kamu menggulir tadi. Angkanya biasanya lebih besar daripada yang terasa, dan itu alasan yang cukup untuk mengambil kertas lebih cepat pada kesempatan berikutnya.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w23-15-log-menjawab-kalau-ditanya',
    title: 'Log yang Baik Dimulai dari Pertanyaan, Baru Baris Kodenya',
    excerpt: 'Dua baris log yang dipasang untuk satu pertanyaan bisa mengalahkan dua ribu baris lainnya. Ini cara merumuskan pertanyaannya sebelum mengetik apa pun.',
    tags: ['Logging', 'Konsep dasar'],
    lead: 'Wartawan yang datang tanpa pertanyaan pulang membawa rekaman dua jam. Wartawan yang datang dengan tiga pertanyaan pulang membawa berita.',
    sections: [
      { id: 'prinsip', title: 'Satu baris, satu pertanyaan', body:
        p('Log untuk mencari bug adalah alat ukur. Seperti termometer, ia berguna kalau kamu tahu suhu siapa yang diukur dan berapa angka yang normal. Tanpa keduanya, angka 38 hanya angka.',
          'Maka sebelum menulis baris log, selesaikan kalimat ini: “Aku ingin tahu apakah ..., dan kalau hasilnya ..., aku akan ...”. Kalau tiga bagiannya terisi, lognya punya tugas. Kalau bagian terakhir kosong, baris itu akan ikut lewat tanpa mengubah apa pun.') },
      { id: 'contoh', title: 'Pengingat dari klinik gigi', body:
        p('Sebuah klinik gigi mengirim pesan pengingat setiap sore untuk pasien esok hari. Resepsionis bilang ada pasien yang tidak menerima. Tombol kirim berhasil, tidak ada galat, dan daftar penerima tampak lengkap.',
          'Godaannya adalah mencatat setiap langkah untuk setiap pasien. Coba mulai dari pertanyaannya dulu: apakah jumlah janji temu yang diambil sama dengan jumlah pesan yang dikirim?') +
        pre('[INGAT] diambil=42 janji untuk 2026-06-10\n[INGAT] dikirim=39 pesan') +
        p('Angka itu contoh, dan perhatikan betapa banyak yang dikatakannya. Tiga pasien hilang di antara pengambilan dan pengiriman. Kamu tidak perlu mencurigai penyedia pesan, jadwal tugas, atau HP pasien. Pertanyaan kedua langsung jelas: apa kesamaan tiga pasien yang hilang?',
          'Baris ketiga cukup menuliskan nomor janji yang dilewati beserta alasannya. Mungkin ketiganya punya nomor telepon dengan awalan yang tidak dikenali. Total log yang kamu pasang: tiga baris.') +
        p('Bandingkan dengan cara “catat semuanya”. Untuk 42 pasien dengan sepuluh langkah, kamu akan mendapat lebih dari empat ratus baris, lengkap dengan nama dan nomor telepon. Tiga pasien yang hilang tidak akan terlihat sebagai baris yang aneh. Mereka terlihat sebagai baris yang tidak ada, dan mata sangat buruk dalam menemukan sesuatu yang tidak ada.') },
      { id: 'jenis', title: 'Empat pertanyaan yang sering dibutuhkan', body:
        hub('Bentuk pertanyaan untuk log', 'Pilih satu sesuai gejalanya. Jarang ada bug yang membutuhkan keempatnya sekaligus.', 'Satu kasus nyata', 'Satu pasien, satu tanggal',
          ['Sampai atau tidak?', 'Untuk langkah yang diduga tidak pernah berjalan.'],
          ['Berapa jumlahnya?', 'Untuk data yang hilang atau berlipat.'],
          ['Nilainya apa?', 'Untuk hasil hitungan yang keliru.'],
          ['Cabang mana?', 'Untuk keputusan yang jatuh ke arah yang salah.']) +
        p('Bentuk pertanyaan menentukan isi baris. “Berapa jumlahnya” tidak membutuhkan nama pasien. “Cabang mana” tidak membutuhkan seluruh isi objek. Setiap keterangan tambahan harus dibaca seseorang, dan orang itu kamu.') },
      { id: 'kenapa', title: 'Kenapa pertanyaan harus lebih dulu', body:
        p('Pertanyaan yang ditulis sebelum hasilnya muncul menahanmu dari kebiasaan mencocok-cocokkan. Kalau kamu sudah menulis “seharusnya sama”, angka 42 dan 39 tidak bisa kamu maafkan. Kalau kamu melihat keduanya tanpa harapan apa pun, mudah sekali berkata “ya, mungkin memang ada yang batal”.',
          'Pertanyaan juga memberi tahu kapan kamu selesai. Log yang dipasang “untuk jaga-jaga” tidak pernah punya akhir. Log yang dipasang untuk membandingkan dua jumlah selesai begitu kedua jumlah itu terbaca, lalu boleh dicabut.') },
      { id: 'lain', title: 'Kamera di minimarket', body:
        p('Pemilik minimarket yang kehilangan stok bisa memasang kamera di setiap lorong, lalu menonton ratusan jam rekaman. Ia bisa juga menghitung satu rak cokelat setiap pergantian giliran. Dalam beberapa hari ia tahu pada giliran mana jumlahnya turun tanpa penjualan. Setelah itu rekaman yang perlu ditonton tinggal beberapa jam.',
          'Kameranya tetap berguna. Ia menjadi berguna ' + b('setelah') + ' ada pertanyaan yang memberi tahu jam berapa harus ditonton.') },
      { id: 'batas', title: 'Tempat prinsip ini melonggar', body:
        p('Saat mencari satu bug di depan mata, mulailah dari pertanyaan. Untuk sistem yang berjalan tanpa kamu awasi, kamu tidak tahu pertanyaan apa yang akan muncul bulan depan. Di sana kamu mencatat kejadian penting sejak awal, misalnya siapa meminta apa, kapan, dan hasilnya, dengan bentuk yang bisa disaring.',
          'Pencatatan semacam itu tetap menjawab pertanyaan, hanya saja pertanyaan yang umum: apa yang terjadi pada janji nomor sekian? Ujilah dengan mengambil satu nomor acak dan mencoba menceritakan perjalanannya dari log. Kalau kamu tidak bisa, menambah jumlah baris belum tentu menolong. Mungkin yang kurang adalah nomor janji di setiap barisnya.',
          'Batas lainnya ada pada bug yang peka waktu. Menulis log membuat program sedikit lebih lambat, dan pada masalah tabrakan antarproses itu bisa cukup untuk menyembunyikan bugnya. Kalau bug hilang tepat setelah log dipasang, jangan rayakan dulu. Anggap itu petunjuk bahwa urutan atau waktu ikut berperan.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w23-16-makin-banyak-log-makin-cepat',
    title: 'Mitos: Makin Banyak Log, Makin Cepat Bugnya Ketemu',
    excerpt: 'Log tambahan terasa gratis dan aman. Padahal setiap baris menagih perhatian, ruang simpan, dan kadang data pribadi pelanggan yang ikut tercatat di sana.',
    tags: ['Logging', 'Privasi'],
    lead: 'Menghapus satu baris log terasa berisiko. Menambah satu baris terasa tanpa akibat. Keduanya perlu ditinjau ulang.',
    sections: [
      { id: 'rasa', title: 'Kenapa keyakinan ini bertahan', body:
        p('Hampir semua orang pernah menyesal karena kurang mencatat. Bug muncul sekali di tempat pelanggan, lognya kosong, dan kamu hanya bisa menunggu kejadian berikutnya. Pengalaman itu membekas, lalu berubah menjadi aturan: catat semuanya, supaya tidak menyesal lagi.',
          'Kasus sebaliknya jarang diingat sebagai kegagalan log. Kalau baris pentingnya ada tetapi tenggelam, kamu menyebutnya “susah dicari”, dan menyalahkan matamu sendiri.') +
        p('Ada pula alasan sosial. Tidak ada yang pernah ditegur karena menambah log, sedangkan orang yang menghapusnya bisa disalahkan ketika bug berikutnya muncul. Maka baris log cenderung hanya bertambah, seperti barang di gudang yang tidak pernah diberi tanggal buang.') },
      { id: 'nota', title: 'Yang sebenarnya kamu bayar', body:
        p('Ambil contoh koperasi simpan pinjam yang mencatat setiap langkah pengajuan pinjaman, termasuk seluruh isi formulirnya.') +
        receipt('Nota untuk “catat semuanya”', 'Harga dalam kata-kata. Besarnya bergantung pada ukuran sistemmu.', 'jauh dari gratis',
          ['Waktu menyaring saat bug datang', 'dibayar setiap kejadian'],
          ['Ruang simpan', 'tumbuh setiap hari'],
          ['Kerja tambahan di jalur ramai', 'terasa saat padat'],
          ['NIK dan penghasilan di log', 'risiko bagi anggota'],
          ['Peringatan yang diabaikan', 'baris penting ikut tenggelam']) +
        p('Baris keempat paling serius. Basis data biasanya dijaga ketat, sementara log sering bisa dibuka lebih banyak orang, dikirim ke layanan lain, dan disimpan lebih lama. Data pribadi yang bocor lewat log tetaplah data pribadi yang bocor.') },
      { id: 'tutup', title: 'Banyak baris menutupi baris yang penting', body:
        p('Bayangkan kamu mencari kenapa satu pengajuan ditolak. Log berisi satu baris yang memuat alasannya, di antara dua ratus baris tentang formulir yang dibuka, disimpan sementara, dan diperiksa ulang. Kamu menemukan barisnya setelah setengah jam.',
          'Kalau dua ratus baris itu tidak pernah ada, kamu menemukannya dalam satu menit. Informasinya sama persis. Yang berubah hanya jumlah hal yang harus kamu abaikan, dan mengabaikan adalah kerja yang melelahkan.') +
        p('Hal serupa terjadi pada peringatan. Kalau sistem mengirim puluhan peringatan sehari dan hampir semuanya boleh diabaikan, tim akan belajar mengabaikan semuanya. Peringatan yang benar-benar penting datang dengan bentuk dan bunyi yang sama, lalu ikut dilewati.') },
      { id: 'saring', title: 'Pertanyaan sebelum menambah baris', body:
        p('Gantilah aturannya. Untuk setiap baris baru, tanyakan: ' + b('kalau baris ini muncul, keputusan apa yang bisa kuambil?')) +
        table(['Baris log', 'Keputusan yang mungkin', 'Pasang?'],
          ['“masuk fungsi cekKelayakan”', 'Tidak ada', 'Tidak'],
          ['“pengajuan=771 ditolak alasan=tunggakan”', 'Jelaskan ke anggota, atau periksa tunggakannya', 'Ya'],
          ['Seluruh isi formulir', 'Tidak jelas, dan berisi data pribadi', 'Jangan'],
          ['“layanan skor tidak menjawab, dicoba lagi”', 'Hubungi penyedia bila sering', 'Ya, sebagai peringatan']) +
        p('Aturan ini tidak membuat logmu sedikit. Ia membuat setiap baris punya alasan. Sistem besar tetap menulis banyak sekali, tetapi seseorang bisa menyebut gunanya.') +
        p('Coba uji dengan membayangkan baris itu muncul seribu kali. Kalau kamu ingin tahu jumlahnya, mungkin yang kamu butuhkan adalah penghitung. Kalau kamu ingin tahu isinya, simpan contoh secukupnya. Jarang ada alasan untuk membaca seribu baris satu per satu.') },
      { id: 'benar', title: 'Kapan lebih banyak memang lebih baik', body:
        p('Mitos ini lahir dari kebenaran yang sempit. Menambah catatan masuk akal ketika:') +
        ul('Bugnya jarang dan hanya muncul di tempat pelanggan. Kamu butuh jebakan yang menunggu di sana, dipasang di beberapa titik yang dipilih.',
          'Lognya terstruktur, sehingga satu nomor pengajuan bisa mengumpulkan semua barisnya.',
          'Tingkat kerinciannya bisa dinaikkan sementara untuk satu bagian, lalu dikembalikan.',
          'Aturan bidangnya memang mewajibkan jejak, misalnya siapa menyetujui pinjaman dan kapan.') +
        p('Dalam semua keadaan itu, ada orang yang merencanakan cara membacanya. Kata kuncinya “bisa ditanyai”, dan jumlah baris hanya akibatnya.') },
      { id: 'rapikan', title: 'Satu kali beres-beres', body:
        p('Coba pada proyekmu. Ambil satu menit log dari lingkungan yang berjalan, lalu baca sepuluh baris acak. Untuk setiap baris, sebutkan keputusan yang bisa diambil darinya.') +
        checks('Tindakan setelah membaca sepuluh baris',
          'Baris yang mencatat data pribadi: samarkan atau hapus lebih dulu.',
          'Baris tanpa keputusan: turunkan tingkatnya atau buang.',
          'Baris penting tanpa nomor pengenal: tambahkan nomornya.',
          'Baris sementara dari pencarian bug lama: cabut.') +
        p('Kamu mungkin merasa cemas saat menghapus baris pertama. Riwayat kode menyimpannya, jadi ia bisa kembali kapan saja. Yang tidak bisa kembali adalah setengah jam yang habis untuk mengabaikan dua ratus baris saat anggota koperasi sedang menunggu jawaban di telepon.',
          'Kalau timmu lebih dari satu orang, sepakati juga siapa yang boleh menyalakan log rinci dan kapan harus dimatikan. Log rinci yang dinyalakan “sebentar” punya kebiasaan menetap sampai tagihan penyimpanan datang.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w23-17-log-di-pintu-masuk-dan-keluar',
    title: 'Dua Log Saja: di Pintu Masuk dan di Pintu Keluar',
    excerpt: 'Untuk angka yang salah, catat jumlah baris dan total nilainya sebelum dan sesudah satu bagian. Contoh utuhnya memakai rekap nilai rapor sebuah kelas.',
    tags: ['Logging', 'Metode kerja'],
    lead: 'Satu bagian kode bisa kamu anggap sebagai ruangan. Hitung siapa yang masuk, hitung siapa yang keluar, dan kamu tahu apakah ada yang hilang di dalamnya.',
    sections: [
      { id: 'kasus', title: 'Kasus: rata-rata kelas yang terlalu rendah', body:
        p('Wali kelas menghitung rata-rata ujian 30 murid dengan kalkulator: 78. Aplikasi rapor menampilkan 75,4. Tidak ada galat, dan nilai setiap murid tampak benar di layar.',
          'Kecurigaanmu ada pada satu fungsi bernama ' + c('rekapKelas') + '. Ia mengambil nilai, membuang yang tidak sah, lalu menghitung rata-rata. Panjangnya dua ratus baris. Alih-alih membacanya dari atas, pasang dua log.') },
      { id: 'pasang', title: 'Langkah 1: ukur dua hal di dua tempat', body:
        p('Di pintu masuk dan pintu keluar, catat ' + b('jumlah baris') + ' dan ' + b('jumlah nilainya') + '. Jumlah baris menangkap data yang hilang atau berlipat. Jumlah nilai menangkap angka yang berubah.') +
        pre("const jumlah = (d) => d.reduce((n, x) => n + x.nilai, 0);\n\nconsole.log('[SELISIH] masuk', nilai.length, jumlah(nilai));\nconst sah = saringDanLengkapi(nilai);\nconsole.log('[SELISIH] keluar', sah.length, jumlah(sah));") +
        p('Awalan ' + c('[SELISIH]') + ' memudahkan penyaringan dan, sama pentingnya, penghapusan. Pilih kata yang tidak dipakai di tempat lain. Pastikan yang tercatat berupa angka ringkas saja. Nama murid tidak dibutuhkan untuk pertanyaan ini.') +
        p('Kenapa hanya dua ukuran? Karena keduanya bisa dibandingkan dalam sekali lihat. Mencetak seluruh isi daftar akan memberimu tiga puluh nama dan nilai di layar, lalu kamu kembali menghitung dengan mata. Biarkan program yang menghitung, dan sisakan untukmu pekerjaan membandingkan.') },
      { id: 'harap', title: 'Langkah 2: tulis angka yang diharapkan', body:
        p('Sebelum menjalankan, hitung dulu dari sumber yang kamu percaya, yaitu buku wali kelas. Tiga puluh murid dengan rata-rata 78 berarti jumlah nilainya 2.340.') +
        fig('Harapan ditulis lebih dulu', 'Kotak yang disorot adalah ruangan yang sedang diperiksa.',
          row(node('Pintu masuk', '30 baris, 2.340'), arr(), node('Saring dan lengkapi', 'Tidak ada yang boleh berubah', true), arr(), node('Pintu keluar', '30 baris, 2.340'))) +
        p('Di kelas ini tidak ada nilai yang perlu dibuang, jadi masuk dan keluar harus sama. Kalau bagian yang kamu periksa memang bertugas mengurangi baris, tulis berapa yang seharusnya tersisa.') +
        p('Angka harapan harus datang dari luar kode yang sedang diperiksa. Kalau kamu mengambilnya dari fungsi yang sama, kedua angka akan selalu cocok, termasuk ketika sama-sama keliru. Buku wali kelas, kalkulator, atau kueri terpisah semuanya layak dipakai.') },
      { id: 'baca', title: 'Langkah 3: jalankan dan baca polanya', body:
        pre('[SELISIH] masuk 30 2340\n[SELISIH] keluar 31 2340') +
        p('Jumlah nilainya tetap, tetapi barisnya bertambah satu. Ada baris bernilai nol yang muncul di dalam. Hitung ulang: 2.340 dibagi 31 adalah 75,48, dan aplikasinya memotong angka itu menjadi 75,4. Cocok dengan yang dilihat wali kelas.',
          'Sekarang kamu tahu cukup banyak tanpa membaca dua ratus baris. Penyaringannya menambahkan murid ke-31 dengan nilai kosong yang dianggap nol, mungkin murid yang sudah pindah tetapi masih terdaftar. Bacaanmu tinggal satu bagian: kode yang melengkapi daftar murid.') +
        table(['Pola', 'Arti'],
          ['Masuk sudah salah', 'Mundur satu bagian. Ruangan ini tidak bersalah'],
          ['Baris berkurang, total turun', 'Ada data yang terbuang'],
          ['Baris bertambah, total naik', 'Ada data yang berlipat, sering karena penggabungan tabel'],
          ['Baris sama, total berubah', 'Nilainya diubah di dalam: pembulatan, satuan, atau diskon'],
          ['Keduanya sesuai harapan', 'Maju ke bagian berikutnya']) },
      { id: 'geser', title: 'Langkah 4: geser pintunya', body:
        p('Kalau ruangannya masih terlalu besar, pindahkan log keluar ke tengah fungsi dan jalankan lagi. Dua log yang dipindah lebih mudah dibaca daripada sepuluh log yang menetap.',
          'Kalau pintu masuk ternyata sudah memuat 31 baris, jangan teruskan ke dalam. Pindahkan pasangan log ke bagian yang mengambil data. Di sini orang sering terpeleset: mereka tetap menggali di ruangan yang sudah terbukti hanya meneruskan kesalahan orang lain.') +
        p('Setiap kali pintu digeser, tulis angka harapan yang baru. Langkah kecil ini terasa berulang, tetapi ia menjagamu dari kebiasaan melihat hasil dulu lalu mencari alasan kenapa hasil itu wajar.') },
      { id: 'cabut', title: 'Langkah 5: cabut dan catat', body:
        checks('Sebelum pekerjaan ditutup',
          'Angka harapan ditulis sebelum log dijalankan.',
          'Angka masuk dan keluar kusimpan di catatan bug.',
          'Pencarian [SELISIH] di seluruh kode tidak menemukan apa pun lagi.',
          'Tidak ada data pribadi yang sempat tercatat di lingkungan bersama.',
          'Ada satu tes dengan murid pindahan yang nilainya kosong.') +
        p('Metode dua pintu paling cocok untuk hitungan, daftar, dan impor data. Untuk tampilan yang berantakan atau tombol yang tidak bereaksi, jumlah dan total tidak banyak bicara. Ia juga bisa tertipu oleh dua kesalahan yang saling menutup, misalnya satu baris hilang dan satu baris lain berlipat dengan nilai yang sama. Kalau angkanya cocok tetapi hasil akhirnya tetap salah, bandingkan beberapa baris secara langsung.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w23-18-tulisan-log-paling-aneh',
    title: '“sampai sini 2” dan Jejak Panik Lain di Kodemu',
    excerpt: 'Log yang ditulis saat panik menyimpan rekaman cara berpikirmu waktu itu. Cari beberapa di proyekmu, baca maknanya, lalu pilih satu hal untuk diubah.',
    tags: ['Refleksi', 'Logging'],
    lead: '“masuk sini”. “kenapa kosong”. “tolonglah”. Kalau kamu tersenyum karena mengenalinya, halaman ini untukmu.',
    sections: [
      { id: 'cari', title: 'Mulai dengan berburu', body:
        p('Buka proyekmu dan cari sisa-sisanya. Pencarian sederhana untuk ' + c('console.log') + ', ' + c('print(') + ', atau perintah cetak lain dalam bahasamu biasanya sudah cukup. Kumpulkan lima baris yang paling jelas ditulis dalam keadaan genting.',
          'Tidak perlu malu. Baris-baris itu dibuat oleh orang yang sedang berusaha keras, sering kali di jam yang tidak ramah. Kita akan membacanya seperti membaca surat lama.') },
      { id: 'arti', title: 'Apa yang sebenarnya kamu tanyakan?', body:
        p('Di balik setiap log panik ada pertanyaan yang belum sempat dirumuskan. Coba terjemahkan.') +
        vs('Terjemahan log panik', 'Yang tertulis', 'Yang ingin diketahui',
          ['“masuk sini”', 'Apakah bagian ini pernah dijalankan?'],
          ['“sampai sini 2”', 'Di langkah mana ia berhenti?'],
          ['“kenapa kosong”', 'Sejak titik mana nilainya hilang?'],
          ['“AAAA”', 'Bisakah aku menemukan baris ini di antara yang lain?'],
          ['“harusnya 5”', 'Berapa nilai sebenarnya?']) +
        p('Terjemahannya masuk akal semua. Nalurimu mengajukan pertanyaan yang benar, hanya bentuknya yang terlalu pendek untuk dibaca sejam kemudian. Yang mana paling sering muncul di kodemu? “Sampai sini” yang banyak menandakan kamu sering tidak tahu alur programnya. “Kenapa kosong” yang banyak menandakan data sering hilang di tengah jalan.') +
        p('Pilih satu baris dan tulis ulang sebagai pertanyaan lengkap, dengan nama data dan tempatnya. “Kenapa kosong” bisa menjadi “apakah alamat pengiriman masih terisi setelah halaman pembayaran dibuka?” Rasakan bedanya. Versi kedua hampir memberi tahu di mana log berikutnya harus dipasang.') },
      { id: 'lolos', title: 'Pernahkah ia sampai ke pengguna?', body:
        p('Pertanyaan ini agak mendebarkan. Ada tiga jawaban yang mungkin.') +
        ul(b('Tidak pernah.') + ' Kamu punya penjaga, entah kebiasaan, pemeriksaan rekan, atau aturan otomatis. Sebutkan yang mana, supaya kamu tahu apa yang harus dijaga.',
          b('Pernah, dan hanya lucu.') + ' Tulisan aneh di konsol peramban jarang merugikan orang. Tetap saja, jalan yang dilewatinya terbuka untuk hal lain.',
          b('Pernah, dan isinya data orang.') + ' Ini perlu ditangani. Cari di mana lognya tersimpan, siapa yang bisa membukanya, dan minta bantuan orang yang mengurus keamanan data.') +
        p('Kalau jawabanmu “tidak tahu”, buka aplikasimu yang sudah berjalan dan lihat konsolnya. Lima menit cukup untuk menggantinya dengan jawaban pasti.') },
      { id: 'keadaan', title: 'Kapan kamu menulis log seperti itu?', body:
        p('Coba tempatkan lima baris temuanmu pada peta di bawah. Riwayat kode bisa membantu mengingat hari dan jamnya.') +
        quad('Keadaan saat log ditulis', 'Kotak yang disorot biasanya paling padat, dan paling butuh kebiasaan baru.',
          ['Tenang', 'Terdesak'], ['Tahu yang dicari', 'Belum tahu'],
          [['Log yang rapi', 'Ada nomor, ada nilai, mudah dihapus.'], ['Log pendek tapi berguna', 'Singkat, masih bisa dipahami besok.'], ['Log penjelajah', 'Sedang mengenal kode yang asing.'], ['Log panik', '“sampai sini 2”, tersebar di banyak berkas.']], 3) +
        p('Kalau sebagian besar jatuh di kotak kanan bawah, masalahnya mungkin tidak terletak pada caramu menulis log. Kamu mulai memasang log sebelum tahu apa yang ditanyakan, karena waktu terasa sempit. Dua menit untuk menulis pertanyaannya hampir selalu kembali dalam bentuk jam yang tidak terbuang.') +
        p('Lihat juga jaraknya dengan jam pulang atau tenggat. Kalau sebagian besar lahir di sore terakhir sebelum rilis, bahan obrolan yang lebih berguna mungkin soal jadwal tim, dan kebiasaan menulis log hanya ikut menanggung akibatnya.') },
      { id: 'ganti', title: 'Satu templat untuk saat genting', body:
        p('Dalam keadaan panik kamu tidak akan mengingat nasihat panjang. Yang bisa menolong adalah bentuk yang sudah siap di jari. Simpan ini sebagai potongan kode di editormu:') +
        pre("console.log('[CARI]', 'langkah=', langkah, 'id=', id, 'nilai=', nilai);") +
        p('Templat itu mempertahankan kecepatan log panik dan menambah tiga hal yang biasanya hilang: di mana, milik siapa, dan berapa. Awalan [CARI] membuatnya mudah ditemukan lalu dibuang. Sesuaikan kata-katanya, asal selalu sama.') },
      { id: 'langkah', title: 'Sebelum menutup halaman ini', body:
        ol('Hapus lima baris temuanmu. Kalau ada yang ternyata berguna, tulis ulang supaya orang lain juga mengerti.',
          'Pasang potongan kode tadi di editor.',
          'Tambahkan satu penjaga: aturan pemeriksa kode yang menolak log sementara, atau satu pencarian [CARI] sebelum setiap kali mengirim perubahan.') +
        p('Kerjakan yang pertama hari ini, sisanya boleh menyusul. Lalu simpan satu log paling lucu di catatan pribadi. Suatu saat, ketika rekan yang lebih muda minta maaf karena meninggalkan “kenapa kosong” di kodenya, kamu bisa menunjukkan milikmu.',
          'Setelah tertawa bersama, tanyakan kepadanya apa yang sebenarnya ingin ia ketahui dari baris itu. Obrolan kecil tersebut mengajarkan merumuskan pertanyaan dengan jauh lebih lembut daripada teguran di halaman pemeriksaan kode.') },
    ],
  },
];
