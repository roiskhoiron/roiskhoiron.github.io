import { p, ul, ol, b, c, pre, quote, table, checks, story, chat, iceberg, hub, vs, receipt, anatomy, fig, node, arr, row, loop } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w28-13-keanehan-yang-punya-alasan',
    title: 'Keanehan yang Ternyata Punya Alasan',
    excerpt: 'Tiga angka yang dibulatkan satu per satu tidak selalu cocok dengan totalnya. Di sanalah kode gaji yang tampak salah ternyata sedang menjaga sesuatu.',
    tags: ['Kode lama', 'Hitungan uang'],
    lead: 'Selembar kertas, satu slip gaji, dan penjumlahan yang bisa dikerjakan anak sekolah. Lima menit kemudian kamu mengerti kenapa ada orang yang menulis empat puluh baris untuk memindahkan satu rupiah.',
    sections: [
      { id: 'hitung', title: 'Hitung dengan tangan', body:
        p('Kamu punya dua versi hitungan gaji. Versi lama kusut dan membuat uang makan meleset satu rupiah. Versi barumu rapi, tetapi pada sebagian slip, rinciannya tidak cocok dengan angka di bawahnya. Membaca kodenya sekali lagi tidak menolong, jadi ambil satu slip yang bermasalah dan hitung sendiri.',
          'Supaya mudah dilihat, pakai contoh tiga komponen yang kebetulan bernilai sama. Pecahan sen seperti ini muncul ketika gaji dibagi jumlah hari kerja atau dikalikan persentase.') +
        table(['', 'Nilai asli', 'Setelah dibulatkan'],
          ['Komponen 1', 'Rp1.000.000,40', 'Rp1.000.000'],
          ['Komponen 2', 'Rp1.000.000,40', 'Rp1.000.000'],
          ['Komponen 3', 'Rp1.000.000,40', 'Rp1.000.000'],
          ['Dijumlahkan', 'Rp3.000.001,20', 'Rp3.000.000'],
          ['Total yang dibulatkan', 'Rp3.000.001', '']) +
        p('Rinciannya berjumlah Rp3.000.000. Totalnya Rp3.000.001. Setiap langkah pembulatan dikerjakan dengan benar, dan tetap ada satu rupiah yang hilang di antaranya. Coba periksa lagi kalau tidak percaya, memang begitu hasilnya.',
          'Menghitung tangan terasa kuno ketika ada komputer di depanmu. Kelebihannya, kamu dipaksa melewati setiap langkah dan melihat sen yang terbuang. Kalau hanya membandingkan hasil akhir dua program, kamu tahu ada beda, tetapi tidak tahu di langkah mana beda itu lahir.') },
      { id: 'sebab', title: 'Kenapa bisa terjadi', body:
        p('Setiap pembulatan membuang sedikit. Pada contoh tadi, tiap komponen kehilangan 40 sen. Dibuang tiga kali, jumlahnya Rp1,20. Sementara itu, total yang dihitung dari angka asli hanya dibulatkan sekali dan cuma kehilangan 20 sen.',
          'Arahnya bisa terbalik. Kalau setiap komponen berakhir dengan 60 sen, semuanya dibulatkan ke atas, dan rinciannya malah lebih besar daripada total. Itulah sebabnya selisih di slip kadang bertambah satu, kadang berkurang satu, dan pada banyak slip tidak ada sama sekali.',
          'Tidak ada cara membulatkan yang membuat gejala ini hilang sepenuhnya. Selama rincian dan total sama-sama ditampilkan tanpa sen, harus ada yang memutuskan ke mana sisa rupiahnya pergi.') },
      { id: 'jaga', title: 'Yang dijaga kode jelek itu', body:
        p('Sekarang baca lagi terjemahan ' + c('fixFinal2') + '. Ia menjumlahkan komponen yang sudah dibulatkan, membandingkannya dengan total, lalu menaruh selisihnya di uang makan. Kode itu sedang menampung rupiah yang tercecer supaya slipnya berjumlah pas.') +
        vs('Dua versi, dua akibat', 'Versi rapi buatanmu', 'Versi lama yang kusut',
          ['Uang makan persis Rp440.000', 'Uang makan bisa Rp440.001'], ['Rincian kadang tidak cocok', 'Rincian selalu cocok'], ['Enak dibaca programmer', 'Enak dipakai bagian keuangan']) +
        p('Bagi karyawan, versi kiri adalah slip yang membuat orang bertanya-tanya. Bagi keuangan akibatnya lebih berat. Uang yang ditransfer dan rincian yang dicatat harus sama, dan selisih sekecil apa pun menahan pekerjaan menutup buku.',
          'Jadi versi barumu tidak memperbaiki apa pun. Ia mengembalikan masalah lama yang sudah pernah diselesaikan orang.',
          'Kenyataan itu tidak enak didengar setelah seharian merapikan kode. Tetapi kamu mengetahuinya dari selembar kertas, pada hari biasa, sebelum ada satu karyawan pun menerima slipnya. Tempat terbaik untuk keliru memang di sini.') },
      { id: 'ganjal', title: 'Satu pertanyaan yang belum terjawab', body:
        p('Alasan selisih itu ditampung sudah jelas. Yang belum: kenapa di uang makan? Kalau harus memilih satu komponen, gaji pokok terasa lebih wajar. Nilainya paling besar, jadi satu rupiah tidak akan terasa.',
          'Kamu mungkin tergoda langsung memindahkannya. Berhenti sebentar dan ingat, kemarin kamu juga yakin bahwa menghapus fungsi ini adalah perbaikan. Pola pikirnya sama persis: menemukan sesuatu yang tampak kurang masuk akal, lalu menggantinya dengan yang terasa lebih masuk akal bagimu.',
          'Memahami separuh alasan justru rawan, karena rasanya sudah seperti memahami semuanya. Tulis pertanyaan itu di catatan, dan biarkan terbuka sampai ada bukti. Tempat berikutnya untuk mencari adalah riwayat perubahan.') },
      { id: 'pola', title: 'Pola yang bisa kamu bawa', body:
        p('Keanehan yang bertahan lama di sistem yang dipakai setiap hari sering merupakan jawaban. Yang hilang adalah pertanyaannya. Tugasmu mencari pertanyaan itu, dan cara tercepat biasanya begini:') +
        ol('Lepaskan perilaku aneh itu di salinan percobaan.',
          'Lihat apa yang berubah pada hasil akhirnya, dengan data yang nyata.',
          'Tanyakan siapa yang akan terganggu oleh perubahan itu.') +
        p('Langkah ketiga mengubah persoalan teknis menjadi persoalan orang. Kalau ada yang terganggu, kamu sudah menemukan alasan kodenya ada. Kalau tidak ada siapa pun, dugaanmu bahwa kode itu sisa masa lalu menjadi lebih kuat.',
          'Pola ini tidak membenarkan semua hal aneh. Kode yang menjaga sesuatu penting tetap boleh diberi nama baru, dipendekkan, atau dipindahkan. ' + b('Yang harus bertahan adalah penjagaannya.')) },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w28-14-satu-rupiah-menahan-tutup-buku',
    title: 'Satu Rupiah yang Menahan Tutup Buku sampai Malam',
    excerpt: 'Kamu bertanya soal selisih kecil dan orang keuangan menaruh pulpennya. Cara mengenali momen itu, lalu mendengarkan sebelum perubahanmu terkirim.',
    tags: ['Komunikasi', 'Hitungan uang'],
    lead: '“Kalau bedanya cuma satu rupiah, apa masalahnya?” Kamu bertanya dengan nada ringan. Orang di depanmu berhenti menulis, dan dari caranya menarik napas kamu tahu ini akan jadi cerita.',
    sections: [
      { id: 'pulpen', title: 'Saat pulpen diletakkan', body:
        p('Bayangkan sebuah koperasi yang mencatat simpanan, cicilan, dan pembagian hasil usaha. Kamu baru merapikan hitungannya. Sebelum mengirim, kamu mampir ke meja bendahara, sekadar memastikan.') +
        chat('Obrolan dua menit di meja bendahara', 'Jawaban atas pertanyaan “apa masalahnya” berupa kejadian yang pernah melelahkan orang.',
          { who: 'Kamu', text: 'Bu, kalau rincian dan setorannya beda satu rupiah, kenapa?', me: true },
          { who: 'Bendahara', text: 'Dulu pernah begitu. Tiap akhir bulan saya mencari selisihnya sampai malam.' },
          { who: 'Kamu', text: 'Cuma satu rupiah padahal?', me: true },
          { who: 'Bendahara', text: 'Justru itu. Yang satu rupiah paling susah dicari.' }) +
        p('Di laptopmu, versi rapi itu masih terbuka dan siap dikirim. Kamu baru saja mendengar bahwa isinya akan mengembalikan malam-malam tersebut.',
          'Kamu datang untuk memastikan, dan sebagian dirimu sebenarnya berharap jawabannya “ah, tidak apa-apa”. Harapan seperti itu wajar. Sadari saja, karena ia membuatmu ingin mendengar cerita ini sebagai pengecualian.') },
      { id: 'terjadi', title: 'Kenapa selisih kecil terasa besar', body:
        p('Dari sisi program, satu rupiah adalah kesalahan yang nilainya hampir nol. Dari sisi pembukuan, ukuran selisih tidak menentukan ukuran pekerjaannya. Catatan dan uang harus cocok. Kalau tidak cocok, seseorang harus menemukan sebabnya, dan mencari satu rupiah di antara ratusan baris sama lamanya dengan mencari satu juta.',
          'Ada kekhawatiran tambahan. Selisih satu rupiah bisa merupakan hasil dari dua kesalahan besar yang kebetulan hampir saling meniadakan: kelebihan catat Rp50.000 di satu tempat dan kurang catat Rp49.999 di tempat lain. Bendahara yang teliti tidak bisa membiarkannya dengan alasan nilainya kecil.',
          'Jadi pertanyaanmu tadi, walau sopan, terdengar seperti berkata bahwa bagian tersulit dari pekerjaannya tidak penting.') },
      { id: 'tanda', title: 'Tanda kamu sedang mendengar hal penting', body:
        ul('Orangnya berhenti bekerja untuk menjawab, padahal tadi menjawab sambil lalu.',
          'Kalimatnya dimulai dengan “dulu pernah”. Ada kejadian, jadi ada tanggal dan jejak yang bisa dicari.',
          'Ia menyebut jam, lembur, atau orang lain yang ikut repot.',
          'Ia bertanya balik dengan waspada: “Memangnya mau diubah?”') +
        p('Tanda terakhir mudah disalahartikan sebagai penolakan terhadap perubahan. Biasanya itu pengalaman. Ia pernah menerima perubahan yang katanya kecil, lalu menanggung akibatnya sendirian di akhir bulan.',
          'Jadi jawab pertanyaan itu dengan jelas. “Belum diubah, dan tidak akan saya kirim sebelum Ibu lihat hasilnya” membuat obrolan berikutnya jauh lebih terbuka.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        p('Kamu sudah berdiri di depan sumber terbaik yang ada. Jangan buru-buru kembali ke meja untuk membetulkan kode.') +
        story('Dari obrolan menjadi bahan kerja', 'Waktunya contoh. Sebagian besar menit dipakai untuk mendengar.',
          { at: 'Menit 0–3', title: 'Minta satu kejadian', text: '“Yang terakhir kali itu ceritanya bagaimana, Bu?” Lalu diam.' },
          { at: 'Menit 3–5', title: 'Lihat caranya mengecek', text: 'Minta ditunjukkan kolom mana yang dicocokkan dengan kolom mana.', tag: 'emas' },
          { at: 'Menit 5–7', title: 'Ulangi dengan katamu', text: '“Jadi jumlah rincian harus persis sama dengan uang yang masuk. Betul?”' },
          { at: 'Menit 7–9', title: 'Sebutkan keadaan sebenarnya', text: 'Katakan bahwa ada perubahan yang belum dikirim dan kamu akan menahannya.', mood: 'up' },
          { at: 'Menit 10', title: 'Janjikan satu hal', text: 'Contoh hasil hitungan baru untuk ia periksa sebelum dipakai.', mood: 'up' }) +
        p('Bagian menit ketiga sampai kelima paling berharga. Cara seseorang mencocokkan angka di layar atau kertas adalah aturan bisnis yang tidak pernah ditulis. Kolom yang ia bandingkan bisa langsung kamu jadikan pengujian.') },
      { id: 'terkirim', title: 'Kalau perubahanmu sudah terlanjur jalan', body:
        p('Tanyakan kapan pencocokan berikutnya dilakukan. Kalau masih beberapa hari lagi, ada waktu untuk memulihkan hitungan sebelum ia kerepotan. Kalau sedang berlangsung hari itu, prioritasmu bergeser. Bantu dulu dengan daftar baris yang terpengaruh, supaya ia tidak perlu mencari satu per satu.') +
        quote('“Selisihnya dari perubahan saya kemarin. Ini daftar dua belas catatan yang kena, masing-masing satu rupiah. Hitungannya saya kembalikan sore ini.”') +
        p('Daftar seperti itu mengubah pekerjaan semalam menjadi sepuluh menit. Kamu juga menunjukkan bahwa yang mengurus akibat perubahanmu adalah kamu.') },
      { id: 'tidak-semua', title: 'Selisih yang memang boleh', body:
        p('Tidak semua ketidakcocokan harus nol. Grafik ringkasan yang ditulis “sekitar Rp12 juta” tidak perlu cocok sampai rupiah terakhir. Laporan yang dibulatkan ke ribuan biasanya diberi keterangan bahwa jumlahnya bisa berbeda karena pembulatan.',
          'Yang menentukan adalah apa yang dilakukan orang dengan angka itu. Kalau hanya dibaca, selisih kecil cukup dijelaskan. Kalau dipakai untuk mencocokkan uang, ia harus pas. Kamu tidak akan tahu yang mana sebelum ada yang menaruh pulpennya dan bercerita.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w28-15-alasan-tinggal-di-luar-kode',
    title: 'Alasan Sebuah Kode Sering Tinggal di Luar Kode',
    excerpt: 'Keanehan di sistem gudang kadang bisa dijelaskan penjaganya dalam satu menit. Kenali tempat alasan disimpan dan cara menanyakannya kepada pemakai.',
    tags: ['Kode lama', 'Komunikasi'],
    lead: 'Kamu bisa membaca sebuah berkas sampai hafal dan tetap tidak menemukan alasannya. Kadang alasan itu sedang minum kopi di ruangan sebelah, dan belum pernah ditanya siapa pun.',
    sections: [
      { id: 'prinsip', title: 'Kode menyimpan aturan, orang menyimpan sebab', body:
        p('Di aplikasi gudang, ada baris yang menolak barang keluar dari rak C setelah pukul tiga sore. Kodenya bisa menjelaskan dengan tepat apa yang ditolak dan pada jam berapa. Tentang sebabnya, ia diam.',
          'Penjaga gudang tahu jawabannya tanpa berpikir. Rak C ada di dekat pintu bongkar muat, dan truk kiriman datang pukul tiga. Pernah ada petugas yang hampir terserempet. Sejak itu, pengambilan dari rak C berhenti ketika truk masuk.',
          'Prinsipnya: ' + b('kode merekam hasil sebuah keputusan, sedangkan sebabnya tinggal pada orang yang hidup dengan akibatnya.') + ' Kalau hanya kodenya yang digali, kamu mencari di tempat yang memang tidak pernah menyimpan jawabannya.') },
      { id: 'kenapa', title: 'Kenapa sebabnya tidak ikut masuk', body:
        p('Pertama, sebab terasa terlalu jelas pada harinya. Semua orang di ruangan itu baru saja mendengar soal petugas yang hampir terserempet, jadi tidak ada yang merasa perlu menuliskannya.',
          'Kedua, permintaan berubah bentuk di perjalanan. Kejadian menjadi keluhan, keluhan menjadi tiket, tiket menjadi syarat, dan syarat menjadi satu baris ' + c('if') + '. Setiap perpindahan memangkas ceritanya sedikit.') +
        fig('Cerita yang menyusut di perjalanan', 'Semakin ke kanan semakin pasti bentuknya dan semakin sedikit sebabnya.',
          row(node('Kejadian', 'Petugas hampir terserempet', true), arr(), node('Tiket', 'Tutup rak C sore hari'), arr(), node('Kode', 'jam ≥ 15, tolak')),
          loop('Untuk memahami kode, kamu berjalan ke arah sebaliknya.')) +
        p('Ketiga, penulis kode sendiri kadang tidak diberi tahu. Ia menerima “tutup rak C sore hari”, mengerjakannya, dan sama butanya dengan kamu sekarang. Dalam keadaan itu, riwayat Git selengkap apa pun tidak akan memuat jawabannya.',
          'Kalau kamu menemukan pesan perubahan yang hanya mengulang isi kode, besar kemungkinan penulisnya berada di posisi ini.') },
      { id: 'tempat', title: 'Tempat alasan biasanya tinggal', body:
        hub('Di sekitar sepotong kode aneh', 'Mulai dari yang paling dekat dengan akibatnya. Tidak semua perlu didatangi.', 'Baris yang aneh', 'tahu apa, tidak tahu kenapa',
          ['Pemakai hasilnya', 'Bendahara, penjaga gudang, perawat'],
          ['Meja layanan', 'Keluhan yang pernah berulang'],
          ['Tiket dan surel lama', 'Permintaan aslinya'],
          ['Aturan resmi', 'Kontrak, surat edaran, ketentuan pajak'],
          ['Rekan paling lama', 'Ingatan tentang kejadiannya']) +
        p('Pemakai hasil didahulukan karena mereka masih merasakan akibatnya setiap hari. Rekan yang lama bekerja juga menolong, tetapi ingatannya tentang tahun-tahun lalu perlu dicocokkan dengan sumber kedua.') },
      { id: 'domain-lain', title: 'Resep nenek dan ujung daging', body:
        p('Ada lelucon tua yang diceritakan dalam banyak versi. Seorang anak selalu memotong ujung daging sebelum memanggangnya, karena ibunya begitu. Ibunya meniru nenek. Ketika nenek akhirnya ditanya, jawabannya sederhana: pancinya dulu kekecilan.',
          'Resep itu merekam tindakannya dengan setia dan kehilangan sebabnya. Dua generasi mengikutinya tanpa masalah, tetapi tidak ada yang bisa memutuskan apakah langkah itu masih perlu. Begitu sebabnya diketahui, keputusannya mudah: panci sekarang besar, jadi dagingnya boleh utuh.',
          'Aturan rak C juga begitu. Kalau pintu bongkar muat sudah dipindah ke sisi lain, syarat di kode itu tinggal ujung daging. Kalau belum, menghapusnya bisa mencelakai orang. Dari kodenya saja, kedua keadaan itu tampak sama persis.') },
      { id: 'bertanya', title: 'Bertanya supaya sebabnya keluar', body:
        p('Orang yang memakai sistem jarang mengenal nama fungsimu. Bertanyalah dengan benda dan kejadian yang mereka kenal.') +
        table(['Sulit dijawab', 'Mudah dijawab'],
          ['“Kenapa ada validasi jam di modul rak?”', '“Kenapa rak C tidak bisa diambil setelah jam tiga?”'],
          ['“Fitur ini masih dipakai?”', '“Kapan terakhir kali Bapak ditolak sistem di rak C?”'],
          ['“Boleh saya hapus?”', '“Kalau mulai besok rak C bisa diambil sampai malam, apa yang repot?”']) +
        p('Pertanyaan terakhir paling kuat karena mengajak orang membayangkan akibat. Penjaga gudang yang lupa asal-usul aturannya tetap bisa langsung menjawab, “Wah, jangan, truk masuk jam segitu.”') },
      { id: 'retak', title: 'Batasnya, dan yang perlu kamu tinggalkan', body:
        p('Jawaban orang juga bisa keliru. Cerita bertahun-tahun lalu mudah berubah, dan kadang seseorang menebak supaya terlihat tahu. Cari satu bukti pendamping: tanggal tiket yang cocok, catatan kejadian, atau setidaknya orang kedua yang bercerita sama.',
          'Prinsip ini kurang berlaku untuk kode yang murni teknis, seperti pengaturan ulang koneksi yang putus. Penjaga gudang tidak akan tahu, dan dokumentasi pustakanya lebih menolong.',
          'Setelah sebabnya ketemu, jangan biarkan ia kembali tinggal di kepala orang. Tulis satu kalimat di atas baris itu: “Rak C ditutup mulai 15.00 karena truk masuk lewat pintu di sampingnya. Tanya petugas gudang sebelum mengubah.” Orang berikutnya tidak perlu lagi berjalan ke gudang untuk pertanyaan yang sama.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w28-16-pembulatan-urusan-sepele',
    title: 'Mitos: Pembulatan Itu Urusan Sepele',
    excerpt: 'Tagihan makan dibagi tiga saja sudah menyisakan satu rupiah tanpa pemilik. Lihat keputusan yang tersembunyi di balik fungsi pembulatan aplikasimu.',
    tags: ['Hitungan uang', 'Kode lama'],
    lead: 'Tagihan makan siang Rp100.000 dibagi tiga orang. Aplikasi menampilkan Rp33.333 untuk masing-masing. Semua membayar, dan kasir masih menunggu satu rupiah yang tidak dimiliki siapa pun.',
    sections: [
      { id: 'terasa', title: 'Kenapa kelihatan sepele', body:
        p('Pembulatan dipelajari di sekolah dasar. Di bahasa pemrograman ia tersedia sebagai satu fungsi pendek. Selisihnya kurang dari satu rupiah, dan tidak ada orang yang membatalkan pesanan karena itu. Semua petunjuk berkata bahwa ini bukan tempat untuk berpikir lama.',
          'Petunjuk itu benar selama yang dibulatkan hanya satu angka. Begitu ada beberapa angka yang harus berjumlah sama dengan angka lain, pertanyaannya berganti. Kamu tidak lagi bertanya “dibulatkan jadi berapa”, tetapi “siapa yang menanggung sisanya”.') +
        table(['Yang membayar', 'Tampil di layar', 'Kalau sisanya diputuskan'],
          ['Orang pertama', 'Rp33.333', 'Rp33.334'],
          ['Orang kedua', 'Rp33.333', 'Rp33.333'],
          ['Orang ketiga', 'Rp33.333', 'Rp33.333'],
          ['Jumlah', 'Rp99.999', 'Rp100.000']) +
        p('Dua kolom itu sama-sama membulatkan dengan benar. Hanya kolom kanan yang bisa dipakai membayar.') },
      { id: 'biaya', title: 'Harga dari keputusan yang tidak dibuat', body:
        p('Kalau tidak ada yang memutuskan, sisanya tetap pergi ke suatu tempat. Ia muncul di layar orang lain, biasanya beberapa hari kemudian dan tanpa keterangan.') +
        receipt('Struk: “cuma satu rupiah”', 'Contoh untuk aplikasi patungan makan. Nilai uangnya kecil, waktu orangnya tidak.', 'lebih mahal dari satu rupiah',
          ['Pembayaran dianggap belum lunas', 'pesanan tertahan'],
          ['Pelanggan bertanya ke layanan', '10 menit'],
          ['Restoran mencocokkan setoran', 'setiap malam'],
          ['Programmer mencari penyebabnya', 'setengah hari']) +
        p('Ada juga kerusakan yang merayap. Kalau hasil yang sudah dibulatkan disimpan lalu dipakai untuk hitungan berikutnya, sisanya menumpuk. Satu rupiah per transaksi tidak terasa. Pada ribuan transaksi, laporan akhir bulan berbeda cukup jauh sehingga tidak ada lagi yang percaya angka mana yang benar.') },
      { id: 'keputusan', title: 'Tiga keputusan yang bersembunyi di dalamnya', body:
        ol(b('Kapan dibulatkan?') + ' Simpan angka setepat mungkin selama menghitung dan bulatkan di akhir. Kalau rinciannya harus dibulatkan juga, sediakan langkah untuk mencocokkannya dengan total.',
          b('Ke arah mana?') + ' Ke terdekat, selalu ke bawah, atau ke atas. Untuk pajak dan biaya resmi, ikuti ketentuan yang berlaku dan jangan memilih sendiri.',
          b('Siapa yang menampung sisa?') + ' Orang pertama, komponen terbesar, atau baris yang pecahannya paling besar. Semua bisa diterima asal tetap, bisa dijelaskan, dan tidak mengganggu hitungan lain.') +
        p('Keputusan ketiga paling sering terlewat karena tidak ada di dokumentasi fungsi mana pun. Ia keputusan bisnis yang kebetulan mendarat di mejamu. Kamu boleh mengusulkan, dan orang yang memakai angkanya sebaiknya menyetujui.') },
      { id: 'komputer', title: 'Sumber kejutan dari komputernya sendiri', body:
        p('Bilangan pecahan biasa di komputer disimpan dalam bentuk biner, sehingga banyak pecahan desimal hanya tersimpan sebagai pendekatan. Contoh yang terkenal di JavaScript:') +
        pre('0.1 + 0.2 === 0.3        // false\n(1.005).toFixed(2)       // "1.00", bukan "1.01"') +
        p('Hasil kedua mengejutkan banyak orang. Angka 1,005 sebenarnya tersimpan sedikit di bawah 1,005, jadi ia dibulatkan turun. Karena itu, uang lebih aman disimpan sebagai bilangan bulat dalam satuan terkecil, atau memakai tipe desimal yang disediakan basis data.',
          'Cara menangani nilai tepat di tengah juga berbeda antarbahasa. ' + c('Math.round(2.5)') + ' di JavaScript memberi 3, sedangkan ' + c('round(2.5)') + ' di Python memberi 2 karena ia membulatkan ke bilangan genap terdekat. Kalau dua sistem harus menghasilkan angka yang sama, samakan aturannya sejak awal.',
          'Kamu tidak perlu menghafal semua perbedaan ini. Cukup curiga ketika dua angka uang yang mestinya kembar berbeda tipis, lalu periksa cara simpan dan cara bulatnya sebelum menyalahkan data.') },
      { id: 'benar', title: 'Kapan ia memang sepele', body:
        p('Pembulatan aman diabaikan kalau hasilnya hanya untuk dilihat. Jarak “2,3 km” di aplikasi peta, rating “4,7”, atau persentase kemajuan unduhan tidak perlu dicocokkan dengan apa pun. Paling jauh, tiga persentase yang dibulatkan berjumlah 99 atau 101, dan itu bisa diberi catatan kecil.',
          'Uji dengan satu pertanyaan: adakah orang atau sistem lain yang akan menjumlahkan angka ini lalu membandingkannya? Kalau tidak ada, bulatkan dan lanjutkan harimu. Kalau ada, ' + b('putuskan pemilik sisanya hari ini')
          + ', karena kalau dibiarkan, orang pembukuanlah yang akan menemukannya lebih dulu.') },
      { id: 'kalimat', title: 'Mengangkatnya tanpa terdengar rewel', body:
        p('Membuka rapat dengan topik pembulatan jarang disambut hangat. Bawa contoh angka, tawarkan satu pilihan, dan minta persetujuan.') +
        quote('“Seratus ribu dibagi tiga sisa satu rupiah. Usulku, sisanya masuk ke orang yang memesan, dan ditulis di rinciannya. Ada yang keberatan?”') +
        p('Butuh waktu kurang dari satu menit untuk disepakati. Tulis hasilnya sebagai komentar tepat di atas kode yang membagi. Beberapa tahun lagi, seseorang akan bertanya kenapa pemesan selalu membayar satu rupiah lebih banyak, dan jawabannya sudah menunggu di sana.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w28-17-cek-rincian-dan-total',
    title: 'Mengecek Apakah Rincian Benar-Benar Sama dengan Total',
    excerpt: 'Dua puluh transaksi cukup untuk tahu apakah aplikasimu menampilkan angka yang bisa dijumlahkan. Lengkap dengan contoh diskon toko buku dan kodenya.',
    tags: ['Hitungan uang', 'Pengujian'],
    lead: 'Ambil kalkulator, buka satu nota dari aplikasimu, lalu jumlahkan barisnya satu per satu. Kalau hasilnya tidak sama dengan angka di bawah, pelangganmu mungkin sudah tahu lebih dulu.',
    sections: [
      { id: 'pilih', title: 'Langkah 1: pilih dua puluh yang berisiko', body:
        p('Nota yang semua harganya bulat hampir selalu cocok, jadi tidak perlu diperiksa. Cari yang mengandung pembagian atau persentase, karena di sanalah pecahan lahir.') +
        checks('Isi dua puluh contohmu dengan campuran ini',
          'Diskon persen yang dibagi ke beberapa barang.',
          'Pajak atau biaya layanan yang dihitung per baris.',
          'Harga satuan yang berasal dari paket, misalnya tiga barang seharga Rp50.000.',
          'Satu nota dengan barang paling banyak yang bisa kamu temukan.',
          'Satu nota yang sebagian barangnya dikembalikan.') +
        p('Kenapa dua puluh? Angka itu cukup kecil untuk dikerjakan dalam satu sore dan cukup beragam untuk memunculkan pola. Kalau hitungannya bisa diperiksa dengan kueri ke basis data, periksa semuanya sekaligus dan pakai dua puluh ini untuk membaca hasilnya.') },
      { id: 'jumlah', title: 'Langkah 2 dan 3: jumlahkan yang tampil', body:
        p('Kerjakan dari layar atau nota cetak. Jangan memakai angka dari basis data, karena di sana mungkin masih tersimpan pecahannya. Yang dilihat pelanggan adalah angka yang sudah dibulatkan, dan angka itulah yang akan ia jumlahkan.',
          'Contoh lengkapnya sebuah nota toko buku. Tiga buku seharga Rp33.350, Rp33.350, dan Rp33.300, jadi Rp100.000. Ada potongan Rp10.000 untuk seluruh belanja, dan aplikasi membaginya ke tiap buku sesuai harganya.') +
        table(['Buku', 'Potongan asli', 'Tampil'],
          ['Buku 1, Rp33.350', '3.335', '3.335'],
          ['Buku 2, Rp33.350', '3.335', '3.335'],
          ['Buku 3, Rp33.300', '3.330', '3.330'],
          ['Jumlah', '10.000', '10.000']) +
        p('Nota ini cocok. Sekarang ganti potongannya menjadi Rp10.001. Bagiannya menjadi 3.335,33 dan 3.335,33 dan 3.330,33. Setelah dibulatkan jumlahnya tetap 10.000, sedangkan totalnya 10.001. Satu rupiah tercecer hanya karena angka potongannya berubah sedikit. Inilah sebabnya satu nota yang benar belum membuktikan apa-apa.') },
      { id: 'putuskan', title: 'Langkah 4: pilih penampung sisa', body:
        p('Selisih sudah terlihat, sekarang seseorang harus memilikinya. Pilihan yang umum ada tiga.') +
        table(['Penampung', 'Kelebihan', 'Yang perlu diwaspadai'],
          ['Baris terakhir', 'Paling mudah ditulis', 'Sisanya menumpuk di satu baris kalau barangnya banyak'],
          ['Baris terbesar', 'Selisih paling tidak terasa', 'Pastikan baris itu tidak dipakai hitungan lain'],
          ['Pecahan terbesar dulu', 'Pembagian paling merata', 'Kodenya sedikit lebih panjang']) +
        p('Untuk potongan belanja, pilihan ketiga cukup adil. Setiap baris dibulatkan ke bawah, lalu sisa rupiahnya dibagikan satu-satu kepada baris dengan pecahan terbesar. Sebelum memilih, cari tahu apakah angka per baris dipakai lagi di tempat lain, misalnya untuk menghitung uang yang kembali saat satu buku diretur.') },
      { id: 'kode', title: 'Contoh kodenya', body:
        pre('// Membagi potongan ke tiap baris; jumlahnya selalu = potongan.\n// Semua angka dalam rupiah bulat.\nfunction bagiPotongan(harga, potongan) {\n  const total = harga.reduce((a, h) => a + h, 0);\n  const bagian = harga.map((h) => Math.floor((h * potongan) / total));\n  let sisa = potongan - bagian.reduce((a, x) => a + x, 0);\n  const urutan = harga\n    .map((h, i) => ({ i, pecahan: (h * potongan) % total }))\n    .sort((x, y) => y.pecahan - x.pecahan || x.i - y.i);\n  for (let k = 0; k < sisa; k++) bagian[urutan[k].i] += 1;\n  return bagian;\n}') +
        p('Untuk potongan Rp10.001 tadi, hasilnya 3.336, 3.335, dan 3.330. Jumlahnya tepat 10.001. Kalau pecahannya sama, baris yang lebih atas didahulukan, sehingga nota yang sama selalu menghasilkan angka yang sama saat dicetak ulang.',
          'Kode ini mengandaikan ada minimal satu barang dengan harga di atas nol. Nota yang semua barangnya gratis perlu ditangani lebih dulu supaya tidak membagi dengan nol.') },
      { id: 'tulis', title: 'Langkah 5: tulis dan jaga', body:
        p('Keputusan tentang sisa rupiah mudah terlihat seperti kesalahan bagi orang yang datang belakangan. Beri ia penjelasan di tempat yang tidak bisa terlewat, yaitu tepat di atas kodenya.') +
        anatomy('Komentar yang cukup untuk orang berikutnya', 'Tiga kalimat, tiga pertanyaan yang pasti muncul.',
          ['Sisa pembulatan masuk ke baris dengan pecahan terbesar.', 'Apa yang dilakukan kode ini.'],
          ['Supaya jumlah baris di nota sama dengan total potongan.', 'Kenapa perlu dilakukan.'],
          ['Disetujui bagian keuangan, dipakai juga saat retur.', 'Siapa yang perlu ditanya sebelum mengubah.']) +
        p('Lalu tambahkan satu tes yang membuat banyak nota acak dan memeriksa bahwa jumlah bagiannya selalu sama dengan potongan. Tes seperti ini tidak perlu tahu hasil yang benar untuk tiap baris. Ia hanya menjaga satu janji: ' + b('yang tampil di layar bisa dijumlahkan.')) },
      { id: 'batas', title: 'Kalau nota lama ternyata tidak cocok', body:
        p('Perbaiki hitungan untuk transaksi baru, dan jangan mengubah nota yang sudah diterbitkan tanpa bicara dengan orang keuangan. Dokumen lama mungkin sudah dilaporkan atau dicocokkan dengan cara manual.',
          'Beri tahu mereka mulai tanggal berapa hitungannya berubah. Satu tanggal di catatan rilis menghemat banyak waktu ketika kelak ada yang membandingkan dua bulan dan bertanya kenapa polanya berbeda.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w28-18-tampak-salah-ternyata-benar',
    title: 'Pernahkah Kamu Menghapus Sesuatu yang Ternyata Benar?',
    excerpt: 'Kode yang tampak keliru, aturan yang tampak berlebihan, lalu akibatnya datang belakangan. Refleksi untuk memeriksa caramu mengambil keputusan.',
    tags: ['Refleksi', 'Kode lama'],
    lead: 'Ada satu jenis kenangan kerja yang membuat orang memejamkan mata sebentar: menghapus sesuatu dengan yakin, lalu beberapa hari kemudian mengetahui untuk apa ia ada.',
    sections: [
      { id: 'kenangan', title: 'Ingat satu kejadian', body:
        p('Kejadiannya boleh kecil. Mungkin jeda dua detik sebelum mengirim ulang pesan yang kamu anggap membuat aplikasi lambat. Mungkin pemeriksaan ganda di formulir pendaftaran klinik yang terasa berlebihan. Mungkin bukan kode sama sekali: rapat pendek hari Senin yang kamu usulkan dihapus.',
          'Kalau tidak pernah, pilih versi sebaliknya. Ingat sesuatu yang tampak salah, tetapi kamu tahan dulu, lalu seseorang menjelaskan alasannya. Dua jenis kejadian itu sama bergunanya. Yang pertama menunjukkan ongkos, yang kedua menunjukkan apa yang membuatmu berhenti.',
          'Tulis kejadiannya dalam tiga baris saja: apa bendanya, apa yang kamu kira, dan apa yang ternyata benar. Tiga baris itu akan dipakai untuk semua pertanyaan di bawah.') },
      { id: 'yakin', title: 'Apa yang membuatmu begitu yakin?', body:
        p('Pilih jawaban yang paling mendekati, dan jujur saja karena tidak ada yang menilai.') +
        ul(b('Tampilannya jelek.') + ' Kamu membaca mutu dari bentuk. Lain kali, minta satu bukti dari hasilnya sebelum memutuskan.',
          b('Aku tidak bisa membayangkan gunanya.') + ' Ini alasan yang paling manusiawi. Yang kurang adalah satu langkah untuk mengecek apakah orang lain bisa membayangkannya.',
          b('Dokumentasi bilang tidak perlu.') + ' Dokumentasi menjelaskan keadaan umum. Kode anehmu mungkin lahir dari keadaan khusus di tempat kerjamu.',
          b('Seseorang yang kuhormati berkata begitu.') + ' Tanyakan apakah ia tahu sebabnya atau sedang menebak bersamamu.') +
        p('Perhatikan bahwa keempatnya bisa berujung pada keputusan yang benar. Rasa yakinnya tidak berbeda antara tebakan yang tepat dan yang meleset. Itulah kenapa rasa yakin tidak bisa dijadikan bukti.') },
      { id: 'dijaga', title: 'Apa sebenarnya yang dijaga?', body:
        p('Sekarang lihat sisi satunya. Ketika alasannya akhirnya terbuka, apa isinya?') +
        iceberg('Pemeriksaan ganda di pendaftaran klinik', 'Contoh. Coba ganti bagian atas dengan kejadianmu, lalu isi bagian bawahnya.', 'Tanggal lahir ditanya dua kali',
          'Dua pasien pernah bernama sama', 'Rekam medisnya sempat tertukar', 'Petugas malam bekerja sendirian', 'Pasien sering mengisi lewat ponsel orang lain') +
        p('Yang dijaga biasanya salah satu dari ini: orang yang pernah dirugikan, uang yang pernah tidak cocok, sistem lain yang rapuh, atau kebiasaan manusia yang tidak bisa diubah. Tulis milikmu masuk ke kelompok mana. Kalau kamu punya beberapa kejadian dan semuanya jatuh di kelompok yang sama, itulah titik butamu.') },
      { id: 'penjelas', title: 'Siapa yang akhirnya menjelaskan?', body:
        table(['Yang memberi tahu', 'Yang bisa kamu pelajari'],
          ['Rekan satu tim', 'Pengetahuannya dekat. Kenapa tidak terpikir untuk bertanya lebih awal?'],
          ['Orang di luar tim, pemakai sistem', 'Tambahkan mereka ke daftar orang yang kamu tanyai sebelum mengubah'],
          ['Pesan atau catatan lama', 'Jawabannya sudah ada, dan kamu melewatinya'],
          ['Pelanggan yang mengeluh', 'Tidak ada penjaga lain di antara keputusanmu dan akibatnya'],
          ['Tidak ada, kamu menemukannya sendiri', 'Tuliskan, karena kamu satu-satunya yang tahu']) +
        p('Baris keempat paling mahal, dan juga paling jelas petunjuk perbaikannya. Kalau pelanggan yang memberi tahu, berarti tidak ada tes, peninjau, atau pemantauan yang sempat menangkapnya. Perbaikannya ada di sana, dan tidak cukup dengan berjanji lebih hati-hati.') },
      { id: 'sesudah', title: 'Apa yang kamu lakukan sesudahnya?', body:
        p('Banyak orang mengembalikan kodenya, bernapas lega, lalu lanjut bekerja. Artinya jebakan yang sama masih terpasang untuk orang berikutnya, lengkap dengan bentuknya yang menggoda untuk dihapus.',
          'Coba ingat apakah setelah kejadian itu ada yang berubah di sekitar kodenya. Adakah komentar baru? Adakah tes yang gagal kalau dihapus lagi? Adakah nama yang lebih menjelaskan? Kalau jawabannya tidak ada, pelajarannya hanya tersimpan di kamu.',
          'Ada pula reaksi yang terlalu jauh ke arah lain: sejak itu kamu tidak berani menghapus apa pun. Itu juga patut dicatat. Satu kejadian buruk seharusnya mengajarimu cara memeriksa, dan jangan sampai menghilangkan keberanianmu untuk merapikan.') },
      { id: 'langkah', title: 'Satu langkah untuk hari ini', body:
        p('Pilih satu hal di pekerjaanmu sekarang yang tampak salah dan belum kamu ubah. Tulis kalimat ini dan lengkapi:') +
        quote('“Kalau [hal ini] kuhapus besok, orang pertama yang akan mengeluh adalah [siapa], karena [apa].”') +
        p('Kalau kamu bisa mengisinya, kamu sudah tahu siapa yang perlu ditanya, dan pertanyaannya tinggal dikirim. Kalau bagian “siapa” tetap kosong setelah dicoba sungguh-sungguh, mungkin memang tidak ada yang terganggu, dan menghapusnya layak masuk rencana.',
          'Yang jelas, kalimat dengan titik kosong itu lebih jujur daripada rasa yakin. Ia menunjukkan tepat di mana pengetahuanmu berhenti.') },
    ],
  },
];
