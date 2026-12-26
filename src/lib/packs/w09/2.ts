import { p, ul, ol, b, c, pre, quote, table, checks, story, hub, stack, iceberg, anatomy, cycle, vs } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w09-07-ini-kecil-pasti-aman',
    title: '“Ini Kecil, Pasti Aman”: Ukuran yang Menipu',
    excerpt: 'Perubahan satu baris mudah dibaca, tetapi jangkauannya tidak terlihat di layar mana pun. Pelajari kenapa kata “kecil” sering mengukur hal yang keliru.',
    tags: ['Perubahan kode', 'Risiko'],
    lead: 'Seluruh perubahanmu muat di layar tanpa perlu digulir. Kamu membacanya sekali, paham semuanya, dan merasa aman. Rasa aman itu datang dari ukuran, padahal risikonya tinggal di tempat lain.',
    sections: [
      { id: 'poin', title: 'Satu tanda yang diganti', body:
        p('Kamu mengurus sistem poin pelanggan sebuah minimarket. Ada keluhan: pelanggan yang poinnya tepat 100 tidak bisa menukar hadiah seharga 100 poin. Kamu membuka kodenya dan langsung melihat penyebabnya. Syaratnya tertulis “lebih besar dari”, seharusnya “lebih besar atau sama dengan”.',
          'Satu karakter ditambahkan. Kamu mencobanya dengan akun sendiri, hadiahnya bisa ditukar, dan kamu menulis di grup: “Ini kecil, pasti aman.”',
          'Kalimat itu punya dua bagian. “Ini kecil” adalah pengamatan, dan benar. “Pasti aman” adalah kesimpulan, dan belum ada yang memeriksanya. Kata “jadi” yang menghubungkan keduanya tidak pernah diucapkan, sehingga tidak ada yang sempat mempertanyakannya.') },
      { id: 'pemakai', title: 'Siapa lagi yang memakai baris itu', body:
        p('Syarat poin tadi berada di sebuah fungsi yang menjawab satu pertanyaan: apakah poin pelanggan ini cukup? Pertanyaan seumum itu biasanya diajukan oleh banyak bagian.') +
        hub('Satu fungsi, enam penanya', 'Contoh isi sistem poin. Kamu datang dari satu pintu, perubahannya keluar lewat semuanya.', 'poinCukup()', 'satu karakter berubah',
          ['Tukar hadiah', 'alasan kamu datang'],
          ['Layar kasir', 'potongan harga langsung'],
          ['Naik tingkat', 'pelanggan perak ke emas'],
          ['Pesan otomatis', '“Poinmu sudah cukup!”'],
          ['Laporan bulanan', 'jumlah yang berhak'],
          ['Poin hangus', 'siapa yang diingatkan']) +
        p('Untuk penukaran hadiah, perubahanmu tepat. Untuk kenaikan tingkat, aturannya mungkin memang “harus lebih dari 100”, karena begitu yang tertulis di brosur. Setelah rilis, sejumlah pelanggan naik ke tingkat emas lebih cepat daripada seharusnya, dan menurunkannya kembali akan jadi percakapan yang tidak enak.',
          'Tidak ada satu pun dari enam tempat itu yang tampak di layarmu ketika mengganti karakter tadi. Editor kode menunjukkan apa yang berubah. Ia tidak otomatis menunjukkan siapa yang bergantung padanya.') },
      { id: 'kenapa', title: 'Kenapa ukuran begitu meyakinkan', body:
        p('Kita memakai ukuran karena ia langsung terlihat. Jumlah baris muncul otomatis di setiap alat, sedangkan jumlah pemakai harus dicari. Ketika satu informasi gratis dan yang lain butuh usaha, pikiran cenderung memakai yang gratis lalu menganggapnya cukup.',
          'Perubahan kecil juga mudah dipahami dari ujung ke ujung. Kamu bisa menjelaskan setiap karakternya. Pemahaman penuh tentang ' + b('isi') + ' perubahan lalu terasa seperti pemahaman penuh tentang ' + b('akibatnya') + '. Padahal kamu bisa hafal bentuk sebuah kunci tanpa tahu berapa pintu yang dibukanya.',
          'Efeknya menular ke orang yang memeriksa. Perubahan seribu baris membuat rekanmu waspada. Perubahan satu karakter disetujui dalam beberapa detik, sering tanpa membuka berkasnya.') },
      { id: 'pertanyaan', title: 'Ganti kata “kecil” dengan tiga jawaban', body:
        p('Kamu tidak perlu berhenti memakai kata “kecil”. Cukup lengkapi dengan keterangan yang membuatnya bisa diperiksa orang lain:') +
        ol(b('Dipakai di mana?') + ' Sebut jumlah tempatnya, atau katakan terus terang bahwa kamu belum mencarinya.',
          b('Kalau salah, siapa yang rugi?') + ' Label yang keliru membuat orang bingung. Hitungan yang keliru membuat orang salah bayar.',
          b('Kalau salah, bagaimana ketahuannya?') + ' Halaman yang tidak terbuka akan segera dilaporkan. Tingkat pelanggan yang terlalu cepat naik bisa berjalan berminggu-minggu tanpa suara.') +
        quote('“Ini mengubah batas poin di fungsi yang dipakai enam tempat. Aku sudah cek penukaran dan kasir. Kenaikan tingkat belum, aturannya perlu kutanyakan ke bagian promosi.”') +
        p('Pesan itu lebih panjang daripada “pasti aman”, dan jauh lebih berguna. Pembacanya tahu bagian mana yang sudah diperiksa dan bagian mana yang masih menunggu.') },
      { id: 'pecah', title: 'Kalau ternyata jangkauannya lebar', body:
        p('Menemukan enam pemakai tidak berarti perubahanmu batal. Artinya ada pilihan yang tadi belum terlihat. Kamu bisa mengubah aturan hanya di penukaran hadiah, dan membiarkan fungsi umumnya. Kamu bisa memberi fungsi itu dua nama untuk dua aturan yang memang berbeda. Kamu juga bisa tetap mengubahnya di pusat setelah memastikan keenamnya setuju.',
          'Masing-masing punya harga. Mengubah di satu tempat membuat aturan tersebar. Mengubah di pusat menuntut pemeriksaan lebih banyak. Yang penting, kamu memilihnya dengan sadar.') },
      { id: 'batas', title: 'Kecil yang memang aman', body:
        p('Banyak perubahan kecil betul-betul aman, dan memperlakukan semuanya seperti bahan peledak hanya akan membuat orang lelah. Memperbaiki ejaan pada satu halaman bantuan, mengubah warna di komponen yang dipakai sekali, atau menambah contoh di dokumentasi boleh langsung jalan.',
          'Kesamaan ketiganya adalah jangkauannya sudah kamu ketahui. Jadi simpan kata “aman” untuk saat kamu bisa menyebut batasnya. Sebelum itu, kata yang lebih jujur adalah “pendek”.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w09-08-kursor-di-atas-tombol-kirim',
    title: 'Kursormu Sudah di Atas Tombol Kirim',
    excerpt: 'Satu baris selesai, sudah dicoba sekali, dan tinggal dikirim. Kenali beberapa detik sebelum klik itu, lalu pakai sepuluh menit untuk melihat jangkauannya.',
    tags: ['Perubahan kode', 'Kebiasaan kerja'],
    lead: 'Hasilnya sudah terlihat benar di layarmu. Hanya tersisa satu klik. Ada rasa samar bahwa kamu melupakan sesuatu, dan rasa itu mudah sekali diabaikan.',
    sections: [
      { id: 'detik', title: 'Beberapa detik sebelum klik', body:
        p('Kamu merawat aplikasi ojek lokal di sebuah kota kecil. Pengemudi mengeluh, tarif perjalanan yang sangat pendek terlalu rendah. Kamu mengubah satu baris di hitungan tarif: jarak dibulatkan ke atas menjadi kilometer penuh. Perjalanan 1,2 kilometer kini dihitung dua.',
          'Kamu memesan satu perjalanan uji, tarifnya naik sesuai harapan, lalu kursormu bergerak ke tombol kirim. Keterangan perubahannya kamu isi “penyesuaian kecil tarif”.',
          'Coba berhenti di sini dan dengarkan isi kepalamu. Kalau yang terdengar adalah “beres, lanjut yang lain”, kamu sedang berada tepat di momen yang dibahas artikel ini.') },
      { id: 'terjadi', title: 'Apa yang belum ada di kepalamu', body:
        p('Pada momen itu pikiranmu memuat satu jalur lengkap: penumpang memesan, tarif muncul, angkanya benar. Jalur lain tidak muncul sebagai pertanyaan. Ia hanya tidak ada.') +
        iceberg('Baris pembulatan jarak', 'Contoh. Kamu melihat satu layar, baris itu melayani semuanya.', 'Tarif di layar penumpang naik sesuai harapan',
          'Pendapatan yang tertera untuk pengemudi', 'Diskon yang dihitung dari jarak', 'Perjalanan jauh yang ikut membulat', 'Pesanan yang sudah berjalan saat rilis', 'Laporan jarak tempuh harian') +
        p('Pertanyaan “ada yang kelewat?” sering gagal karena terlalu lebar. Kamu akan menjawab “kayaknya tidak”, sebab hal yang terlupakan memang tidak bisa dipanggil dengan cara diingat. Ia harus dicari di luar kepalamu, yaitu di dalam kode dan data.') },
      { id: 'tanda', title: 'Tanda bahwa kamu perlu berhenti', body:
        ul('Kamu mencoba dengan data milikmu sendiri, sekali.',
          'Baris itu berada di berkas yang bernama umum, seperti “hitungan”, “bantuan”, atau “bersama”.',
          'Nama fungsinya menyebut konsep bisnis: tarif, stok, saldo, hak akses.',
          'Keterangan perubahanmu memakai kata “kecil”, “cepat”, atau “rapikan”.',
          'Kamu sudah memikirkan tugas berikutnya.') +
        p('Tanda kedua dan ketiga adalah yang paling bernilai. Nama umum dan konsep bisnis hampir selalu berarti banyak yang menumpang di sana.') },
      { id: 'sepuluh', title: 'Sepuluh menit yang bisa kamu lakukan', body:
        story('Dari kursor sampai keputusan', 'Pembagian menit sebagai contoh, untuk perubahan tarif tadi.',
          { at: 'Menit 0', title: 'Lepaskan tetikus', text: 'Biarkan halaman kirim terbuka. Tidak ada yang hilang kalau kamu kembali nanti.' },
          { at: 'Menit 1–4', title: 'Cari nama fungsinya', text: 'Telusuri seluruh proyek dan catat setiap tempat yang memanggilnya.', tag: 'ketemu lima' },
          { at: 'Menit 4–7', title: 'Buka yang menyentuh uang', text: 'Pendapatan pengemudi memakai jarak yang sama. Bagus, ikut naik.', mood: 'up' },
          { at: 'Menit 7–9', title: 'Coba angka yang berbeda', text: 'Perjalanan tepat 3 kilometer aman. Yang 3,01 kilometer menjadi 4, terasa berlebihan.', mood: 'down' },
          { at: 'Menit 10', title: 'Putuskan', text: 'Batasi pembulatan untuk perjalanan pendek, sesuai keluhan awal.', mood: 'up' }) +
        p('Temuan pada menit kesembilan tidak akan muncul dari perjalanan uji yang pertama. Kamu memilih 1,2 kilometer karena itulah yang dikeluhkan. Perjalanan lain hanya diperiksa bila ada yang sengaja memikirkannya.') },
      { id: 'jawab', title: 'Kalau ada yang bertanya “perubahan apa?”', body:
        p('Rekan yang bertanya di saat seperti ini sering terdengar seperti penghalang. Anggap saja ia menawarkan sepasang mata tambahan, dan jawab dengan sesuatu yang bisa ia lihat.') +
        vs('Dua cara menjawab pertanyaan yang sama', 'Jawaban yang menutup', 'Jawaban yang membuka',
          ['“Kecil, satu baris.”', '“Pembulatan jarak di hitungan tarif.”'],
          ['“Sudah kucoba, aman.”', '“Kucoba untuk 1,2 km. Yang jauh belum.”'],
          ['“Besok kujelaskan.”', '“Dipakai lima tempat, dua menyentuh uang.”']) +
        p('Jawaban di kanan mengundang reaksi yang berguna, misalnya: “Yang pesanan sedang jalan gimana?” Satu pertanyaan seperti itu bisa menghemat satu hari penuh keluhan.') },
      { id: 'lewat', title: 'Kalau tombolnya sudah kamu tekan', body:
        p('Lakukan sepuluh menit yang sama sekarang juga. Pencarian pemakai tetap berguna setelah rilis, karena kamu jadi tahu layar mana yang perlu diamati. Tulis di grup apa yang berubah dan bagian mana yang belum diperiksa, agar keluhan pertama langsung sampai kepadamu.',
          'Untuk perubahan yang hanya menyentuh satu tulisan di satu layar, klik saja. Kursor yang ragu pada setiap hal akan membuatmu kehabisan tenaga sebelum bertemu hal yang memang perlu diragukan.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w09-09-ukuran-dan-jangkauan',
    title: 'Ukuran Perubahan dan Jangkauannya Itu Dua Hal',
    excerpt: 'Jumlah baris memberi tahu berapa banyak yang kamu ketik. Jumlah pemakai memberi tahu berapa banyak yang bisa ikut rusak. Begini cara membaca keduanya.',
    tags: ['Risiko', 'Rekayasa perangkat lunak'],
    lead: 'Seratus baris di halaman yang belum punya pengunjung bisa lebih aman daripada satu baris di fungsi yang dipakai seluruh aplikasi. Untuk menilai risiko, kamu butuh dua penggaris.',
    sections: [
      { id: 'definisi', title: 'Dua penggaris yang berbeda', body:
        p(b('Ukuran') + ' menjawab seberapa banyak yang berubah di dalam kode. Ia berguna untuk memperkirakan lamanya membaca dan menulis.',
          b('Jangkauan') + ' menjawab seberapa banyak perilaku yang bisa ikut berubah di luar kode itu. Ia berguna untuk memperkirakan apa yang harus diuji dan siapa yang harus dikabari.',
          'Keduanya sering bergerak bersama, dan itulah yang membuat kita terbiasa memakai yang pertama untuk menebak yang kedua. Masalah muncul pada kasus ketika keduanya berpisah.') +
        table(['Contoh di aplikasi koperasi', 'Ukuran', 'Jangkauan'],
          ['Halaman baru “Tentang Kami”', 'Ratusan baris', 'Satu halaman'],
          ['Cara membulatkan rupiah', 'Satu baris', 'Setiap angka di aplikasi'],
          ['Batas waktu sesi masuk', 'Satu angka', 'Semua anggota'],
          ['Mengganti nama variabel lokal', 'Belasan baris', 'Tidak ada']) },
      { id: 'lapis', title: 'Jangkauan punya beberapa lapis', body:
        p('Lapis terdekat mudah ditemukan, lapis terjauh sering terlupa. Semakin ke bawah, semakin kecil kemungkinan editor kodemu bisa menunjukkannya.') +
        stack('Empat lapis pemakai', 'Dibaca dari yang paling mudah dicari sampai yang paling tersembunyi.',
          { name: 'Pemanggil langsung', does: 'Kode yang menyebut nama fungsi itu.', without: 'layar lain rusak tanpa kamu tahu.' },
          { name: 'Pemanggil dari pemanggil', does: 'Layar yang memakai hasilnya lewat perantara.', without: 'uji berhenti satu langkah terlalu cepat.' },
          { name: 'Pembaca data', does: 'Laporan dan pekerjaan malam yang membaca hasil yang tersimpan.', without: 'angka bulanan bergeser diam-diam.' },
          { name: 'Pihak di luar sistemmu', does: 'Aplikasi mitra, berkas ekspor, kebiasaan orang.', without: 'keluhan datang dari tempat yang tidak kamu kenal.' }) +
        p('Lapis ketiga menjelaskan kenapa pencarian nama fungsi saja tidak cukup. Bila kodemu menulis “2” ke sebuah kolom dan laporan membaca kolom itu, tidak ada nama fungsi yang menghubungkan keduanya. Yang menghubungkan hanyalah nama kolomnya.',
          'Lapis keempat bahkan tidak punya kode. Bendahara koperasi yang setiap Jumat menyalin angka dari kolom ketiga berkas ekspor adalah pemakai. Kalau kamu menambah satu kolom di depan, pekerjaannya rusak.') },
      { id: 'kenapa', title: 'Kenapa satu baris bisa sejauh itu', body:
        p('Kode yang baik memang dibuat untuk dipakai ulang. Kamu menulis hitungan bunga sekali, lalu semua layar memakainya. Keuntungannya nyata: aturan berubah di satu tempat dan seluruh aplikasi ikut benar.',
          'Keuntungan dan risikonya berasal dari sifat yang sama. Perbaikan menyebar dengan satu perubahan, kesalahan juga begitu. Jadi jangkauan yang lebar tidak menandakan kode yang buruk. Ia menandakan titik yang layak mendapat pengujian lebih banyak daripada tetangganya.') },
      { id: 'dapur', title: 'Contoh dari dapur rumah makan', body:
        p('Sebuah rumah makan menyiapkan bumbu dasar setiap pagi. Bumbu itu dipakai untuk soto, ayam goreng, pepes, dan sayur. Juru masak menambah satu sendok garam karena soto kemarin terasa hambar.',
          'Perubahannya satu sendok. Jangkauannya empat masakan, dan salah satunya memakai ikan asin. Bandingkan dengan juru masak lain yang mencoba resep puding baru dengan belasan bahan. Pekerjaannya jauh lebih banyak, tetapi kalau gagal, hanya pudingnya yang tidak keluar.',
          'Orang dapur akan mencicipi keempat masakan setelah mengubah bumbu dasar. Ia tidak menghitung sendoknya. Ia menghitung panci yang menerima bumbu itu.') },
      { id: 'pakai', title: 'Memakainya untuk menentukan usaha', body:
        p('Begitu dua penggaris ini terpisah, usaha pemeriksaan bisa kamu bagi dengan lebih adil:') +
        ul(b('Kecil dan sempit:') + ' kirim setelah pemeriksaan biasa.',
          b('Besar dan sempit:') + ' beri waktu membaca yang cukup, uji satu fitur itu dengan saksama.',
          b('Kecil dan luas:') + ' membacanya sebentar saja, tetapi uji beberapa pemakainya. Inilah golongan yang paling sering lolos.',
          b('Besar dan luas:') + ' pecah dulu sebelum dikerjakan lebih jauh.') +
        p('Kamu juga bisa mengecilkan jangkauan tanpa mengurangi pekerjaan. Tambahkan perilaku baru di samping yang lama, pindahkan pemakainya satu demi satu, dan setiap langkah hanya menyentuh sedikit tempat.') },
      { id: 'batas', title: 'Yang tidak ditangkap jumlah pemakai', body:
        p('Jumlah pemakai tetap angka kasar. Fungsi yang dipakai satu tempat bisa sangat berisiko kalau tempat itu adalah penarikan simpanan. Sebaliknya, fungsi yang dipakai tiga puluh tempat untuk mengatur jarak antar kotak mungkin cukup dilihat sekilas. Jadi setelah menghitung, lihat juga siapa yang ada dalam hitungan itu.',
          'Ada pula sistem yang pemakainya sulit dicari, misalnya fungsi yang dipanggil lewat nama yang disusun saat aplikasi berjalan. Di sana, catatan pemakaian nyata lebih bisa dipercaya daripada pencarian teks. Kalau kamu tidak bisa mengetahui jangkauannya, anggap ia lebar sampai terbukti sebaliknya.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w09-10-sudah-kucoba-di-laptop',
    title: 'Mitos: Jalan di Laptopku Berarti Aman untuk Semua',
    excerpt: 'Percobaan di laptop membuktikan satu keadaan yang kamu pilih sendiri. Kenali yang tidak ikut teruji, lalu sebutkan tiga keadaan lain sebelum bilang aman.',
    tags: ['Testing', 'Perubahan kode'],
    lead: 'Laptopmu adalah tempat paling ramah di dunia bagi aplikasimu. Hanya ada satu pengguna, datanya rapi, dan orang yang menekan tombolnya tahu persis apa yang harus terjadi.',
    sections: [
      { id: 'kenapa', title: 'Kenapa percobaan sendiri terasa meyakinkan', body:
        p('Kamu melihatnya dengan mata sendiri. Tadi salah, sekarang benar. Tidak ada laporan atau teori yang bisa mengalahkan pengalaman langsung semacam itu, dan memang percobaan di laptop adalah langkah pertama yang baik. Kode yang belum pernah dijalankan jauh lebih mengkhawatirkan.',
          'Kekeliruannya ada pada lompatan kesimpulan. Yang terbukti adalah “benar pada keadaan yang kubuat”. Yang diucapkan adalah “aman”. Di antara keduanya ada semua keadaan yang tidak terpikir olehmu, dan kamu tidak bisa melihat daftarnya justru karena tidak terpikir.') },
      { id: 'futsal', title: 'Contoh: menyewa lapangan futsal', body:
        p('Misalkan kamu membuat aplikasi penyewaan lapangan futsal. Kamu mengubah satu syarat agar jam yang sudah dibatalkan bisa disewa lagi. Di laptop, kamu menyewa pukul tujuh malam, membatalkan, lalu menyewanya kembali. Lancar.') +
        table(['Di laptopmu', 'Di dunia nyata'],
          ['Satu orang menyewa', 'Dua orang menekan “Sewa” hampir bersamaan'],
          ['Pembatalan selesai seketika', 'Pengembalian uang muka masih menunggu pengelola'],
          ['Pesanan dibuat hari ini', 'Pesanan lama tersimpan sebelum kolom pembatalan ada'],
          ['Zona waktu laptop', 'Server memakai zona waktu lain, jam bergeser'],
          ['Koneksi cepat', 'Sinyal putus setelah tombol ditekan']) +
        p('Setiap baris di kanan melewati syarat yang sama dengan yang baru kamu ubah. Baris kedua misalnya: bila pengelola menolak pembatalan, sewa pertama berlaku lagi, padahal jamnya sudah dibeli kelompok lain. Dua tim datang membawa sepatu untuk satu lapangan.') },
      { id: 'harga', title: 'Apa yang dibayar karena percaya mitos ini', body:
        p('Harga pertamanya jelas, yaitu kerusakan yang ditemukan pengguna. Harga keduanya lebih halus. Kalimat “di laptopku jalan” sering menghentikan percakapan. Orang yang mau bertanya jadi sungkan, karena pertanyaannya terdengar seperti menuduhmu berbohong.',
          'Sesudah rilis, kalimat yang sama berubah menjadi pembelaan. Pelapor diminta membuktikan bahwa masalahnya sungguh ada. Padahal perbedaan antara layarmu dan layarnya adalah petunjuk paling berharga tentang letak kesalahannya.') },
      { id: 'ganti', title: 'Gantinya: sebutkan tiga keadaan lain', body:
        p('Sebelum berkata aman, sebutkan tiga keadaan berbeda yang juga melewati baris itu. Pancing dengan lima kata ini kalau kepalamu kosong:') +
        ul(b('Kosong.') + ' Apa yang terjadi saat datanya belum ada sama sekali?',
          b('Bersamaan.') + ' Apa yang terjadi saat dua orang melakukannya pada detik yang sama?',
          b('Setengah jalan.') + ' Adakah status yang berada di antara “ya” dan “tidak”, misalnya menunggu persetujuan?',
          b('Lama.') + ' Bagaimana dengan data yang dibuat sebelum aturan sekarang berlaku?',
          b('Ditolak.') + ' Apa yang terjadi bila pihak lain menjawab tidak?') +
        cycle('Dari “jalan” menuju “cukup yakin”', 'Tiga putaran biasanya sudah mengubah pemahamanmu tentang satu baris.', '3×',
          ['Sebut', 'satu keadaan yang belum dicoba.'],
          ['Tebak', 'hasilnya sebelum menjalankan.'],
          ['Coba', 'dan bandingkan dengan tebakanmu.'],
          ['Catat', 'yang meleset, lalu ulangi.']) +
        p('Menebak lebih dulu itu penting. Kalau kamu langsung mencoba, hasil apa pun mudah diterima sebagai “memang begitu”. Tebakan yang meleset memaksamu berhenti.') },
      { id: 'alat', title: 'Dekatkan laptopmu ke kenyataan', body:
        p('Sebagian jarak bisa dipangkas dengan persiapan. Simpan sekumpulan data uji yang sengaja dibuat berantakan: nama sangat panjang, pesanan lama, status menunggu. Pakai server uji yang pengaturannya sama dengan yang asli. Tulis tes otomatis untuk keadaan yang pernah meleset, supaya kamu tidak perlu mengingatnya lagi.',
          'Kalau kamu membutuhkan data yang mirip aslinya, samarkan identitas orang di dalamnya terlebih dahulu. Nomor telepon pelanggan tidak perlu ikut pulang di dalam laptop.') },
      { id: 'benar', title: 'Kapan laptop memang sudah cukup', body:
        p('Untuk skrip yang hanya kamu jalankan sendiri di laptop itu, percobaan di sana adalah percobaan di dunia nyata. Untuk perubahan teks atau tampilan sederhana, satu kali lihat di beberapa ukuran layar biasanya memadai.',
          'Di luar itu, pakailah laptop untuk menjawab pertanyaan yang memang sanggup dijawabnya: apakah gagasan ini bekerja? Pertanyaan “apakah ini aman?” membutuhkan saksi yang lebih banyak. Kabar yang jujur bisa berbunyi, “Jalan untuk sewa biasa. Untuk dua orang bersamaan belum kucoba.”') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w09-11-tiga-menit-menghitung-pemakai',
    title: 'Tiga Menit Menghitung Pemakai Sebelum Mengirim Perubahan',
    excerpt: 'Cari siapa saja yang memakai baris yang kamu ubah, tulis jumlahnya, lalu uji satu yang paling dekat dengan uang. Lengkap dengan perintah dan templatnya.',
    tags: ['Code review', 'Testing'],
    lead: 'Kamu baru mengubah satu baris dan ingin segera mengirimnya. Beri dirimu tiga menit. Di ujungnya, kata “kecil” akan punya angka, dan rekan yang membaca tahu harus melihat ke mana.',
    sections: [
      { id: 'kasus', title: 'Kasus yang akan kita kerjakan', body:
        p('Sebuah toko buku daring punya fungsi ' + c('hitungBerat') + '. Fungsi itu menjumlahkan berat semua buku dalam keranjang. Pembeli mengeluh ongkos kirim buku tipis terlalu mahal, dan kamu menemukan bahwa setiap buku dibulatkan ke 500 gram. Kamu mengubahnya agar memakai berat asli.',
          'Satu baris berubah. Percobaan di laptop bagus: ongkos kirim satu komik turun. Sekarang jalankan tiga menitnya.') },
      { id: 'cari', title: 'Menit pertama: cari semua pemakainya', body:
        p('Telusuri nama fungsi itu di seluruh proyek. Editor kode punya menu “cari semua rujukan”. Dari terminal, di dalam repositori git, kamu bisa memakai:') +
        pre('git grep -n "hitungBerat"') +
        p('Misalkan hasilnya seperti ini:') +
        pre('src/ongkir/tarif.ts:41\nsrc/keranjang/ringkasan.ts:18\nsrc/gudang/labelPaket.ts:27\nsrc/promo/gratisOngkir.ts:12\nsrc/berat/hitungBerat.ts:3\ntest/ongkir.test.ts:9') +
        p('Buang baris tempat fungsinya didefinisikan dan berkas pengujian. Tersisa empat pemakai. Kalau yang kamu ubah menulis ke basis data, ulangi pencarian dengan nama kolomnya, karena laporan sering membaca data tanpa memanggil fungsimu.') },
      { id: 'tulis', title: 'Menit kedua: tulis jumlah dan pertanyaannya', body:
        p('Untuk setiap pemakai, tulis satu kalimat: apa yang berubah baginya? Jangan membuka semuanya satu per satu sampai tuntas. Kamu sedang membuat peta.') +
        table(['Pemakai', 'Yang ikut berubah', 'Dekat dengan uang?'],
          ['Tarif ongkir', 'Harga turun, sesuai tujuan', 'Ya'],
          ['Ringkasan keranjang', 'Angka berat yang tampil', 'Tidak'],
          ['Label paket', 'Berat yang tertulis untuk kurir', 'Ya, bisa kena tagihan selisih'],
          ['Promo gratis ongkir', 'Batas berat maksimal 1 kg', 'Ya, lebih banyak yang lolos']) +
        p('Tabel ini baru saja memperlihatkan dua hal yang tidak terpikir di awal. Label paket memakai berat tanpa memperhitungkan kardus, yang sebelumnya tertutup oleh pembulatan. Promo gratis ongkir juga tiba-tiba berlaku untuk lebih banyak pesanan.') },
      { id: 'uji', title: 'Menit ketiga: uji satu yang paling berbahaya', body:
        p('Kamu tidak sempat menguji keempatnya dalam semenit, jadi pilih dengan sengaja. Ambil pemakai yang bila salah akan merugikan uang atau merusak data, dan yang belum kamu coba. Tarif ongkir sudah kamu lihat. Pilihan berikutnya adalah label paket.',
          'Buat satu pesanan berisi dua buku tipis, cetak labelnya, lalu baca beratnya. Tertulis 380 gram. Dengan kardus, paket itu sebenarnya mungkin 550 gram. Kalau kurir menimbang ulang, toko bisa ditagih selisihnya. Tiga menitmu baru saja berubah menjadi pertanyaan untuk bagian gudang: berapa gram yang perlu ditambahkan untuk kemasan?') },
      { id: 'pesan', title: 'Masukkan hasilnya ke keterangan perubahan', body:
        p('Peta di kepalamu akan hilang dalam sehari. Pindahkan ke tempat orang lain membacanya.') +
        anatomy('Keterangan perubahan yang bisa diperiksa', 'Empat kalimat, dan pembacanya tahu persis di mana harus curiga.',
          ['hitungBerat memakai berat asli, tanpa pembulatan 500 gram.', 'Menyebut perilaku yang berubah.'],
          ['Dipakai di 4 tempat: tarif, ringkasan, label, promo.', 'Memberi ukuran jangkauan.'],
          ['Sudah diuji: tarif dan label.', 'Membatasi arti kata “aman”.'],
          ['Belum: promo. Berat kardus menunggu jawaban gudang.', 'Menunjuk tempat yang perlu dilihat.']) },
      { id: 'aturan', title: 'Dua aturan pendek dan daftar akhirnya', body:
        p('Supaya tidak perlu berdebat setiap kali, sepakati batas sederhana. Contohnya: kalau pemakainya lebih dari tiga, minta satu orang lain membaca. Kalau sudah lewat jam kerja dan tidak ada yang sedang rusak, tunggu besok. Angka tiga hanya titik awal. Naikkan atau turunkan sesuai proyekmu.') +
        checks('Sebelum mengirim perubahan satu baris',
          'Nama fungsi atau query sudah dicari di seluruh proyek.',
          'Nama kolom ikut dicari kalau ada data yang ditulis.',
          'Jumlah pemakai tertulis di keterangan perubahan.',
          'Satu pemakai yang dekat dengan uang atau data sudah diuji.',
          'Yang belum diuji disebutkan dengan jelas.',
          'Lebih dari [3] pemakai: ada orang kedua yang membaca.') +
        p('Metode ini punya lubang. Pencarian teks tidak menemukan pemanggilan lewat nama yang disusun saat aplikasi berjalan, dan tidak menjangkau aplikasi lain yang memakai layananmu. Kalau proyekmu punya keduanya, tambahkan satu menit untuk bertanya kepada orang yang mengenalnya.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w09-12-perubahan-terkecil-akibat-terbesar',
    title: 'Perubahan Terkecil dengan Akibat Terbesar Milikmu',
    excerpt: 'Satu tanda baca, satu angka, satu syarat terbalik. Telusuri kembali perubahan kecil yang pernah merepotkanmu dan temukan pola yang bisa kamu jaga nanti.',
    tags: ['Refleksi', 'Perubahan kode'],
    lead: 'Hampir semua orang yang bekerja dengan sistem punya satu cerita tentang koma, angka nol, atau tanda seru yang salah tempat. Cerita itu biasanya berhenti di bagian lucunya, padahal pelajarannya ada beberapa langkah setelah itu.',
    sections: [
      { id: 'pilih', title: 'Pilih satu kejadian', body:
        p('Ingat satu perubahan yang butuh kurang dari lima menit untuk dibuat dan berjam-jam untuk dibereskan. Kalau tidak pernah menulis kode, carilah padanannya: rumus lembar kerja yang bergeser satu baris, harga di menu yang kelebihan nol, atau satu nomor rekening yang salah ketik di undangan patungan.',
          'Tuliskan bentuk perubahannya sepersis mungkin. “Mengganti tanda kurang dari menjadi lebih dari” jauh lebih berguna daripada “salah logika”. Makin persis bentuknya, makin mudah kamu mengenalinya saat bertemu lagi.') },
      { id: 'jejak', title: 'Susun jejak waktunya', body:
        p('Buat garis sederhana berisi empat titik. Perhatikan jarak antar titiknya, karena di sana biasanya ada kejutan.') +
        story('Empat titik yang perlu kamu isi', 'Contoh isian dari lembar nilai kursus. Ganti dengan kejadianmu.',
          { at: 'Dibuat', title: 'Perubahannya terjadi', text: 'Bobot ujian di lembar nilai diubah dari 0,4 menjadi 4.', tag: 'beberapa detik' },
          { at: 'Terasa', title: 'Orang pertama terkena', text: 'Rapor sementara menunjukkan semua peserta mendapat nilai sempurna.', mood: 'down' },
          { at: 'Diketahui', title: 'Ada yang melapor', text: 'Seorang peserta heran karena ia tidak ikut ujian.', tag: 'tiga hari' },
          { at: 'Ketemu', title: 'Penyebabnya jelas', text: 'Riwayat perubahan lembar dibuka, bukan ditebak.', mood: 'up' }) },
      { id: 'tanya', title: 'Lima pertanyaan', body:
        ol('Apa yang kamu katakan kepada orang lain, atau kepada dirimu sendiri, saat mengirim perubahan itu?',
          'Percobaan apa yang kamu lakukan sebelumnya, dan keadaan mana yang diwakilinya?',
          'Tempat mana yang rusak? Apakah kamu tahu tempat itu memakai hal yang kamu ubah?',
          'Siapa yang pertama kali tahu: kamu, rekanmu, atau orang yang memakai?',
          'Petunjuk apa yang akhirnya membawamu ke penyebabnya?') +
        p('Jawab dengan jujur dan tanpa memarahi diri. Kamu yang sekarang sudah tahu akhir ceritanya. Kamu yang dulu tidak, dan keputusannya mungkin masuk akal dengan apa yang ia lihat saat itu.') },
      { id: 'pola', title: 'Baca pola di balik jawabannya', body:
        table(['Yang kamu temukan', 'Yang perlu dijaga'],
          ['Kamu bilang “kecil” dan tidak ada yang bertanya', 'Sertakan jumlah pemakai agar orang punya bahan bertanya'],
          ['Tempat yang rusak sama sekali tidak kamu duga', 'Hubungan antar bagian perlu dicatat atau dicari sebelum mengubah'],
          ['Kamu sudah menduga, tetapi melewatinya', 'Masalahnya waktu atau lelah, pengetahuanmu cukup'],
          ['Pengguna yang memberi tahu', 'Tidak ada tanda bahaya yang sampai kepadamu lebih dulu'],
          ['Penyebabnya baru ketemu setelah lama menebak', 'Riwayat perubahan sulit dibaca atau tidak dibuka']) +
        p('Baris ketiga pantas mendapat perhatian khusus. Banyak orang menyimpulkan “aku harus lebih teliti”, padahal catatannya menunjukkan mereka sudah teliti dan sedang terburu-buru. Obat untuk dua keadaan itu berbeda. Yang satu butuh pengetahuan, yang lain butuh jeda.',
          'Lihat juga jarak antara “terasa” dan “diketahui”. Kalau jaraknya panjang, kerusakan berikutnya pun akan berumur panjang, apa pun penyebabnya. Memendekkan jarak itu melindungimu dari kesalahan yang belum pernah kamu bayangkan.') },
      { id: 'jangan', title: 'Kesimpulan yang perlu dihindari', body:
        p('Setelah mengenang kejadian semacam ini, orang mudah terlempar ke salah satu ujung. Ujung pertama: tidak mau lagi menyentuh kode lama. Akibatnya, kesalahan kecil dibiarkan menumpuk sampai menjadi besar. Ujung kedua: menganggapnya nasib buruk dan melanjutkan seperti biasa.',
          'Ada pula godaan membuat aturan untuk satu kejadian yang nyaris mustahil terulang. Kalau penyebabnya keyboard yang basah tersiram kopi, tidak perlu ada prosedur baru. Cukup lap mejanya.') },
      { id: 'langkah', title: 'Satu langkah dari sini', body:
        p('Pilih satu jenis perubahan yang mirip dengan kejadianmu, lalu pasang satu pengaman di tempat perubahan itu dibuat. Jangan taruh di dokumen yang harus diingat.') +
        ul('Untuk angka yang punya batas wajar, buat sistem menolak nilai di luar batas. Bobot nilai tidak mungkin lebih dari 1.',
          'Untuk syarat yang pernah terbalik, tulis satu tes yang memeriksa nilai tepat di batasnya.',
          'Untuk aturan yang dipakai banyak tempat, tulis komentar pendek di atasnya: siapa saja yang bergantung.') +
        quote('Kalimat yang bisa kamu lengkapi: “Dulu aku mengubah [apa] dan yang rusak adalah [bagian mana]. Sekarang, kalau seseorang mengulanginya, [pengaman] akan memberi tahu dalam [waktu].”') +
        p('Kalau kalimat itu sudah bisa kamu isi sampai kurung terakhir, cerita lucumu akhirnya punya penutup yang berguna.') },
    ],
  },
];
