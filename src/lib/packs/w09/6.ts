import { p, ul, ol, b, h3, table, fig, node, ask, arr, row, story, vs, checks, chat, quad, range, dots, pre, quote, cycle } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w09-31-rilis-yang-baik-terasa-membosankan',
    title: 'Rilis yang Baik Terasa Membosankan',
    excerpt: 'Tombol ditekan, grafik datar, dan orang mulai membicarakan makan siang. Bagaimana ketenangan itu dibangun, dan seberapa banyak aturan yang pantas dipakai.',
    tags: ['Rilis', 'Kerja tim'],
    lead: 'Tidak ada tepuk tangan untuk hari ketika semuanya berjalan seperti rencana. Padahal hari yang datar itu hasil dari banyak keputusan yang diambil sebelum ada orang yang menonton.',
    sections: [
      { id: 'gini-doang', title: '“Gini doang?”', body:
        p('Selasa pukul sepuluh, sistem pemesanan tiket museum mendapat versi baru. Seseorang membaca daftar, seseorang menjawab. Tombol ditekan. Dua orang menatap jumlah tiket terjual sambil mengunyah gorengan. Sepuluh menit. Setengah jam. Angkanya naik turun seperti Selasa lainnya.',
          'Ada rasa kosong yang aneh. Kamu sudah bersiap untuk sesuatu, dan sesuatu itu tidak datang. Mungkin kamu bahkan mulai curiga ada yang luput.',
          'Perasaan itu wajar bila selama ini kamu mengenal rilis dari sisi dramanya. Pahlawan malam hari, pesan bertubi-tubi, perbaikan di menit terakhir. Cerita seperti itu enak didengar. Pengunjung museum yang gagal membeli tiket punya pendapat lain.') },
      { id: 'pindah', title: 'Ke mana perginya ketegangan', body:
        p('Pertanyaan sulitnya tetap ada. Bedanya, sudah dijawab saat jawabannya masih bisa mengubah sesuatu. Mari bandingkan dua jadwal untuk pekerjaan yang sama.') +
        story('Rilis tiket museum, hari demi hari', 'Bagian yang mendebarkan terjadi lebih awal, di server uji, dengan waktu yang cukup.',
          { at: 'Kamis', title: 'Coba mundur', text: 'Gagal di percobaan pertama. Catatannya ternyata kurang satu perintah.', mood: 'down' },
          { at: 'Jumat', title: 'Coba lagi', text: 'Berhasil dalam delapan menit. Langkahnya ditulis ulang.', mood: 'up' },
          { at: 'Senin', title: 'Kunci perubahan', text: 'Dua usulan kecil dipindahkan ke versi berikutnya.' },
          { at: 'Selasa', title: 'Rilis', text: 'Tidak ada yang layak diceritakan.', tag: 'Membosankan', mood: 'up' }) +
        p('Lihat hari Kamis. Kegagalan mundur itu persis jenis kejadian yang membuat malam rilis menjadi kacau. Karena terjadi di server uji, akibatnya cuma seseorang menghela napas lalu membetulkan catatan.') },
      { id: 'aturan', title: 'Satu aturan untuk diingat', body:
        p('Dari semua kebiasaan rilis, kalau hanya boleh menyimpan satu, simpan yang ini:') +
        quote('Kalau tidak tahu cara mundurnya, kita belum siap maju.') +
        p('Aturan ini kuat karena menarik banyak hal ikut serta. Untuk tahu cara mundur, kamu harus tahu apa yang berubah. Kamu harus memeriksa apakah data lama masih terbaca. Kamu harus tahu siapa yang menjalankan langkahnya dan pada tanda apa ia mulai bergerak. Satu pertanyaan membuka hampir seluruh daftar.',
          'Ada perubahan yang memang tidak bisa dimundurkan, seperti email yang telanjur terkirim. Untuk itu, “cara mundur” berarti cara membatasi: kirim dulu ke sedikit orang, periksa, baru teruskan.') },
      { id: 'takaran', title: 'Takar sesuai isinya', body:
        p('Ketenangan tidak datang dari menumpuk prosedur. Membetulkan salah ketik jam buka museum tidak memerlukan dua orang dan dua jam. Kalau dipaksakan, orang akan mulai menyembunyikan perubahan kecil di dalam perubahan besar, dan itu jauh lebih buruk.') +
        table(['Jenis rilis', 'Yang dipegang'],
          ['Teks dan tampilan kecil', 'Satu pembaca, langsung kirim'],
          ['Fitur biasa', 'Daftar periksa lengkap, siang hari'],
          ['Perubahan data atau pembayaran', 'Daftar lengkap, uji mundur dengan data yang mirip aslinya'],
          ['Perbaikan darurat', 'Orang kedua membaca, dan cara mundurnya jelas']) +
        p('Baris darurat perlu diperhatikan. Saat pembayaran tiket gagal pada malam libur, menunggu pagi hanya menambah kerugian. Kamu boleh melewati sebagian besar daftar. Dua hal yang dipertahankan adalah yang paling murah dan paling sering menyelamatkan.') },
      { id: 'sepi', title: 'Risiko dari terlalu nyaman', body:
        p('Rilis yang selalu lancar punya godaan sendiri. Setelah beberapa kali aman, orang mulai bertanya untuk apa daftar itu. Satu baris dilewati, lalu dua. Ketenangan yang dihasilkan persiapan dipakai sebagai alasan untuk berhenti bersiap.',
          'Karena itu, sesekali uji lagi bagian yang tidak pernah terpakai. Coba langkah mundur di server uji, minta orang yang belum pernah melakukannya, dan catat waktunya. Kalau dulu delapan menit lalu sekarang empat puluh, ada yang berubah tanpa disadari.',
          'Kalau kamu ingin mulai dari satu tempat, tanyakan ke timmu cara mengembalikan versi sebelumnya. Kalau jawabannya nama seseorang, tulis langkahnya sebelum orang itu cuti. Setelah itu, nikmati hari rilis yang tidak punya cerita.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w09-32-menatap-grafik-yang-datar',
    title: 'Dua Puluh Menit Menatap Grafik yang Datar',
    excerpt: 'Tombol rilis sudah ditekan dan tidak ada yang terjadi. Itu bisa berarti semuanya sehat, atau alat ukurnya mati. Cara membedakannya sebelum gorengan habis.',
    tags: ['Monitoring', 'Rilis'],
    lead: 'Tanganmu masih dekat dengan tombol mundur, matamu berpindah dari grafik ke jam dan kembali lagi. Garisnya datar. Sekarang pertanyaannya: datar karena sehat, atau datar karena tidak ada yang mengukur?',
    sections: [
      { id: 'momen', title: 'Menit-menit yang canggung', body:
        p('Aplikasi laundry antar jemput baru saja mendapat halaman pemesanan baru. Tidak ada pesan kesalahan. Tidak ada telepon. Di layar, garis pesanan bergerak pelan seperti pagi-pagi lain.',
          'Setelah lima menit, seseorang mulai membuka pekerjaan lain. Setelah sepuluh menit, seseorang berkata “aman ya?” dengan nada setengah bertanya. Semua ingin mendengar “aman”, dan justru karena itu kata tersebut perlu ditahan sebentar.') },
      { id: 'dua-datar', title: 'Dua macam datar', body:
        p('Ada grafik yang tenang karena sistemnya sehat. Ada juga grafik yang tenang karena halaman barunya lupa mengirim catatan. Dari jauh keduanya tampak sama, dan yang kedua lebih menakutkan.') +
        vs('Bedakan tenang dan buta', 'Datar yang sehat', 'Datar yang mencurigakan',
          ['Pesanan masuk seperti jam yang sama kemarin', 'Pesanan nol, tidak ada kesalahan'],
          ['Angka berubah-ubah kecil', 'Garis lurus sempurna'],
          ['Pesanan percobaanmu muncul', 'Pesanan percobaanmu tidak tampak'],
          ['Waktu data terakhir baru saja', 'Data terakhir setengah jam lalu']) +
        p('Garis yang lurus sempurna jarang terjadi pada layanan yang dipakai orang. Manusia tidak memesan laundry dengan irama yang rapi.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama setelah tombol', body:
        ol(`${b('Pastikan versinya benar-benar baru.')} Buka aplikasi dari perangkat yang bersih dan lihat nomor versinya. Kadang yang kamu amati ternyata masih versi lama.`,
          `${b('Buat satu pesanan sungguhan.')} Ikuti sampai selesai, lalu cari pesanan itu di grafik dan di daftar kurir. Sekarang kamu tahu alat ukurnya hidup.`,
          `${b('Bandingkan dengan waktu yang setara.')} Selasa pukul sepuluh dibandingkan dengan Selasa pukul sepuluh. Membandingkan dengan Minggu malam hanya akan membuatmu panik atau lega tanpa alasan.`,
          `${b('Lihat ujung alurnya.')} Kunjungan yang ramai belum berarti apa-apa kalau pembayaran berhenti. Angka yang paling dekat dengan uang atau pekerjaan kurir paling layak dipercaya.`) },
      { id: 'batas', title: 'Tentukan kapan bergerak', body:
        p('Tanpa batas yang ditulis lebih dulu, setiap penurunan kecil mengundang perdebatan. Siapkan rentang wajar sebelum tombol ditekan. Misalnya seperti ini:') +
        range('Pesanan selesai per 15 menit', 'Angka contoh. Rentang wajar diambil dari jam yang sama pada hari-hari sebelumnya.', 'pesanan', 40,
          { name: 'Wajar', from: 18, to: 30 },
          { name: 'Amati, cari sebab', from: 10, to: 17 },
          { name: 'Mundur', from: 0, to: 9, note: 'jika dua kali berturut' }) +
        p('Syarat “dua kali berturut” mencegahmu bereaksi terhadap satu jeda yang kebetulan. Untuk layanan kecil dengan beberapa pesanan sehari, rentang seperti ini tidak banyak gunanya. Pesanan percobaan dan telepon ke satu pelanggan akan lebih jujur daripada grafik.') },
      { id: 'dua-orang', title: 'Kenapa berdua', body:
        p('Kalau hanya satu orang yang menonton, ia harus melihat angka, membalas pesan, dan memutuskan sekaligus. Bagi tugasnya. Satu orang memegang angka dan menyebutkannya setiap beberapa menit. Yang lain memegang langkah mundur dan menjawab pertanyaan dari luar.',
          'Bila angka jelek, orang pertama cukup menyebut fakta: “Pembayaran delapan, dua kali.” Orang kedua menjalankan apa yang sudah disepakati. Tidak ada yang perlu menebak perasaan yang lain.') },
      { id: 'selesai', title: 'Kapan boleh bilang aman', body:
        p('Tetapkan jam selesai, misalnya dua jam, lalu tutup dengan satu pesan yang menyebut bukti: “Versi baru hidup sejak pukul sepuluh. Pesanan dan pembayaran dalam rentang biasa. Pemantauan selesai pukul dua belas.”',
          'Ingat bahwa beberapa masalah butuh waktu lebih lama untuk muncul. Tagihan bulanan, laporan malam, atau pelanggan yang hanya memesan hari Sabtu tidak akan terlihat dalam dua jam. Tulis satu pengingat untuk memeriksa bagian itu saat waktunya tiba.',
          'Sesudahnya, habiskan gorengannya dan kembali bekerja. Grafik yang datar, setelah kamu yakin alat ukurnya hidup, adalah pemandangan yang boleh dinikmati.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w09-33-pindahkan-tegangnya-ke-hari-lain',
    title: 'Pindahkan Tegangnya ke Hari Lain',
    excerpt: 'Ketegangan pada hari rilis sering berasal dari pertanyaan yang terlambat diajukan. Cara melacak pertanyaannya dan memajukannya ke hari yang lebih murah.',
    tags: ['Rilis', 'Perencanaan'],
    lead: 'Juru masak hajatan tidak mencicipi resep baru saat tamu sudah duduk. Ia sudah gagal dengan resep itu beberapa hari sebelumnya, di dapur yang sepi, ketika kegagalan cuma berarti sepanci kuah.',
    sections: [
      { id: 'pertanyaan', title: 'Tegang adalah pertanyaan yang terlambat', body:
        p('Coba ingat rasa berdebar pada hari rilis, lalu cari kalimat di belakangnya. Biasanya berupa pertanyaan yang belum terjawab. “Kalau pendaftar membludak, kuat tidak?” “Kalau berkasnya gagal terunggah, orang tua harus menghubungi siapa?”',
          'Pertanyaan itu sudah bisa diajukan dua minggu sebelumnya. Isinya sama. Yang berbeda adalah harganya. Dua minggu sebelumnya, jawaban “tidak kuat” berarti ada pekerjaan tambahan. Pada pagi pendaftaran sekolah dibuka, jawaban yang sama berarti ribuan orang tua menatap layar kosong.') +
        range('Ruang gerak untuk jawaban yang buruk', 'Contoh kasar. Semakin dekat harinya, semakin sedikit pilihan yang tersisa.', 'pilihan', 5,
          { name: 'Dua minggu sebelum', from: 0, to: 5, note: 'ubah rancangan, tambah server, buka bergelombang' },
          { name: 'Sehari sebelum', from: 0, to: 2, note: 'tunda, atau kecilkan isinya' },
          { name: 'Saat berjalan', from: 0, to: 1, note: 'mundur, kalau bisa' }) },
      { id: 'kenapa', title: 'Kenapa pertanyaannya selalu datang belakangan', body:
        p('Pada awal pekerjaan, perhatian tertuju ke pertanyaan “bagaimana membuatnya”. Kegagalan terasa abstrak karena belum ada apa-apa yang bisa gagal. Baru ketika barangnya hampir jadi, orang mulai bisa membayangkannya rusak.',
          'Ada alasan sosial juga. Bertanya “kalau gagal bagaimana?” di pertemuan pertama terdengar pesimis, seperti merusak suasana. Jadi pertanyaannya disimpan, dan keluar dengan sendirinya saat semua orang sudah gugup.',
          'Kamu bisa mengakali keduanya dengan membuat pertanyaan itu rutin. Kalau selalu ada di agenda, tidak ada orang tertentu yang terdengar pesimis.') },
      { id: 'peta', title: 'Pertanyaan apa, dimajukan ke mana', body:
        table(['Pertanyaan', 'Biasanya muncul', 'Lebih murah dijawab'],
          ['Bagaimana kalau gagal?', 'Malam sebelumnya', 'Saat rancangan dibahas'],
          ['Siapa yang menjaga?', 'Pagi hari H', 'Saat tanggal dipilih'],
          ['Angka apa yang dilihat?', 'Setelah tombol ditekan', 'Saat fitur mulai dibuat'],
          ['Siapa yang perlu tahu?', 'Setelah ada yang marah', 'Saat pengumuman ditulis'],
          ['Kuat kalau ramai?', 'Saat sudah ramai', 'Begitu alur pertama bisa dijalankan']) +
        p('Baris ketiga sering terlewat. Kalau baru memikirkan angka setelah rilis, kamu mungkin menemukan bahwa angka itu tidak pernah dicatat. Menambah pencatatan berarti rilis lagi, pada hari yang sudah menegangkan.') },
      { id: 'lain', title: 'Bentuk yang sama di tempat lain', body:
        p('Pemain teater mengenal gladi bersih. Lampu, kostum, dan pergantian adegan dijalankan seperti pertunjukan sebenarnya. Kalau pintu properti macet, macetnya di depan kursi kosong.',
          'Perhatikan bahwa gladi tidak menghapus rasa gugup. Pemain tetap berdebar di balik tirai. Yang hilang adalah kejutan yang bisa dicegah, sehingga sisa tenaga dipakai untuk hal yang memang hanya bisa terjadi di malam itu. Rilis juga begitu: sedikit gugup itu manusiawi, dan membuatmu tetap memperhatikan.') +
        cycle('Memajukan satu pertanyaan', 'Setiap putaran membuat hari rilis berikutnya sedikit lebih ringan.', 'Rilis',
          ['Catat', 'pertanyaan yang baru muncul di hari H.'],
          ['Tentukan', 'kapan paling awal ia bisa dijawab.'],
          ['Pasang', 'di agenda hari itu, untuk semua rilis.'],
          ['Periksa', 'apakah masih muncul terlambat.']) },
      { id: 'batas', title: 'Tidak semuanya bisa dimajukan', body:
        p('Beberapa hal hanya bisa diketahui dari pengguna sungguhan. Kamu bisa meniru keramaian, tetapi tidak bisa menebak bahwa orang tua akan mengunggah foto rapor dalam posisi terbalik. Untuk ketidaktahuan seperti ini, memajukan pertanyaan berarti memajukan pengguna. Buka lebih dulu untuk satu sekolah, atau untuk pendaftar jalur tertentu, lalu perbaiki.',
          'Ada juga batas pada jumlahnya. Tim yang mencoba menjawab semua kemungkinan sebelum rilis tidak akan pernah merilis. Pilih pertanyaan yang jawabannya akan mengubah keputusanmu. Kalau jawaban apa pun tidak mengubah apa-apa, biarkan saja ia menunggu.',
          'Setelah rilis berikutnya selesai, luangkan lima menit untuk bertanya: apa yang tadi baru kita pikirkan hari ini? Tulis satu saja, dan beri ia tanggal yang lebih awal.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w09-34-satu-pintu-untuk-semua-rilis',
    title: 'Mitos: Semua Rilis Harus Lewat Pintu yang Sama',
    excerpt: 'Prosedur seragam terdengar adil dan rapi. Akibatnya, salah ketik mengantre bersama perubahan saldo. Cara membagi jalur menurut dua pertanyaan sederhana.',
    tags: ['Rilis', 'Manajemen risiko'],
    lead: 'Satu huruf hilang di halaman bantuan aplikasi bank. Untuk memperbaikinya kamu harus mengisi formulir, menunggu dua persetujuan, dan hadir di rapat hari Kamis. Hurufnya masih hilang sampai sekarang.',
    sections: [
      { id: 'rapi', title: 'Rapi di atas kertas', body:
        p('Keyakinan ini lahir dari niat baik. Aturan yang sama untuk semua orang terasa adil, mudah diajarkan, dan mudah diperiksa. Tidak ada yang perlu berdebat tentang mana yang kecil dan mana yang besar.',
          'Ia juga sering lahir dari luka. Pernah ada perubahan yang disebut kecil lalu merusak banyak hal, sehingga tim memutuskan tidak lagi percaya pada kata “kecil”. Keputusan itu bisa dimengerti. Ukuran memang penipu yang ulung. Hanya saja, menolak ukuran sebagai patokan tidak berarti semua perubahan sama berbahayanya.') },
      { id: 'jalan-tikus', title: 'Yang tumbuh di balik pintu berat', body:
        p('Manusia yang dihadang pintu berat untuk urusan ringan akan mencari jalan samping. Awalnya masuk akal: teks bantuan diubah langsung lewat panel admin, tanpa lapor. Semua orang tahu dan memaklumi.',
          'Kebiasaan itu lalu membesar. Kalau teks bisa lewat samping, kenapa angka biaya transfer tidak? Kan sama-sama di panel. Pada hari ketika seseorang salah mengetik satu nol, tidak ada pembaca kedua, tidak ada catatan, dan tidak ada yang tahu nilai sebelumnya.') +
        dots('Yang terjadi ketika semua dibuat seberat mungkin', 'Gambaran untuk membandingkan, tanpa pengukuran.',
          ['Perubahan kecil ditumpuk jadi satu', 4, 'Supaya cukup sekali mengantre.'],
          ['Persetujuan tanpa membaca', 4, 'Terlalu banyak yang harus disetujui.'],
          ['Jalan samping', 3, 'Bermula dari hal yang memang remeh.'],
          ['Perhatian untuk yang berbahaya', 1, 'Habis untuk salah ketik.']) +
        p('Baris pertama jarang disadari. Sepuluh perubahan kecil dalam satu rilis jauh lebih sulit dilacak saat ada yang salah daripada sepuluh rilis kecil.') },
      { id: 'dua-tanya', title: 'Ganti dengan dua pertanyaan', body:
        p('Tanyakan dua hal pada setiap perubahan. Seberapa mudah dikembalikan? Dan apa yang rusak kalau salah? Jawabannya menempatkan perubahan pada salah satu dari empat ruang.') +
        quad('Peta jalur rilis', 'Kotak yang disorot menerima seluruh perhatianmu.', ['Mudah dikembalikan', 'Sulit dikembalikan'], ['Akibat berat', 'Akibat ringan'],
          [['Biaya transfer', 'Dua pembaca, pantau ketat'], ['Format data saldo', 'Daftar lengkap, uji mundur'],
            ['Teks bantuan', 'Satu pembaca, langsung'], ['Email promosi', 'Kirim ke sedikit orang dulu']], 1) +
        p('Email promosi menarik untuk dilihat. Salah ketik di sana tidak merugikan siapa-siapa, tetapi email yang terkirim tidak bisa ditarik. Kesulitan mengembalikan saja sudah cukup untuk menambah satu langkah.') },
      { id: 'jaga', title: 'Supaya jalur ringan tidak disalahgunakan', body:
        ul(`${b('Tulis contohnya.')} “Teks, warna, dan gambar yang tidak dipakai perhitungan” lebih jelas daripada “perubahan minor”.`,
          `${b('Tentukan berdasarkan tempat.')} Apa pun yang menyentuh saldo, biaya, atau hak akses masuk jalur berat, sekecil apa pun ketikannya.`,
          `${b('Kalau ragu, naik.')} Dua orang yang berbeda pendapat berarti perubahan itu mengambil jalur yang lebih berat.`,
          `${b('Tetap tercatat.')} Jalur ringan boleh cepat, tetapi harus meninggalkan jejak siapa mengubah apa, dan nilai sebelumnya.`) +
        p('Untuk sebagian perubahan, tempat file sudah cukup untuk memilih jalurnya secara otomatis. Dengan begitu keputusan tidak bergantung pada suasana hati orang yang ingin cepat pulang.') },
      { id: 'benar', title: 'Kapan satu pintu itu tepat', body:
        p('Tim yang sangat kecil dengan satu jalur otomatis yang cepat boleh memakai satu pintu untuk semuanya. Kalau pengujian dan pemasangan berjalan sendiri dalam beberapa menit, dan mundur cuma satu perintah, pintu itu sudah ringan. Membagi jalur hanya menambah hal untuk dihafal.',
          'Beberapa bidang juga diwajibkan mencatat setiap perubahan dengan cara yang sama. Ikuti kewajibannya, dan bedakan kedalaman pembacaannya.',
          'Untuk mengetahui apakah timmu sudah terlalu berat, cari perbaikan remeh yang sudah lama tidak dikerjakan karena “malas prosesnya”. Kalau ketemu lebih dari dua, pintu itu sedang menahan hal yang keliru.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w09-35-lima-baris-dibaca-keras-keras',
    title: 'Lima Baris yang Dibaca Keras-Keras Sebelum Rilis',
    excerpt: 'Cara menjalankan daftar periksa berdua, contoh percakapan dari aplikasi parkir, dan arti kata “kayaknya” yang membuat kalian harus berhenti dulu.',
    tags: ['Daftar periksa', 'Rilis'],
    lead: 'Daftar yang dibaca dalam hati mudah dijawab dalam hati, dan jawaban dalam hati hampir selalu “ya”. Suara membuat keraguan terdengar.',
    sections: [
      { id: 'daftar', title: 'Daftarnya', body:
        p('Salin lima baris ini, lalu ganti angka dan istilahnya sesuai keadaan timmu.') +
        checks('Sebelum menekan tombol',
          'Tidak ada perubahan baru sejak pukul tiga sore kemarin.',
          'Cara mundur sudah dicoba di server uji.',
          'Versi lama masih bisa membaca data baru.',
          'Dua orang siap selama dua jam ke depan.',
          'Kita tahu angka yang menandakan rilis ini sehat.') +
        p('Pukul tiga, dua orang, dan dua jam adalah titik mulai, bukan hukum. Layanan yang dipakai pada jam makan siang mungkin butuh pemantauan sampai pukul dua. Tim yang isinya dua orang mungkin meminta bantuan tim lain untuk menjadi pembaca.') },
      { id: 'cara', title: 'Cara membacanya', body:
        ol('Pilih pembaca dan penjawab. Pembaca sebaiknya orang yang tidak menulis perubahannya.',
          'Pembaca menyebut satu baris, lalu diam. Diamnya penting, sebab orang cenderung mengisi keheningan dengan penjelasan yang jujur.',
          'Penjawab menyebut bukti, bukan hanya “ya”. Kapan dicoba, oleh siapa, berapa lama.',
          'Pembaca mengulang bukti itu dengan singkat, lalu mencentang.',
          'Kalau ada satu baris tanpa bukti, berhenti di situ. Jangan melompat dan berjanji kembali nanti.') +
        p('Seluruhnya makan waktu beberapa menit saja kalau persiapannya beres. Kalau memakan setengah jam, kamu baru saja mengetahui bahwa persiapannya belum beres, dan itu informasi yang murah.') },
      { id: 'contoh', title: 'Contoh lengkap: aplikasi parkir', body:
        p('Versi baru aplikasi parkir mengubah cara menghitung tarif per jam. Rilisnya Rabu pukul sepuluh pagi, saat gedung tidak terlalu ramai.') +
        chat('Rabu, 09.50', 'Dua baris lancar. Baris ketiga membuat rilisnya mundur satu hari.',
          { who: 'Pembaca', text: 'Perubahan baru sejak pukul tiga kemarin?' },
          { who: 'Kamu', text: 'Tidak ada. Perubahan terakhir Selasa 13.20.', me: true },
          { who: 'Pembaca', text: 'Cara mundur?' },
          { who: 'Kamu', text: 'Dicoba kemarin sore di server uji, setelah perubahan terakhir, enam menit. Perintahnya di halaman rilis.', me: true },
          { who: 'Pembaca', text: 'Versi lama bisa membaca data baru?' },
          { who: 'Kamu', text: 'Kayaknya bisa. Kan cuma tambah kolom.', me: true },
          { who: 'Pembaca', text: 'Kayaknya. Berhenti dulu ya.' }) +
        p('Mereka memeriksanya di server uji: masukkan satu kendaraan dengan versi baru, kembalikan ke versi lama, lalu coba keluarkan kendaraan itu. Ternyata versi lama gagal menghitung tarif, karena versi baru menyimpan jam masuk dalam format berbeda. Menambah kolomnya memang aman. Perubahan formatnya yang tidak pernah disebut.',
          'Rilis ditahan sampai format lama ikut disimpan. Kodenya diperbaiki mulai pukul 10.10, lalu cara mundurnya dicoba ulang dengan versi yang baru. Sesuai baris pertama, rilisnya menunggu keesokan harinya. Kendaraan tetap bisa keluar sepanjang hari itu.') },
      { id: 'kata', title: 'Kamus kata yang berarti “berhenti”', body:
        table(['Yang terdengar', 'Yang mungkin dimaksud', 'Tanya balik'],
          ['Kayaknya', 'Belum dicoba', '“Apa yang membuatmu ragu?”'],
          ['Harusnya', 'Menurut rancangan, begitu', '“Sudah dilihat hasilnya?”'],
          ['Biasanya', 'Rilis sebelumnya berhasil', '“Kali ini apa yang berbeda?”'],
          ['Aman', 'Tidak ingin membahasnya', '“Bukti terakhirnya apa?”']) +
        p('Tanyakan dengan nada ringan. Tujuannya mencari bukti, dan orang yang merasa diadili akan menjawab “ya” lebih cepat pada rilis berikutnya.') },
      { id: 'jejak', title: 'Simpan jejak singkatnya', body:
        pre('Rilis    : tarif parkir per jam\nPembaca  : [nama]\nPenjawab : [nama]\n1 Beku   : ya, terakhir Selasa 13.20\n2 Mundur : ya, Selasa sore, 6 menit\n3 Data   : BELUM, format jam masuk berbeda\n4 Orang  : belum dibaca\n5 Angka  : belum dibaca\nKeputusan: ditahan, dibaca lagi Kamis 09.50') +
        p('Catatan ini berguna dua kali. Pertama, untuk orang yang bertanya kenapa rilisnya bergeser. Kedua, untuk kalian sendiri: kalau baris ketiga tersandung lagi pada rilis lain, sudah waktunya pemeriksaan itu dibuat otomatis.') },
      { id: 'takar', title: 'Kapan daftar ini dilewati', body:
        p('Untuk membetulkan teks petunjuk di layar parkir, lima baris ini berlebihan. Untuk keadaan darurat, misalnya palang tidak mau terbuka, pakai dua saja: ada orang lain yang membaca perubahannya, dan cara mundurnya jelas. Setelah palangnya terbuka, sisanya bisa dibaca dengan tenang.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w09-36-rilis-paling-lancar-yang-kamu-ingat',
    title: 'Bedah Rilis Paling Lancar yang Pernah Kamu Alami',
    excerpt: 'Kita rajin membahas rilis yang kacau dan melupakan yang lancar. Pertanyaan untuk menemukan apa yang waktu itu benar, dan apakah itu bisa diulang.',
    tags: ['Rilis', 'Refleksi'],
    lead: 'Kalau diminta bercerita tentang rilis yang berantakan, kamu mungkin punya tiga cerita siap pakai. Sekarang coba ceritakan yang paling membosankan. Butuh waktu lebih lama, bukan?',
    sections: [
      { id: 'kenapa', title: 'Kenapa yang lancar layak dibedah', body:
        p('Kegagalan mengundang pembahasan. Ada rapat, ada catatan, ada janji. Keberhasilan dibiarkan lewat, dan alasannya ikut hilang. Akibatnya kamu punya koleksi lengkap tentang hal yang harus dihindari, tetapi hampir tidak punya catatan tentang hal yang harus diulang.',
          'Ambil contoh aplikasi koperasi simpan pinjam. Tiga rilis terakhirnya kacau, satu berjalan mulus. Membahas yang tiga memberi tahu apa yang rusak. Membahas yang satu memberi tahu bahwa tim ini ternyata mampu, dengan orang dan alat yang sama.') },
      { id: 'tanya', title: 'Enam pertanyaan', body:
        p('Pilih satu rilis yang lancar sampai terasa aneh. Jawab dengan fakta, jangan dengan “ya karena siap aja”.') +
        h3('Apa isinya, dan seberapa banyak?') +
        p('Kalau isinya sedikit, ukuran mungkin penjelas utamanya. Itu kabar baik, sebab ukuran bisa kamu pilih. Kalau isinya besar dan tetap lancar, lanjutkan bertanya, karena ada sesuatu yang menahannya.') +
        h3('Apa yang terjadi tiga hari sebelumnya?') +
        p('Cari kejadian kecil yang waktu itu terasa mengganggu: rekan yang rewel soal data, uji coba yang gagal, usulan yang ditolak. Sering kali gangguan itulah yang menghapus masalah di hari rilis.') +
        h3('Siapa yang hadir, dan pada jam berapa?') +
        p('Pagi dengan tim lengkap berbeda dari malam dengan satu orang. Kalau rilis lancarmu selalu terjadi di waktu yang sama, kamu mungkin sudah punya jadwal ideal tanpa pernah menuliskannya.') +
        h3('Apakah ada yang hampir salah?') +
        p('Kalau ada dan tertangkap, tanyakan apa yang menangkapnya. Itu bagian yang paling berharga. Kalau kamu tidak tahu, tanyakan ke rekan yang lain. Kadang seseorang membetulkan sesuatu diam-diam.') +
        h3('Bagaimana kamu tahu itu lancar?') +
        p('Jawaban “tidak ada yang mengeluh” lebih lemah daripada “angka simpanan sesuai sampai sore”. Bisa saja rilis itu tidak semulus ingatanmu.') +
        h3('Kalau diulang besok, apa yang tidak ada lagi?') +
        p('Mungkin orangnya sudah pindah, atau waktu itu kebetulan sepi. Pertanyaan ini memisahkan kebiasaan dari keberuntungan.') },
      { id: 'baca', title: 'Siap atau beruntung?', body:
        fig('Uji sederhana', 'Tidak ada yang salah dengan beruntung, asal kamu tahu.',
          row(node('Rilis lancar', 'Pilih satu alasan'), arr(), ask('Bisa dilakukan lagi dengan sengaja?')),
          row(node('Ya', 'Tulis sebagai kebiasaan', true), node('Tidak', 'Catat sebagai keberuntungan'))) +
        p('Kalau semua alasanmu jatuh di kotak kanan, jangan berkecil hati. Kamu baru tahu bahwa rilis berikutnya tidak dilindungi apa pun, dan masih ada waktu untuk mengubahnya. Kalau semuanya jatuh di kiri, periksa sekali lagi. Kita semua senang mengira keberuntungan sebagai keahlian.',
          'Satu cara mengujinya: cari alasan yang sama di rilis yang kacau. Kalau rilis kacau itu juga dikerjakan pagi hari dengan tim lengkap, waktu dan orang belum cukup menjelaskan.') },
      { id: 'banding', title: 'Letakkan berdampingan', body:
        p('Tulis rilis paling lancar dan paling kacau dalam dua kolom. Contohnya untuk koperasi tadi:') +
        vs('Dua rilis, satu tim', 'Yang kacau', 'Yang lancar',
          ['Sembilan perubahan sekaligus', 'Dua perubahan'],
          ['Bunga dihitung ulang tanpa contoh', 'Bendahara membawa lima contoh nyata'],
          ['Cara mundur ditanyakan malamnya', 'Dicoba tiga hari sebelumnya'],
          ['Selesai saat semua lelah', 'Selesai sebelum makan siang']) +
        p('Perhatikan baris kedua. Kehadiran bendahara mungkin tidak pernah dicatat sebagai bagian dari rilis, padahal contoh nyata darinya yang menghapus salah hitung.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Pilih satu perbedaan yang paling murah untuk diulang, lalu jadwalkan pada rilis berikutnya. Satu saja, supaya kamu bisa merasakan pengaruhnya. Undang bendaharanya. Kecilkan isinya. Pindahkan jamnya.',
          'Setelah itu, sisakan lima menit setiap kali rilis berjalan mulus. Tulis satu kalimat: “Hari ini lancar karena...” Kalimat itu akan terasa sepele saat ditulis. Beberapa bulan kemudian, ia menjadi catatan tentang cara timmu bekerja saat sedang baik-baik saja, dan catatan semacam itu langka.') },
    ],
  },
];
