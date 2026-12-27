import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, fig, node, arr, row, loop, stack, quad, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w21-31-satu-perbaikan-sampai-jadi',
    title: 'Memilih Satu Perbaikan dan Mengerjakannya Sampai Terbukti',
    excerpt: 'Rapat yang baik menghasilkan banyak usul, dan sebagian besar akan dilupakan. Pilih satu yang menahan kejadian serupa, lengkap dengan nama, tenggat, dan bukti.',
    tags: ['Insiden', 'Prioritas'],
    lead: 'Akhir rapat insiden adalah saat paling optimis dalam hidup sebuah tim. Semua orang paham masalahnya, semua orang punya ide. Tiga hari kemudian, daftar idenya sudah tertimbun pekerjaan lain.',
    sections: [
      { id: 'daftar', title: 'Sembilan usul untuk satu kejadian', body:
        p('Sebuah aplikasi sewa mobil menagih penyewa untuk durasi yang keliru. Batas sewa diisi angka 24, dimaksudkan sebagai jam, dan bagian lain dari sistem membacanya sebagai hari. Beberapa penyewa menerima tagihan yang membuat mereka terduduk.',
          'Rapatnya berjalan baik. Ceritanya lengkap, tidak ada yang disudutkan, dan papan penuh usul: alarm untuk tagihan besar, tes tambahan, daftar rilis baru, pelatihan, tinjauan dua orang, dan seterusnya. Kesembilannya masuk akal. Justru itu yang membuatnya berbahaya, karena tidak ada alasan jelas untuk membuang salah satunya.') },
      { id: 'nasib', title: 'Kenapa daftar panjang jarang jadi', body:
        p('Usul lahir dari rasa genting. Rasa genting memudar cepat, sedangkan pekerjaan rutin tidak pernah berhenti datang. Sembilan usul tanpa pemilik akan bersaing dengan fitur yang punya tenggat dan orang yang menagih. Kamu bisa menebak pemenangnya.',
          'Daftar panjang juga memberi rasa lega yang keliru. Menulis sembilan hal terasa seperti sudah melakukan sesuatu. Laporan menjadi tebal, atasan mengangguk, dan tidak ada satu baris pun di sistem yang berubah.') },
      { id: 'pilih', title: 'Cara memilih satu', body:
        p('Ajukan tiga pertanyaan pada setiap usul, dan biarkan jawabannya yang menyaring.') +
        ol(b('Apakah ini tetap menahan kalau orangnya berbeda dan harinya sibuk?') + ' Pelatihan gugur di sini. Bukan karena buruk, tetapi karena efeknya memudar.',
          b('Apakah ini bisa selesai dalam hitungan hari?') + ' Perombakan besar gugur sebagai pilihan pertama. Ia boleh direncanakan terpisah.',
          b('Apakah kita bisa membuktikannya?') + ' Kalau tidak ada cara melihat bahwa perbaikannya bekerja, kamu sedang memilih harapan.') +
        p('Untuk aplikasi sewa mobil, yang tersisa cukup jelas: nama pengaturan diganti menjadi ' + c('batas_sewa_jam') + ', dan server menolak menyala kalau pengaturan itu tidak ada atau isinya tidak masuk akal. Orang yang mengisi melihat satuannya. Orang yang lupa akan tahu dalam beberapa detik, sebelum satu penyewa pun tertagih.') },
      { id: 'lengkap', title: 'Empat hal yang membuatnya sungguh terjadi', body:
        fig('Perbaikan yang utuh', 'Kalau salah satu kotak kosong, yang kamu punya masih berupa usul.',
          row(node('Tindakan', 'ganti nama, tolak kalau kosong'), arr(), node('Nama', 'satu orang'), arr(), node('Tenggat', 'Rabu'), arr(), node('Bukti', 'hapus di server uji, lihat ia menolak', true))) +
        p('Kotak terakhir paling sering kosong. Tanpa bukti, “sudah dikerjakan” hanya berarti kodenya sudah ditulis. Buktinya harus berupa percobaan yang bisa gagal: hapus pengaturannya di server uji, nyalakan, dan lihat apakah ia benar-benar menolak. Kalau ternyata tetap menyala, kamu baru saja diselamatkan dari rasa aman yang palsu.',
          'Pastikan juga apa yang terjadi di server sungguhan ketika versi baru menolak menyala. Pada pemasangan yang rapi, versi lama tetap melayani sampai versi baru dinyatakan sehat. Kalau caramu mematikan yang lama lebih dulu, penolakan itu justru menjadi gangguan baru. Periksa sebelum memasangnya.') },
      { id: 'sisa', title: 'Delapan usul lainnya', body:
        p('Jangan dibuang, dan jangan dijanjikan. Tulis di bawah judul yang jujur: “Usul, belum direncanakan.” Judul itu melindungi semua orang. Pembaca laporan tidak mengira ada delapan pekerjaan yang sedang berjalan, dan tim tidak merasa berutang.',
          'Kalau kejadian lain muncul dan usul yang sama disebut lagi, kamu punya alasan kuat untuk menaikkannya. Usul yang muncul dua kali dari kejadian berbeda biasanya menutup celah yang lebih lebar daripada kelihatannya.') },
      { id: 'batas', title: 'Kapan satu terlalu sedikit', body:
        p('Angka satu adalah titik awal yang baik untuk tim kecil dan gangguan biasa. Kalau kejadiannya menyangkut keselamatan, uang dalam jumlah besar, atau data pribadi, mungkin ada dua atau tiga hal yang harus selesai sebelum sistemnya boleh dinyalakan lagi. Syaratnya tetap sama untuk masing-masing: nama, tenggat, bukti.',
          'Sebaliknya, untuk gangguan yang tidak dirasakan siapa pun, nol pun boleh. Tulis apa yang terjadi dan kenapa kalian memilih tidak melakukan apa-apa. Keputusan yang disengaja dan tercatat jauh lebih sehat daripada janji yang diam-diam hilang.') }
    ]
  },
  {
    no: 32, kind: 'Situasi', slug: 'w21-32-berapa-usul-yang-jadi',
    title: 'Papan Penuh Usul, dan Satu Pertanyaan yang Membuat Hening',
    excerpt: 'Semua orang puas dan mulai berdiri, padahal belum ada satu pun usul yang punya pemilik. Kenali jebakan di akhir rapat dan cara menutupnya dengan benar.',
    tags: ['Rapat', 'Prioritas'],
    lead: 'Rapat insiden bisa gagal pada menit terakhir, justru setelah semuanya berjalan bagus. Tandanya adalah suara kursi yang digeser dengan riang.',
    sections: [
      { id: 'akhir', title: 'Sebelas tulisan di papan', body:
        p('Aplikasi tiket bioskop sempat menjual film yang sudah turun layar. Pembahasannya memuaskan. Orang berani bercerita, celahnya ketemu, dan papan kini memuat sebelas usul dengan spidol tiga warna. Seseorang memotretnya untuk grup. “Mantap, nanti kita kerjakan.”',
          'Kamu ikut merasa puas. Lalu terlintas satu pertanyaan yang agak merusak suasana: dari rapat sebelumnya, berapa usul yang benar-benar dikerjakan?',
          'Kalau kamu mengucapkannya, ruangan mungkin akan diam beberapa detik. Diam itu jujur. Foto papan yang dulu masih ada di grup, kira-kira empat ratus pesan ke atas.') },
      { id: 'sebab', title: 'Kenapa semua orang merasa sudah selesai', body:
        p('Menemukan jawaban memberi rasa puas yang mirip dengan mengerjakannya. Setelah satu jam menghadapi hal yang tidak enak, papan penuh ide terlihat seperti garis akhir. Tidak ada yang malas. Mereka hanya salah mengira di mana garis akhirnya.',
          'Kata “kita” juga ikut berperan. “Nanti kita kerjakan” terdengar kompak, tetapi tidak ada orang bernama Kita di daftar tugas mana pun. Setiap peserta berjalan keluar dengan keyakinan bahwa orang lain akan memulainya.') +
        dots('Seberapa besar peluang sebuah usul dikerjakan', 'Gambaran dalam titik, dari pengalaman umum bekerja bersama, tanpa pengukuran.',
          ['Difoto dan dikirim ke grup', 1, 'Terkubur sebelum sore.'],
          ['“Nanti kita kerjakan”', 1, 'Tidak ada yang merasa ditunjuk.'],
          ['Masuk daftar tugas tanpa nama', 2, 'Ada, tetapi selalu bisa ditunda.'],
          ['Punya nama', 3, 'Ada yang bisa ditanya.'],
          ['Punya nama, tenggat, dan bukti', 5, 'Tahu kapan selesai.']) },
      { id: 'tanda', title: 'Tanda rapat akan menguap', body:
        ul('Usul ditulis sebagai kata benda: “alarm”, “tes”, “dokumentasi”. Tidak ada kata kerja, jadi tidak ada yang tahu apa yang harus dilakukan.',
          'Tidak ada yang bertanya kapan.',
          'Usulnya lebih banyak daripada jumlah orang di ruangan.',
          'Seseorang berkata “semuanya penting”.',
          'Orang yang akan mengerjakan tidak hadir dan belum tahu.') +
        p('Tanda keempat terdengar bertanggung jawab. Pada praktiknya ia berarti tidak ada yang bersedia memutuskan, sehingga keputusan diserahkan kepada kesibukan pekan depannya.') },
      { id: 'sepuluh', title: 'Sepuluh menit sebelum pintu dibuka', body:
        story('Dari sebelas menjadi satu', 'Kalau orang sudah berdiri, minta mereka tetap berdiri saja. Malah lebih cepat.',
          { at: 'Menit 0', title: 'Ajukan pertanyaannya', text: '“Dari rapat yang lalu, berapa yang jadi?” Tanyakan dengan nada ingin tahu.' },
          { at: 'Menit 1', title: 'Serahkan spidolnya', text: 'Kepada orang yang paling mungkin mengerjakan. “Lingkari satu saja.”', tag: 'keputusan berpindah', mood: 'up' },
          { at: 'Menit 4', title: 'Uji pilihannya', text: 'Kalau ini sudah ada bulan lalu, apakah film itu tetap terjual?' },
          { at: 'Menit 6', title: 'Lengkapi', text: 'Tulis nama, hari, dan cara membuktikan di sebelahnya.', mood: 'up' },
          { at: 'Menit 8', title: 'Beri judul sisanya', text: '“Usul, belum direncanakan.”' },
          { at: 'Menit 10', title: 'Baru dipotret', text: 'Fotonya sekarang berisi keputusan.', mood: 'up' }) +
        p('Menyerahkan spidol kepada calon pelaksana punya alasan. Orang yang memilih sendiri akan memilih sesuatu yang ia yakini bisa selesai, dan ia tidak perlu diyakinkan lagi sesudahnya.') },
      { id: 'pantul', title: 'Kalau pertanyaanmu ditanggapi dingin', body:
        p('Mungkin ada yang tersinggung dan merasa kamu sedang membuka catatan dosa. Redakan dengan memasukkan dirimu sendiri: “Aku juga punya dua yang belum kukerjakan dari rapat itu. Makanya aku ingin yang kali ini lebih sedikit.”',
          'Mungkin juga pemimpin berkeras bahwa kesebelasnya harus dikerjakan. Jangan berdebat soal jumlah. Tanyakan urutannya. “Baik. Yang mana yang mulai besok pagi, dan oleh siapa?” Pertanyaan tentang besok pagi hampir selalu menyusutkan sebelas menjadi satu, dan kali ini ia sendiri yang memilihnya.') },
      { id: 'susul', title: 'Dua pesan setelah rapat', body:
        p('Pesan pertama dikirim hari itu juga, cukup satu baris: apa yang dikerjakan, oleh siapa, sampai kapan, dan bagaimana kalian akan tahu. Pesan kedua dikirim pada hari tenggat, berisi hasilnya.',
          'Pesan kedua yang mengubah kebiasaan tim. Orang yang ikut rapat melihat bahwa satu jam mereka berujung pada sesuatu yang nyata. Pada rapat berikutnya mereka akan bercerita lebih lengkap, sebab mereka sudah tahu ceritanya akan dipakai. Dan kalau suatu hari kamu bertanya lagi berapa yang jadi, ada orang yang bisa menjawab tanpa menggulir empat ratus pesan.') }
    ]
  },
  {
    no: 33, kind: 'Konsep', slug: 'w21-33-satu-selesai-sebelas-dicatat',
    title: 'Satu yang Selesai Lebih Berharga daripada Sebelas yang Dicatat',
    excerpt: 'Perbaikan baru berguna ketika sudah terpasang. Pahami kenapa membatasi jumlah pekerjaan membuat sistem lebih cepat aman, dan kapan prinsip ini tidak berlaku.',
    tags: ['Prioritas', 'Kebiasaan Kerja'],
    lead: 'Usul perbaikan punya sifat yang aneh. Nilainya nol selama belum terpasang, lalu melompat penuh pada hari ia bekerja. Sebelas usul yang berjalan setengah tetap bernilai nol.',
    sections: [
      { id: 'inti', title: 'Tidak ada nilai di tengah jalan', body:
        p('Ada pekerjaan yang memberi hasil sedikit demi sedikit. Membersihkan setengah rumah menghasilkan rumah yang setengah bersih. Perbaikan setelah gangguan tidak begitu. Pagar yang baru setengah jadi tidak menahan apa pun. Alarm yang kodenya sudah ditulis tetapi belum disambungkan tidak akan membangunkan siapa pun.',
          'Dari sifat itu lahir prinsipnya: ' + b('selesaikan satu sebelum memulai yang lain, karena hanya yang selesai yang melindungi.') + ' Kalau kamu mengerjakan sebelas sekaligus dan semuanya rampung dalam tiga bulan, selama tiga bulan itu tidak ada perlindungan tambahan. Kalau kamu mengerjakan satu per satu, yang pertama sudah menjaga sejak pekan pertama.') },
      { id: 'lega', title: 'Kenapa mencatat terasa cukup', body:
        p('Daftar panjang meredakan kecemasan. Setelah gangguan, orang ingin merasa bahwa keadaan sudah terkendali, dan setiap usul yang ditulis menurunkan rasa bersalah sedikit. Masalahnya, sistem tidak ikut membaca daftar itu.',
          'Ada juga tekanan dari luar. Laporan dengan satu tindakan terlihat tipis dibanding laporan dengan sebelas. Padahal pembaca yang teliti akan mengajukan pertanyaan yang sama tajamnya untuk keduanya: mana yang sudah berjalan?') +
        vs('Tiga bulan setelah dua rapat yang berbeda', 'Mencatat sebelas', 'Menyelesaikan satu',
          ['Laporan tebal', 'Laporan setengah halaman'],
          ['Tiga dimulai, tidak ada yang selesai', 'Selesai di pekan pertama, terbukti'],
          ['Tidak ada yang ingat urutannya', 'Usul kedua sudah menyusul'],
          ['Kejadian serupa: masih mungkin', 'Kejadian serupa: tertahan']) },
      { id: 'atap', title: 'Contoh dari rumah yang bocor', body:
        p('Hujan besar masuk ke rumahmu lewat empat tempat. Kamu punya satu hari libur dan satu ember semen. Kalau semennya kamu bagi tipis ke empat lubang, hujan berikutnya mungkin menembus semuanya lagi. Kalau kamu menutup yang tepat di atas tempat tidur dengan benar, malam itu kamu bisa tidur, dan tiga lubang lainnya cukup ditadah.',
          'Pilihan itu terasa tidak lengkap, dan memang tidak lengkap. Tetapi kamu tahu persis apa yang aman dan apa yang belum. Pengetahuan itu hilang ketika semua lubang berada dalam keadaan “sudah disentuh”.') },
      { id: 'pilih', title: 'Yang mana dulu', body:
        p('Prinsip ini tidak ada gunanya kalau yang kamu pilih adalah usul termudah. Banyak tim mendahulukan “perbarui dokumentasi” karena selesai dalam sejam, lalu merasa sudah memenuhi kewajiban.') +
        quad('Menimbang usul', 'Mulai dari kanan atas. Kiri atas dipecah menjadi bagian yang bisa selesai.', ['Selesainya lama', 'Selesainya cepat'], ['Menahan kejadian', 'Sekadar terasa baik'],
          [['Pecah dulu', 'ambil potongan pertama'], ['Kerjakan sekarang', 'inilah yang satu itu'], ['Lepaskan', 'jangan disimpan'], ['Jebakan', 'gampang, tetapi tidak menahan']], 1) +
        p('Pertanyaan penyaringnya sederhana: seandainya perbaikan ini sudah ada sebelum kejadian, apakah kejadiannya berhenti atau setidaknya mengecil? Dokumentasi yang rapi sering dijawab “mungkin”. Server yang menolak pengaturan kosong dijawab “ya”.') },
      { id: 'jujur', title: 'Jujur tentang yang tidak dikerjakan', body:
        p('Memilih satu berarti menolak sepuluh, setidaknya untuk sekarang. Katakan itu dengan terang. Menulis “akan ditindaklanjuti” pada sepuluh baris terdengar sopan, tetapi pembacanya akan mengira ada sepuluh hal yang sedang bergerak. Ketika ternyata tidak, yang rusak adalah kepercayaan pada semua laporanmu berikutnya.',
          'Kata “usul” sudah cukup. Kata itu berkata bahwa seseorang memikirkannya, bahwa idenya masih terbuka, dan bahwa tidak ada orang yang sedang menunggu.') },
      { id: 'patah', title: 'Kapan prinsip ini tidak berlaku', body:
        p('Kalau dua celah sama-sama bisa merugikan orang malam ini juga, tutup keduanya. Batas satu dibuat untuk melindungi tenaga tim, dan tenaga itu memang harus dikerahkan ketika bahayanya nyata.',
          'Tim yang besar juga bisa menjalankan beberapa perbaikan bersamaan, selama setiap orang hanya memegang satu dan tidak saling menunggu. Yang dibatasi adalah jumlah pekerjaan per orang yang sedang terbuka.',
          'Ada pula perbaikan yang nilainya memang bertahap, seperti melatih anggota baru atau merapikan kode lama. Jangan paksakan bentuk “selesai” di sana. Beri jadwal tetap dan pisahkan dari hasil rapat insiden. Untuk sisanya, ukuran yang paling jujur tetap sama: tunjuk satu hal yang sekarang menolak, menahan, atau memberi tahu, dan sebelumnya tidak.') }
    ]
  },
  {
    no: 34, kind: 'Mitos', slug: 'w21-34-tambahkan-ke-daftar-periksa',
    title: 'Mitos: Tinggal Tambahkan ke Daftar Periksa',
    excerpt: 'Daftar periksa menolong, tetapi tetap menunggu orang yang ingat membacanya di hari sibuk. Kenali kapan sistem sebaiknya menolak sendiri, dan kapan daftar cukup.',
    tags: ['Otomatisasi', 'Desain Sistem'],
    lead: 'Setiap gangguan melahirkan satu baris baru di daftar periksa. Setelah dua tahun daftarnya tiga halaman, dan orang yang paling rajin pun mencentangnya sambil memikirkan makan siang.',
    sections: [
      { id: 'menarik', title: 'Kenapa solusi ini selalu muncul', body:
        p('Menambah satu baris itu cepat, murah, dan tidak bisa ditolak. Tidak ada kode yang perlu diuji. Tidak ada anggaran. Orang yang mengusulkannya terlihat bertanggung jawab, dan rapat bisa ditutup dengan tindakan yang langsung selesai sore itu.',
          'Daftar periksa juga punya nama baik yang pantas. Pilot memakainya sebelum terbang, dan banyak ruang operasi memakainya sebelum pembedahan. Jadi wajar kalau kita berpikir bahwa satu baris lagi pasti menolong.') },
      { id: 'harga', title: 'Apa yang terjadi pada baris ke-34', body:
        p('Sebuah sistem absensi sekolah gagal mengirim pemberitahuan kepada orang tua karena alamat pengirim surel belum diisi di server baru. Tim menambah baris: “Pastikan alamat pengirim sudah diisi.” Letaknya di urutan ketiga puluh empat.',
          'Baris itu bekerja baik pada pemasangan pertama, karena semua orang masih ingat ceritanya. Pada pemasangan kelima, orangnya berbeda. Hari Jumat, pukul empat, dan tiga puluh tiga baris sebelumnya selalu beres. Ia mencentang semuanya sekaligus. Ia tidak malas. Daftar itu telah mengajarinya bahwa mencentang tidak pernah berakibat apa-apa.',
          'Yang lebih merugikan, baris baru membuat baris lama melemah. Perhatian yang sama harus dibagi ke lebih banyak kotak, dan yang benar-benar berbahaya tenggelam di antara yang sekadar kebiasaan.') },
      { id: 'tolak', title: 'Biarkan sistem yang menolak', body:
        p('Kalau sebuah syarat bisa diperiksa oleh mesin, serahkan kepada mesin. Aplikasi absensi bisa memeriksa alamat pengirim ketika mulai menyala, dan berhenti dengan pesan yang jelas kalau kosong.') +
        fig('Siapa yang mengingat?', 'Kotak yang disorot tidak bergantung pada hari, jam, atau suasana hati.',
          row(node('Versi baru menyala'), arr(), node('Periksa pengaturan', 'alamat pengirim ada?', true), arr('ada'), node('Mulai melayani')),
          loop('Kosong: berhenti dan sebutkan apa yang kurang, versi lama tetap berjalan')) +
        p('Bandingkan dengan manusia. Pemeriksaan ini tidak bosan pada pemasangan kelima puluh, tidak terburu-buru pulang, dan tidak perlu diingatkan ceritanya. Ia juga mengajari orang baru pada saat yang tepat, yaitu ketika pengaturannya memang kurang.') },
      { id: 'tingkat', title: 'Tangga pilihan', body:
        stack('Dari yang paling kuat', 'Naiki setinggi yang sepadan dengan risikonya.',
          { name: 'Syaratnya dihapus', does: 'Alamat pengirim diambil otomatis dari satu tempat.', without: 'masih ada yang harus diisi' },
          { name: 'Sistem menolak', does: 'Tidak menyala kalau kosong.', without: 'gagal diam-diam di depan orang tua' },
          { name: 'Sistem memberi tahu', does: 'Peringatan muncul setelah dipasang.', without: 'tahu dari keluhan' },
          { name: 'Daftar periksa', does: 'Orang diminta mengingat pada saat tertentu.', without: 'bergantung ingatan murni' }) +
        p('Daftar periksa berada di dasar tangga, dan tetap lebih baik daripada tidak ada. Perlakukan ia sebagai tempat singgah: pasang hari ini, lalu ganti dengan penolakan otomatis begitu sempat.') },
      { id: 'benar', title: 'Kapan daftar memang jawabannya', body:
        p('Ada hal yang tidak bisa dinilai mesin. Apakah kalimat pengumuman ini terdengar kasar? Apakah kepala sekolah sudah tahu jadwalnya? Apakah ada ujian pada jam yang sama? Untuk pertanyaan seperti itu, daftar pendek yang dibacakan berdua sangat berguna.',
          'Contoh dari dunia penerbangan juga layak dilihat lebih dekat. Daftarnya pendek, dipakai pada momen yang jelas, dan umumnya dibaca serta dijawab bersuara. Di samping itu, pesawatnya penuh dengan alarm dan pengaman otomatis. Daftar bekerja sebagai satu lapisan di antara banyak lapisan. Kalau kamu hanya menyalin daftarnya tanpa lapisan lain, kamu menyalin bagian yang paling mudah.') },
      { id: 'pangkas', title: 'Coba pangkas daftarmu', body:
        p('Ambil daftar periksa timmu dan tandai setiap baris dengan salah satu huruf ini.') +
        ul(b('M') + ' kalau mesin bisa memeriksanya. Pindahkan satu ke dalam sistem, mulai dari yang akibatnya paling mahal.',
          b('O') + ' kalau butuh penilaian orang. Pertahankan, dan tulis sebagai pertanyaan.',
          b('X') + ' kalau tidak ada yang ingat kenapa baris itu ada. Tanyakan dulu ke orang yang paling lama, lalu hapus.') +
        p('Targetnya adalah daftar yang cukup pendek untuk dibaca dengan sungguh-sungguh. Setiap baris yang berhasil kamu pindahkan ke sistem mengembalikan sedikit perhatian kepada baris yang tersisa.') }
    ]
  },
  {
    no: 35, kind: 'Praktik', slug: 'w21-35-satuan-di-nama-pengaturan',
    title: 'Menulis Satuan di Nama Pengaturan, Lengkap dengan Penjaganya',
    excerpt: 'Angka 15 bisa berarti detik, menit, atau hari. Ikuti lima langkah untuk memberi satuan pada pengaturan dan membuat aplikasi berhenti saat ada yang kurang.',
    tags: ['Konfigurasi', 'Pemrograman'],
    lead: 'Buka berkas pengaturan proyekmu dan cari angka pertama yang kamu temui. Kalau kamu harus membuka kode lain untuk tahu artinya, orang berikutnya juga harus, dan ia mungkin memilih menebak.',
    sections: [
      { id: 'temukan', title: 'Langkah 1: daftar semua angka telanjang', body:
        p('Kita pakai pengaturan sebuah aplikasi pinjam alat laboratorium. Isinya seperti ini:') +
        pre('MASA_PINJAM=3\nBATAS_WAKTU=30\nUKURAN_MAKS=5\nDENDA=2000') +
        p('Tiga apa? Hari atau pekan? Tiga puluh detik atau menit? Lima megabita, atau lima berkas? Denda dua ribu per hari, atau per jam? Penulisnya tahu betul, pada hari ia menulisnya. Cari pengaturan yang menyangkut waktu, ukuran, uang, dan persentase. Empat jenis itu paling sering tertukar, dan akibatnya langsung dirasakan orang.') },
      { id: 'nama', title: 'Langkah 2: taruh satuannya di nama', body:
        table(['Nama lama', 'Nama baru', 'Yang sekarang jelas'],
          [c('MASA_PINJAM'), c('MASA_PINJAM_HARI'), 'Tiga hari'],
          [c('BATAS_WAKTU'), c('BATAS_WAKTU_DETIK'), 'Setengah menit'],
          [c('UKURAN_MAKS'), c('UKURAN_MAKS_MB'), 'Ukuran satu berkas'],
          [c('DENDA'), c('DENDA_RUPIAH_PER_HARI'), 'Mata uang dan masanya']) +
        p('Kenapa di nama, padahal bisa ditulis di komentar? Komentar tinggal di berkasnya. Nama ikut pergi ke mana-mana: ke kode, ke pesan kesalahan, ke layar pengaturan server, ke percakapan. Orang yang mengetik nilainya akan melihat satuannya tepat pada detik ia memutuskan angkanya.',
          'Kalau kamu mengubah satuan, ubah juga namanya. Jangan pernah mempertahankan nama lama dengan arti baru. Dengan nama baru, pengaturan yang belum diperbarui akan terlihat sebagai pengaturan yang hilang, dan itu jauh lebih mudah ditangkap daripada angka yang salah arti.') },
      { id: 'jaga', title: 'Langkah 3: periksa saat aplikasi mulai', body:
        p('Nama yang jelas menolong manusia. Sekarang tambahkan penjaga untuk hari ketika manusianya lupa. Contoh dalam TypeScript:') +
        pre('function angkaWajib(nama: string, min: number, maks: number): number {\n  const isi = process.env[nama]?.trim();\n  if (!isi) throw new Error(`Pengaturan ${nama} belum diisi.`);\n  const nilai = Number(isi);\n  if (!Number.isInteger(nilai) || nilai < min || nilai > maks) {\n    throw new Error(`${nama} harus bilangan bulat ${min} sampai ${maks}, sekarang "${isi}".`);\n  }\n  return nilai;\n}\n\nexport const masaPinjamHari = angkaWajib("MASA_PINJAM_HARI", 1, 30);\nexport const batasWaktuDetik = angkaWajib("BATAS_WAKTU_DETIK", 1, 120);') +
        p('Ada dua keputusan di sana. Pertama, tidak ada nilai bawaan diam-diam. Nilai bawaan nyaman, tetapi ia menyembunyikan pengaturan yang lupa diisi. Kedua, ada rentang yang masuk akal. Orang yang mengisi 1800 karena mengira satuannya detik untuk setengah jam akan langsung ditolak, karena batas atasnya 120.',
          'Pastikan pemeriksaan ini dijalankan di awal, sebelum aplikasi menerima permintaan pertama. Pesan kesalahannya juga jangan menampilkan isi pengaturan rahasia. Untuk kata sandi dan kunci, cukup sebut namanya.') },
      { id: 'buktikan', title: 'Langkah 4: buktikan dengan merusaknya', body:
        ol('Di server uji, hapus ' + c('MASA_PINJAM_HARI') + ', lalu nyalakan ulang aplikasinya.',
          'Pastikan ia berhenti, dan pesannya menyebut nama pengaturan yang hilang.',
          'Isi dengan nilai aneh seperti 0 atau “tiga”. Harus ditolak juga.',
          'Kembalikan nilainya, dan pastikan aplikasi menyala normal.',
          'Periksa cara pemasanganmu: ketika versi baru gagal menyala, apakah versi lama tetap melayani?') +
        p('Nomor lima jangan dilewati. Penolakan di awal hanya aman kalau ada versi lama yang masih berdiri di belakangnya.') },
      { id: 'pindah', title: 'Langkah 5: pindah tanpa mengejutkan', body:
        p('Mengganti nama pengaturan di sistem yang sedang berjalan perlu urutan. Tambahkan dulu nama baru di semua server, biarkan nama lama tetap ada. Pasang versi yang membaca nama baru. Setelah beberapa hari dan kamu yakin tidak perlu kembali ke versi lama, barulah nama lama dihapus.') +
        checks('Pengaturan ini aman kalau...',
          'Satuannya terbaca dari namanya.',
          'Aplikasi berhenti dengan pesan jelas kalau ia kosong.',
          'Ada batas bawah dan batas atas yang wajar.',
          'Berkas contoh pengaturan sudah memuat nama baru.',
          'Penolakannya sudah dicoba di server uji.',
          'Nama lama punya tanggal penghapusan.') },
      { id: 'cukup', title: 'Sampai di mana perlu dilakukan', body:
        p('Kamu tidak harus membenahi semua angka hari ini. Mulai dari yang kalau salah arti akan merugikan orang: masa berlaku, denda, batas pembayaran. Angka seperti jumlah baris per halaman bisa menunggu.',
          'Beberapa bahasa dan pustaka punya tipe khusus untuk durasi, dan itu bagus dipakai di dalam kode. Tetapi berkas pengaturan pada akhirnya hanya berisi teks yang diketik manusia. Di sana, nama yang jujur tetap menjadi penjelasan pertama yang dilihat orang.') }
    ]
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w21-36-perbaikan-yang-sungguh-jadi',
    title: 'Perbaikan Mana yang Sungguh Dikerjakan Sampai Selesai?',
    excerpt: 'Telusuri kembali hasil rapat gangguan yang pernah kamu ikuti. Bandingkan satu yang jadi dengan yang hilang, lalu temukan resep yang cocok untuk timmu.',
    tags: ['Refleksi', 'Kebiasaan Kerja'],
    lead: 'Di antara puluhan usul yang pernah kamu dengar, ada satu atau dua yang benar-benar menjadi kenyataan. Kisah keberhasilan kecil itu jarang diceritakan, padahal isinya petunjuk.',
    sections: [
      { id: 'cari', title: 'Temukan satu yang masih bekerja', body:
        p('Lihat di sekelilingmu. Mungkin ada pesan konfirmasi yang dulu tidak ada. Mungkin kasir sekarang mengulang nominal sebelum menekan tombol. Mungkin kunci cadangan akhirnya digantung di dekat pintu. Seseorang pernah mengusulkannya setelah ada yang salah, dan hari ini orang memakainya tanpa memikirkan asal-usulnya.',
          'Pilih satu. Kalau pekerjaanmu tidak punya contoh, ambil dari rumah atau komunitasmu. Lalu pilih satu usul lain, dari masa yang kira-kira sama, yang hilang tanpa jejak. Kamu akan membandingkan keduanya.') },
      { id: 'banding', title: 'Sandingkan keduanya', body:
        table(['Pertanyaan', 'Yang jadi', 'Yang hilang'],
          ['Siapa yang mengerjakan?', '[satu nama]', '[“tim”]'],
          ['Berapa lama dari usul sampai terpasang?', '[beberapa hari]', '[tidak pernah]'],
          ['Seberapa besar?', '[bisa dikerjakan sore itu]', '[butuh rapat lanjutan]'],
          ['Siapa yang merasakan manfaatnya?', '[pengerjanya sendiri]', '[orang di bagian lain]'],
          ['Bagaimana tahu sudah berhasil?', '[langsung kelihatan]', '[tidak pernah dibahas]']) +
        p('Isian dalam kurung itu hanya contoh. Ganti dengan milikmu, lalu cari baris yang perbedaannya paling mencolok. Baris itu menunjukkan bahan yang paling dibutuhkan di lingkunganmu, dan mungkin berbeda dengan tim lain.') },
      { id: 'baca', title: 'Apa kata barismu', body:
        ul(b('Perbedaannya pada nama.') + ' Timmu punya kemauan, tetapi tanggung jawabnya sering mengambang. Biasakan menutup rapat dengan pertanyaan “siapa yang memegang ini?”, dan tunggu sampai ada satu orang yang menjawab.',
          b('Perbedaannya pada ukuran.') + ' Usul kalian cenderung terlalu besar. Tanyakan versi mana yang bisa selesai sebelum hari Jumat.',
          b('Perbedaannya pada siapa yang merasakan.') + ' Perbaikan yang menolong bagian lain butuh jembatan. Pertemukan pengerja dengan orang yang akan terbantu, supaya ada yang menunggu hasilnya.',
          b('Perbedaannya pada bukti.') + ' Mungkin sebenarnya ada perbaikan yang sudah dikerjakan, tetapi tidak ada yang tahu apakah ia bekerja. Tulis cara mengetahuinya sebelum mulai.') },
      { id: 'dalam', title: 'Tiga pertanyaan yang lebih dalam', body:
        ol(b('Siapa yang menjaga supaya usul itu tidak hilang?') + ' Sering ada satu orang yang diam-diam menanyakan kabarnya setiap beberapa hari. Mungkin ia tidak pernah disebut di laporan. Kalau kamu ingat orangnya, beri tahu bahwa kamu melihatnya.',
          b('Apa yang rela ditunda demi mengerjakannya?') + ' Perbaikan yang jadi hampir selalu menggeser sesuatu. Kalau tidak ada yang digeser, usulnya sedang berharap pada waktu luang, dan waktu luang jarang datang.',
          b('Apakah masih bekerja sekarang?') + ' Alarm bisa dibisukan, tulisan di dinding bisa memudar. Coba uji sekali. Kamu mungkin menemukan bahwa penjaganya sudah lama pergi.') +
        p('Untuk pertanyaan ketiga, lakukan betulan kalau memungkinkan. Kosongkan satu isian, lihat apakah konfirmasinya muncul. Pemeriksaan semacam ini memakan waktu beberapa menit dan sering membawa kejutan.') },
      { id: 'resep', title: 'Tulis resep timmu', body:
        p('Dari perbandingan tadi, susun satu kalimat yang menjelaskan kapan perbaikan biasanya jadi di tempatmu:') +
        quote('“Di sini, perbaikan jadi kalau [ukurannya], dipegang oleh [siapa], dan [bagaimana kita tahu].”') +
        p('Misalnya: “Di sini, perbaikan jadi kalau bisa selesai dalam dua hari, dipegang oleh orang yang mengusulkannya, dan ditunjukkan di pertemuan Senin.” Kalimat itu lahir dari pengalaman kalian sendiri, sehingga lebih mudah dipercaya daripada aturan yang disalin dari tempat lain.') +
        story('Memakai resepnya sekali', 'Satu putaran cukup untuk tahu apakah resepnya cocok.',
          { at: 'Hari ini', title: 'Pilih satu usul lama', text: 'Yang masih relevan dan belum dikerjakan.' },
          { at: 'Besok', title: 'Kecilkan sampai pas', text: 'Sesuaikan dengan ukuran di resepmu.' },
          { at: 'Tenggat', title: 'Tunjukkan', text: 'Peragakan bahwa ia bekerja, di depan orang.', mood: 'up' },
          { at: 'Sebulan', title: 'Uji ulang', text: 'Masih menjaga, atau sudah lepas?' }) },
      { id: 'ceritakan', title: 'Ceritakan yang berhasil', body:
        p('Tim lebih sering membicarakan perbaikan yang gagal. Akibatnya orang menyimpulkan bahwa usul memang selalu menguap, lalu berhenti mengusulkan. Satu cerita keberhasilan yang konkret bisa melawan kesimpulan itu.',
          'Jadi kalau kamu menemukan contoh yang bagus, sebutkan di kesempatan berikutnya. Cukup dua kalimat: dulu apa yang salah, dan benda apa yang sekarang mencegahnya. Kalau tidak menemukan satu pun, kamu juga sudah tahu sesuatu yang penting. Perbaikan berikutnya sebaiknya dipilih sekecil mungkin, asal benar-benar jadi, supaya kelak ada yang bisa kamu ceritakan.') }
    ]
  }
];
