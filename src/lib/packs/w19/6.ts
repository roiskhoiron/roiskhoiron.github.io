import { p, ul, ol, b, c, pre, table, vs, checks, story, chat, fig, node, arr, row, loop, receipt, iceberg, cycle, dots, range } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w19-31-melatih-jalan-mundur',
    title: 'Melatih Jalan Mundur Sebelum Kamu Membutuhkannya',
    excerpt: 'Sebagian besar waktu rollback habis untuk mengingat perintah. Pindahkan pekerjaan itu ke hari yang tenang, lalu tambahkan satu pertanyaan sebelum setiap rilis.',
    tags: ['Rollback', 'Rilis'],
    lead: 'Rabu pagi, tidak ada yang rusak, kopi masih panas. Inilah waktu terbaik untuk mengembalikan aplikasimu ke versi kemarin, justru karena tidak ada yang memintanya.',
    sections: [
      { id: 'mengingat', title: 'Ke mana perginya delapan menit itu', body:
        p('Misalkan kamu mengurus aplikasi jadwal donor darah. Suatu siang, pendonor yang sudah mendaftar ditolak di meja registrasi, dan tim sepakat kembali ke versi sebelumnya. Dari keputusan sampai versi lama berjalan, lewat delapan menit. Kalau delapan menit itu dibongkar, isinya kira-kira begini.') +
        receipt('Rincian satu rollback yang belum pernah dilatih', 'Angka contoh. Hampir semua barisnya adalah kegiatan mengingat dan mencari.', '8 menit',
          ['Mencari catatan perintahnya', '3 menit'],
          ['Memastikan nama versi terakhir yang sehat', '2 menit'],
          ['Meminta hak akses kepada rekan', '1 menit'],
          ['Memeriksa paketnya masih ada', '1 menit'],
          ['Menjalankan perintahnya', '1 menit']) +
        p('Server hanya bekerja pada baris terakhir. Tujuh menit lainnya adalah pertanyaan yang jawabannya tidak bergantung pada gangguan hari itu. Semuanya bisa dijawab Rabu pagi, sambil minum kopi, tanpa pendonor yang berdiri di depan meja.') },
      { id: 'latihan', title: 'Bentuk latihan yang paling sederhana', body:
        p('Pakai server uji. Naikkan versi terbaru, nyalakan penghitung waktu, lalu kembalikan. Tulis setiap langkahnya di satu halaman sambil berjalan. Sesudah itu minta orang lain mengulanginya dengan halaman itu sebagai satu-satunya bekal.',
          'Orang kedua inilah yang membuat latihannya berguna. Penulis halaman selalu mengisi celah dengan ingatannya sendiri tanpa sadar. Pembaca baru tidak punya ingatan itu, sehingga ia berhenti tepat di tempat yang kurang jelas.',
          'Hasilnya ada dua: halaman yang sudah terbukti bisa diikuti, dan satu angka. “Mundur butuh empat menit” adalah informasi yang bisa dipakai untuk mengambil keputusan. “Mundur kayaknya cepat” tidak.') },
      { id: 'pertanyaan', title: 'Satu pertanyaan sebelum rilis', body:
        p('Latihan menjaga jalannya tetap dikenal. Namun satu rilis bisa menutup jalan itu diam-diam, biasanya lewat perubahan data. Karena itu, sebelum menaikkan apa pun, tanyakan: ' + b('kalau ini gagal, bagaimana cara kembalinya?'),
          'Contohnya, kolom <em>golongan</em> yang berisi “A+” ingin dipecah menjadi dua kolom, golongan dan rhesus. Kalau kolom lama langsung dihapus, versi lama kehilangan bacaannya dan pintu mundur terkunci. Jawabannya adalah memecah rilisnya.') +
        fig('Perubahan data yang masih menyisakan pintu', 'Setiap kotak adalah rilis terpisah. Selama kolom lama masih diisi, versi sebelumnya tetap bisa dipakai.',
          row(node('Tambah', 'Dua kolom baru, kolom lama tetap ada'), arr(), node('Isi keduanya', 'Kode menulis ke kolom lama dan baru', true), arr(), node('Pindah baca', 'Kode membaca kolom baru'), arr(), node('Hapus', 'Kolom lama dibuang belakangan'))) +
        p('Cara ini lebih lambat dan sementara waktu membuat kode sedikit berantakan, karena data yang sama ditulis dua kali. Data lama juga harus disalin ke kolom baru sebelum pembacaannya dipindah. Itu harga untuk selalu punya jalan pulang.') },
      { id: 'batas', title: 'Kapan latihan ini tidak menolong', body:
        table(['Keadaan', 'Yang lebih masuk akal'],
          ['Alat kecil yang hanya dipakai timmu', 'Perbaiki sambil jalan, tidak perlu latihan khusus'],
          ['Layanan pihak lain sedang mati', 'Siapkan cara kerja tanpa layanan itu'],
          ['Data sudah telanjur salah', 'Hentikan kerusakannya, lalu betulkan datanya'],
          ['Aplikasi sudah terpasang di HP orang', 'Sakelar fitur yang bisa dimatikan dari server']) +
        p('Baris terakhir sering mengejutkan orang yang terbiasa dengan web. Kamu bisa menghentikan peredaran versi baru di toko aplikasi, tetapi HP yang sudah memperbarui akan tetap memakainya. Karena itu bagian yang berisiko sebaiknya bisa dimatikan dari jauh. Sakelarnya pun perlu dicoba, dengan alasan yang sama seperti perintah rollback.') },
      { id: 'temuan', title: 'Yang biasanya ditemukan pada percobaan pertama', body:
        p('Jangan heran kalau percobaan pertamamu gagal. Paket versi lama ternyata sudah dihapus otomatis setelah beberapa hari. Hak akses hanya dimiliki orang yang sudah pindah tim. Perintahnya benar, tetapi pengaturan yang berubah bersama rilis tidak ikut kembali, sehingga versi lama menyala dengan nilai yang salah.',
          'Setiap temuan seperti itu adalah gangguan panjang yang batal terjadi. Catat, betulkan satu per satu, lalu ulangi sampai satu putaran penuh berjalan tanpa bertanya kepada siapa pun. Kegagalan di hari Rabu hanya memakan waktumu. Kegagalan yang sama pada hari donor massal memakan waktu semua orang yang sudah meluangkan pagi dan datang dari jauh.') },
      { id: 'seberapa', title: 'Seberapa sering cukup?', body:
        p('Tidak ada angka yang berlaku untuk semua orang. Patokan yang masuk akal: ulangi setiap kali cara rilismu berubah, setiap ada orang baru yang ikut berjaga, dan setiap kali kamu tidak lagi yakin dengan jawabanmu. Kalau ketiganya tidak terjadi selama beberapa bulan, ulangi juga. Perintah yang benar tahun lalu bisa menunjuk ke server yang sudah tidak ada.',
          'Kalau kamu merilis beberapa kali seminggu, latihannya bisa ditumpangkan. Sekali waktu, setelah menaikkan versi ke server uji, mundurkan dulu lalu naikkan lagi. Tambahannya beberapa menit dan tidak perlu jadwal rapat.') },
      { id: 'hari-ini', title: 'Mulai dari satu kali', body:
        p('Kembalikan satu versi di server ujimu hari ini dan catat waktunya. Kalau kamu harus mencari perintahnya, berhentilah sebentar dan tulis perintah itu di tempat yang bisa dibuka orang lain. Kalau kamu belum punya server uji, tuliskan saja langkahnya di kertas dan tandai baris yang kamu tidak yakin. Baris bertanda itu sudah cukup sebagai pekerjaan pertama.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w19-32-petunjuk-di-tangan-orang-baru',
    title: 'Petunjukmu di Tangan Orang yang Belum Pernah Mencoba',
    excerpt: 'Kamu menulis langkah rollback dan yakin semuanya jelas. Lalu rekan yang belum pernah melakukannya membaca baris ketiga, dan alisnya naik. Apa yang kamu lakukan?',
    tags: ['Rollback', 'Dokumentasi'],
    lead: 'Mulutmu sudah terbuka untuk menjelaskan. Tahan. Kerutan di dahi orang yang sedang membaca petunjukmu adalah hal paling berharga yang akan kamu dapat pagi ini.',
    sections: [
      { id: 'momen', title: 'Baris ketiga', body:
        p('Kalian mengurus aplikasi persewaan alat kemah. Hari ini tidak ada pelanggan yang tertahan. Kamu meletakkan selembar petunjuk di meja rekanmu, isinya tujuh baris cara mengembalikan versi sebelumnya di server uji. Penghitung waktu menyala.',
          'Baris pertama lancar. Baris kedua lancar. Di baris ketiga tangannya berhenti.') +
        chat('Menit kedua', 'Pertanyaannya wajar. Jawaban yang benar adalah mencatatnya.',
          { who: 'Rekan', text: '“Pakai versi yang terakhir stabil.” Itu yang mana?' },
          { who: 'Kamu', text: 'Menurutmu, dari petunjuk itu, yang mana?', me: true },
          { who: 'Rekan', text: 'Ada dua versi bertanggal kemarin. Aku harus menebak.' },
          { who: 'Kamu', text: 'Oke, itu temuan pertama. Tulis di pinggir kertas.', me: true }) },
      { id: 'terjadi', title: 'Yang sebenarnya sedang diuji', body:
        p('Mudah sekali merasa bahwa rekanmu yang sedang dites. Ia pun mungkin merasa begitu, sehingga ia malu berhenti lama-lama. Luruskan sejak awal: yang sedang diuji adalah selembar kertas.',
          'Kamu menulis “versi yang terakhir stabil” karena kamu tahu versi mana itu. Pengetahuanmu mengisi bagian yang kosong, begitu mulus sampai kamu tidak melihat ada bagian yang kosong. Orang yang belum pernah melakukannya tidak bisa mengisi apa-apa, jadi ia menabrak setiap lubang yang kamu lompati.',
          'Pada malam gangguan sungguhan, orang yang memegang kertas itu mungkin orang yang sama. Bedanya, kamu tidak duduk di sebelahnya.',
          'Ada juga keuntungan untukmu. Petunjuk yang bisa diikuti siapa saja berarti teleponmu boleh mati saat kamu cuti. Setiap baris yang diperbaiki pagi ini memindahkan sedikit beban dari kepalamu ke kertas.') },
      { id: 'tanda', title: 'Tanda petunjuknya masih bergantung padamu', body:
        ul('Ada kata yang hanya punya arti di dalam tim, misalnya “server lama” atau “cara biasa”.',
          'Pembaca membuka percakapan lama untuk mencari kata sandi atau alamat.',
          'Setelah satu perintah dijalankan, ia bertanya, “ini memang begini?”',
          'Ia meloncati satu baris karena mengira baris itu tidak berlaku.',
          'Kamu ingin mengambil papan ketiknya.') +
        p('Tanda terakhir muncul di tubuhmu sendiri. Kalau tanganmu bergerak ke arah papan ketik, sebutkan dalam hati apa yang hendak kamu lakukan, lalu tulis itu sebagai langkah yang hilang.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama sebagai pengamat', body:
        story('Yang kamu kerjakan sambil diam', 'Contoh urutan. Tugasmu mengamati, mencatat, dan menjaga agar latihannya tetap di server uji.',
          { at: 'Menit 0', title: 'Pastikan tempatnya', text: 'Tunjukkan bersama bahwa yang terbuka adalah server uji.' },
          { at: 'Menit 1', title: 'Beri izin untuk bingung', text: 'Katakan bahwa setiap kebingungan adalah hasil.', mood: 'up' },
          { at: 'Menit 2', title: 'Balikkan pertanyaan', text: 'Minta ia menjawab dari kertas, lalu catat tebakannya.' },
          { at: 'Menit 5', title: 'Catat jam tiap henti', text: 'Henti terpanjang menunjukkan baris terburuk.' },
          { at: 'Menit 8', title: 'Bantu kalau buntu', text: 'Berikan jawabannya, tandai barisnya, lanjutkan.', tag: 'jangan lama' }) +
        p('Membiarkan orang buntu selama setengah jam tidak menambah pelajaran apa pun. Dua menit tanpa kemajuan sudah cukup membuktikan bahwa barisnya perlu ditulis ulang.') },
      { id: 'jebakan', title: 'Dua hal yang bisa merusak latihannya', body:
        p('Yang pertama adalah bantuan kecil. “Oh, itu maksudnya yang atas,” katamu, dan rekanmu melanjutkan dengan lega. Semua orang senang, dan satu lubang baru saja ditutup dengan suaramu, yang tidak akan ada di kertas. Kalau telanjur membantu, tidak apa-apa. Tandai barisnya seolah-olah ia gagal di sana.',
          'Yang kedua adalah penonton. Latihan yang disaksikan enam orang membuat pelaksana ingin terlihat cepat, sehingga ia menebak tanpa bertanya. Cukup kalian berdua. Hasilnya dibagikan sesudahnya, dan yang dibagikan adalah daftar baris yang diperbaiki, bukan nama orang yang berhenti.',
          'Satu hal lagi: jangan memilih orang yang paling berpengalaman sebagai pelaksana. Ia akan menyelesaikan semuanya dengan mulus, dan kertasmu tetap sejelek semula.') },
      { id: 'tulis-ulang', title: 'Baris yang sama, setelah diperbaiki', body:
        p('Petunjuk yang bisa diikuti orang baru biasanya menyebut tiga hal pada setiap langkah: apa yang dilakukan, di mana, dan seperti apa layar kalau berhasil.') +
        vs('Tiga baris dari kertas pertama', 'Ditulis dari ingatan', 'Ditulis untuk orang baru',
          ['Pakai versi yang terakhir stabil', 'Buka daftar rilis, pilih yang berlabel “sehat”'],
          ['Jalankan seperti biasa', 'Salin perintah di bawah, ganti nomor versinya'],
          ['Cek apakah sudah oke', 'Sewa satu tenda di akun uji sampai muncul nomor pesanan']) +
        p('Perhatikan bahwa baris pertama juga mengubah cara kerja tim. Supaya petunjuknya benar, seseorang harus mulai memberi label “sehat” pada rilis yang sudah berjalan baik. Latihan sering menghasilkan perbaikan yang letaknya di luar kertas.') },
      { id: 'sesudah', title: 'Sebelum kalian bubar', body:
        p('Perbaiki petunjuknya saat itu juga, bersama orang yang tadi kebingungan. Ia masih ingat persis apa yang membuatnya berhenti, dan ingatan itu hilang sebelum makan siang.',
          'Minta juga ia yang mengetik perubahannya. Kalimat yang ditulis oleh orang yang baru saja bingung biasanya lebih jelas daripada kalimat orang yang sudah terlalu paham. Lalu berterima kasihlah untuk kerutan di baris ketiga tadi.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w19-33-saat-tegang-orang-kembali-ke-kebiasaan',
    title: 'Saat Tegang, Orang Kembali ke Hal yang Pernah Dilakukan',
    excerpt: 'Gangguan tidak membuat siapa pun lebih pintar. Yang keluar saat tegang adalah kebiasaan, dan itulah alasan jalan mundur harus dibuat pada hari yang tenang.',
    tags: ['Kebiasaan kerja', 'Rollback'],
    lead: 'Sekolah melatih murid berjalan ke lapangan saat alarm berbunyi. Semua anak sudah tahu letak lapangannya. Yang dilatih adalah kaki mereka, supaya bergerak tanpa menunggu diskusi.',
    sections: [
      { id: 'prinsip', title: 'Pengetahuan dan kebiasaan disimpan berbeda', body:
        p('Kamu mungkin bisa menjelaskan rollback dengan baik di depan kelas. Kamu tahu apa artinya, kapan dipakai, dan kenapa penting. Lalu suatu sore pemesanan lapangan futsal macet, enam orang menatapmu, dan kamu tidak ingat apakah perintahnya diawali nama layanan atau nomor versi.',
          'Itu bukan kebodohan. Di bawah tekanan, perhatian menyempit ke hal yang terasa paling mengancam. Sisa ruang untuk merangkai langkah baru tinggal sedikit. Yang masih lancar adalah hal yang pernah tanganmu lakukan, karena hal itu tidak perlu dirangkai lagi.',
          'Jadi rencana yang hanya pernah dibaca akan terasa asing justru saat dibutuhkan. ' + b('Jalan mundur dibuat pada hari tenang dan hanya dipakai pada hari sibuk.')) },
      { id: 'pindah', title: 'Latihan memindahkan kebingungan', body:
        p('Orang yang pertama kali mengembalikan versi pasti bingung. Kebingungan itu tidak bisa dihapus. Yang bisa kamu pilih adalah kapan ia terjadi dan siapa yang ikut menanggungnya.') +
        range('Waktu untuk mundur satu versi', 'Angka contoh, untuk membandingkan bentuknya. Ukur milikmu sendiri.', 'menit', 40,
          { name: 'Pertama kali, saat gangguan', from: 12, to: 40, note: 'pelanggan ikut menunggu' },
          { name: 'Pertama kali, saat latihan', from: 12, to: 30, note: 'tidak ada yang menunggu' },
          { name: 'Kali berikutnya, saat gangguan', from: 4, to: 9, note: 'langkahnya sudah dikenal' }) +
        p('Lihat bahwa rentangnya ikut menyempit. Itu manfaat yang jarang disebut. Kalau mundur bisa makan waktu antara 12 dan 40 menit, sulit memutuskan apakah sebaiknya mundur. Kalau kamu tahu biasanya di bawah sepuluh menit, keputusannya jauh lebih ringan, dan kamu bisa menyebut perkiraan yang jujur kepada orang di lapangan.') },
      { id: 'lain', title: 'Prinsip yang sama di dapur dan di jalan', body:
        p('Orang yang belajar menyetir diminta mengerem mendadak di lapangan kosong. Instrukturnya tidak sedang mengajarkan letak pedal rem. Ia ingin kaki murid pernah merasakan seberapa keras harus menekan.',
          'Di dapur, tukang masak yang baik tahu tangannya akan mencari tutup panci ketika minyak menyala. Ia menaruh tutup itu di tempat yang sama setiap hari. Ini bagian kedua dari prinsipnya: selain melatih tangan, atur tempatnya supaya gerakan yang benar menjadi gerakan yang paling mudah.',
          'Untuk aplikasi, artinya perintah mundur disimpan di tempat yang pertama kali dibuka orang saat gangguan. Mungkin di pesan yang disematkan pada kanal tim. Dokumen bagus di folder ketujuh kalah oleh catatan jelek yang terlihat.') },
      { id: 'takut', title: 'Rasa takut juga ikut berkurang', body:
        p('Ada alasan lain orang menunda rollback, dan jarang diakui: mereka takut memperburuk keadaan. Perintah yang belum pernah dijalankan terasa seperti tombol merah di film. Maka orang memilih kegiatan yang terasa lebih aman, yaitu membaca kode sedikit lagi, sementara pemain futsal di luar menunggu lapangannya.',
          'Setelah kamu pernah mengembalikan versi tiga kali dan melihat hasilnya selalu sama, tombol merah itu berubah menjadi tombol biasa. Kamu bisa mengusulkan mundur pada menit kelima tanpa suara bergetar. Keberanian semacam ini sulit dibangun dengan nasihat. Ia muncul dari pengalaman kecil yang membosankan.') },
      { id: 'lingkaran', title: 'Latihan yang tidak menguap', body:
        p('Satu kali latihan lebih baik daripada tidak sama sekali, tetapi pengaruhnya memudar dan sistemnya terus berubah. Supaya bertahan, bentuknya perlu berputar.') +
        cycle('Putaran kecil jalan mundur', 'Setiap putaran memperbaiki catatannya, bukan hanya mengulang gerakannya.', 'Tetap dikenal',
          ['Coba', 'kembalikan satu versi di server uji.'],
          ['Ukur', 'catat berapa lama dan di mana berhenti.'],
          ['Perbaiki', 'ubah catatan atau alatnya hari itu juga.'],
          ['Ganti orang', 'putaran berikutnya dipegang orang lain.']) +
        p('Langkah ketiga sering menghasilkan pertanyaan yang lebih baik: kenapa langkah ini harus dilakukan manusia? Kalau lima perintah selalu dijalankan berurutan, jadikan satu skrip. Semakin sedikit yang harus diingat, semakin sedikit yang perlu dilatih.') },
      { id: 'batas', title: 'Di mana prinsip ini berhenti berlaku', body:
        p('Kebiasaan juga bisa menyesatkan. Tim yang selalu mundur setiap ada gangguan akan mundur pula ketika penyebabnya adalah layanan pembayaran pihak lain, dan kehilangan sepuluh menit tanpa hasil. Karena itu latihannya perlu memuat pertanyaan pembuka: apakah gangguan ini datang bersama rilis?',
          'Latihan pun tidak bisa meliputi semua kemungkinan. Akan ada gangguan yang tidak mirip dengan apa pun yang pernah dicoba. Di sana, manfaat latihan bersifat tidak langsung. Karena langkah-langkah dasarnya sudah lancar, pikiranmu punya ruang untuk memikirkan bagian yang benar-benar baru.',
          'Ada juga latihan yang terlalu rapi. Kalau server ujinya selalu bersih dan datanya cuma sepuluh baris, tanganmu belajar keadaan yang tidak akan pernah kamu temui.') },
      { id: 'coba', title: 'Uji pada dirimu', body:
        p('Pilih satu tindakan darurat di aplikasimu: mundur versi, mematikan fitur, atau mengalihkan ke pencatatan manual. Tanyakan kapan terakhir kali tanganmu melakukannya. Kalau jawabannya “belum pernah, tapi aku tahu caranya”, kamu baru punya pengetahuannya. Jadwalkan setengah jam dalam beberapa hari ini untuk mengubahnya menjadi sesuatu yang pernah kamu lakukan.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w19-34-punya-cadangan-pasti-bisa-kembali',
    title: 'Mitos: Ada Cadangan, Jadi Pasti Bisa Kembali',
    excerpt: 'Berkas cadangan tersimpan rapi setiap malam dan versi lama masih ada. Belum ada yang membuktikan keduanya bisa dipakai lagi. Begini cara mengubah harapan jadi bukti.',
    tags: ['Cadangan data', 'Rollback'],
    lead: 'Di laci hampir setiap rumah ada kunci cadangan yang tidak pernah dicoba. Semua orang tenang karena kuncinya ada, sampai suatu malam seseorang memasukkannya ke lubang dan kunci itu tidak mau berputar.',
    sections: [
      { id: 'masuk-akal', title: 'Kenapa rasanya aman', body:
        p('Kamu mengelola aplikasi iuran sebuah bank sampah. Setiap malam pukul dua, basis datanya disalin ke tempat lain. Setiap pagi ada pesan otomatis: “Cadangan berhasil.” Paket versi lama juga masih tersimpan. Wajar kalau kamu menjawab “aman” ketika ada yang bertanya.',
          'Pesan itu memang jujur. Pesan yang sama datang setiap pagi selama setahun, dan pengulangan itu ikut menambah rasa yakin. Hanya saja, yang ia laporkan adalah keberhasilan menyimpan. Tidak ada satu pun pesan yang melaporkan keberhasilan memulihkan, karena belum pernah ada yang melakukannya. Diamnya sisi yang satu lagi mudah terdengar seperti kabar baik.') },
      { id: 'lubang', title: 'Yang bisa salah di antara “ada” dan “bisa dipakai”', body:
        iceberg('Pesan pukul dua pagi', 'Semua yang ada di bawah air baru terlihat ketika seseorang mencoba memulihkan.', 'Cadangan berhasil',
          'Berkasnya kosong atau terpotong', 'Kunci pembukanya hilang bersama server lama', 'Satu tabel tidak ikut disalin', 'Foto bukti setor tersimpan di tempat lain', 'Memulihkannya butuh enam jam') +
        p('Tidak ada yang aneh dari daftar itu. Perintah penyalinan bisa berakhir tanpa galat walaupun tabel yang baru dibuat bulan lalu tidak termasuk. Berkas terenkripsi tidak berguna kalau kuncinya hanya ada di mesin yang rusak.',
          'Untuk versi aplikasi, lubangnya serupa. Paket bulan lalu mungkin masih ada, tetapi ia mengharapkan bentuk data bulan lalu. Dijalankan dengan data hari ini, ia bisa gagal di layar pertama.') },
      { id: 'dua-hal', title: 'Versi lama dan data lama adalah dua jalan', body:
        p('Kata “kembali” menutupi perbedaan yang mahal. Mengembalikan versi berarti memakai kode lama dengan data yang sekarang. Memulihkan cadangan berarti memakai data lama, dan itu membuang semua yang tercatat sesudahnya.') +
        table(['', 'Mengembalikan versi', 'Memulihkan cadangan'],
          ['Yang mundur', 'Kodenya', 'Datanya'],
          ['Setoran pagi ini', 'Tetap ada', 'Hilang, kecuali dicatat di tempat lain'],
          ['Lama prosesnya', 'Biasanya menit', 'Tergantung besar data, bisa berjam-jam'],
          ['Cocok untuk', 'Rilis yang bermasalah', 'Data yang terhapus atau rusak']) +
        p('Orang yang menganggap keduanya sama bisa memulihkan cadangan pukul dua pagi untuk mengatasi tombol yang rusak, lalu menghapus setoran sepagian warga. Tombolnya mungkin sembuh. Kepercayaan warganya belum tentu.') },
      { id: 'bukti', title: 'Yang bisa dipercaya', body:
        p(b('Cadangan baru layak dipercaya setelah pernah dipulihkan') + ', dan rollback baru layak dipercaya setelah pernah dijalankan. Syaratnya ada tiga: dicoba di tempat terpisah, dilakukan dari petunjuk tertulis, dan hasilnya diperiksa memakai pertanyaan yang jawabannya sudah kamu ketahui.',
          'Syarat ketiga sering dilewatkan. Basis data yang berhasil dibuka belum tentu isinya lengkap. Pilih beberapa fakta dari sumber lain, misalnya saldo tiga warga di buku catatan pengurus, lalu cocokkan.') +
        dots('Seberapa kuat bukti yang kamu punya', 'Titik menunjukkan perbandingan kasar, bukan hasil pengukuran.',
          ['Pesan “cadangan berhasil”', 1, 'berkasnya pernah ditulis'],
          ['Ukuran berkas masuk akal', 2, 'isinya mungkin ada'],
          ['Bisa dibuka di server lain', 3, 'tidak rusak'],
          ['Isinya cocok dengan catatan lain', 4, 'datanya lengkap'],
          ['Orang lain bisa mengulanginya', 5, 'tidak bergantung padamu']) },
      { id: 'harga', title: 'Harga dari ketenangan yang belum diuji', body:
        p('Keyakinan bahwa cadangan pasti bisa dipakai ikut memengaruhi keputusan lain. Kamu jadi berani menjalankan perubahan besar pada malam hari tanpa menyiapkan cara membatalkannya. Kamu menunda pembahasan soal data yang disimpan ganda. Kamu berkata “tenang, ada cadangan” kepada pengurus bank sampah, dan mereka berhenti menyimpan buku catatannya.',
          'Hal terakhir itu yang paling mahal. Selama buku masih ditulis, ada sumber kedua. Begitu semua orang bersandar pada satu cadangan yang belum pernah dibuka, kegagalannya tidak lagi punya penahan. Jadi sebelum meyakinkan orang lain, pastikan kamu sendiri pernah melihat datanya hidup kembali.') },
      { id: 'benar', title: 'Kapan mitos ini boleh dibiarkan', body:
        p('Kalau datanya bisa dibuat ulang dengan mudah, seperti hasil hitungan dari sumber lain, bukti di tingkat dua mungkin cukup. Layanan basis data terkelola juga sering menyediakan pemulihan otomatis yang jauh lebih matang daripada skrip buatan sendiri. Meski begitu, kamu tetap perlu tahu tombolnya di mana, berapa lama prosesnya, dan sejauh mana ke belakang kamu bisa kembali. Baca dokumentasi layananmu untuk tiga hal itu.',
          'Untuk catatan uang, kesehatan, atau apa pun yang tidak bisa ditanyakan ulang kepada orangnya, jangan berhenti sebelum tingkat empat.') },
      { id: 'coba', title: 'Percobaan pertama yang aman', body:
        ol('Buat basis data kosong di komputermu atau di server terpisah.',
          'Pulihkan cadangan tadi malam ke sana. ' + b('Periksa dua kali bahwa tujuannya bukan server yang dipakai orang.'),
          'Hitung jumlah baris di tabel terpenting dan cocokkan tiga data dengan sumber lain.',
          'Catat jam mulai dan jam selesai.',
          'Hapus salinannya setelah selesai, karena isinya data orang sungguhan.') +
        p('Kalau berhenti di langkah kedua, kamu baru saja menemukan kunci yang tidak mau berputar, pada siang hari, dengan pintu rumah masih terbuka.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w19-35-setengah-jam-kembali-ke-versi-lama',
    title: 'Setengah Jam Berlatih Kembali ke Versi Lama',
    excerpt: 'Satu latihan lengkap dari menyiapkan server uji sampai catatan yang sudah diperbaiki, dengan contoh perintah, pembagian menit, dan lembar yang bisa dicentang.',
    tags: ['Rollback', 'Latihan'],
    lead: 'Pesan di kalender: “Latihan mundur, 10.00 sampai 10.30, dua orang.” Tidak ada presentasi. Yang dibutuhkan hanya server uji, catatan apa adanya, dan jam.',
    sections: [
      { id: 'siap', title: 'Yang disiapkan sehari sebelumnya', body:
        p('Contoh di sini memakai aplikasi pemesanan ruang rapat di gedung perkantoran. Aplikasinya berjalan di Kubernetes, sebab perintah mundurnya singkat dan mudah ditunjukkan. Kalau sistemmu lain, ganti perintahnya. Urutan latihannya tetap sama.') +
        ul('Server uji yang terpisah, berisi data tiruan dengan jumlah yang masuk akal.',
          'Dua versi yang bisa dijalankan: yang terbaru dan yang sebelumnya.',
          'Catatan rollback yang ada sekarang, sejelek apa pun.',
          'Dua orang: satu pelaksana yang belum pernah melakukannya, satu pencatat.') +
        p('Jangan merapikan catatannya dulu. Kamu ingin tahu apa yang akan terjadi kalau gangguannya datang malam ini, dengan catatan yang ada malam ini.') },
      { id: 'jalan', title: 'Tiga puluh menit, dibagi', body:
        story('Dari 10.00 sampai 10.30', 'Pembagian contoh. Sepuluh menit terakhir jangan dikorbankan, karena di sanalah hasilnya dibuat.',
          { at: '10.00', title: 'Pastikan tempat', text: 'Pelaksana menyebut keras-keras nama server yang sedang terbuka.' },
          { at: '10.03', title: 'Naikkan versi baru', text: 'Buat satu pemesanan supaya ada data yang ditulis versi baru.' },
          { at: '10.08', title: 'Nyalakan jam, mundur', text: 'Pelaksana hanya memakai catatan. Pencatat diam.', tag: 'inti' },
          { at: '10.15', title: 'Buktikan', text: 'Buka pemesanan tadi dengan versi lama, lalu buat satu lagi.' },
          { at: '10.20', title: 'Perbaiki catatan', text: 'Setiap tanda tanya diubah menjadi kalimat.', mood: 'up' }) +
        p('Pemesanan pada 10.03 punya tujuan khusus. Tanpa itu, versi lama hanya bertemu data lama, dan latihanmu melewatkan bagian yang paling sering bermasalah: versi lama yang harus membaca data buatan versi baru.') },
      { id: 'perintah', title: 'Catatan sebelum dan sesudah', body:
        p('Catatan awalnya cuma satu baris: “rollback deployment pakai kubectl”. Pelaksana berhenti empat kali. Setelah latihan, catatannya menjadi seperti ini.') +
        pre(`# 1. Pastikan sasarannya benar. Harus tertulis: uji
kubectl config current-context

# 2. Lihat riwayat versi
kubectl rollout history deployment/ruang-rapat

# 3. Kembali ke nomor yang terakhir sehat (contoh: 41)
kubectl rollout undo deployment/ruang-rapat --to-revision=41

# 4. Tunggu sampai selesai
kubectl rollout status deployment/ruang-rapat

# 5. Pesan satu ruang dengan akun uji. Harus muncul nomor pesanan.`) +
        p('Baris pertama lahir dari pertanyaan pelaksana, “ini servernya yang mana?” Baris kelima lahir karena ia mengira pekerjaannya sudah selesai ketika langkah empat berhasil.',
          'Ada satu jebakan yang layak ditulis di bawahnya. Perintah itu mengembalikan rancangan deployment, sedangkan isi ConfigMap dan Secret yang diubah terpisah tidak ikut kembali. Kalau rilismu mengubah pengaturan, tulis juga cara mengembalikannya.') },
      { id: 'pencatat', title: 'Pekerjaan pencatat', body:
        p('Peran pencatat terlihat ringan, padahal separuh hasil latihan bergantung padanya. Ia menulis jam setiap kali tangan pelaksana berhenti lebih dari beberapa detik, dan menulis kata-kata yang diucapkan saat itu. “10.09, mencari nama versi, buka percakapan bulan lalu.” Kalimat mentah seperti ini lebih berguna daripada kesimpulan “bagian versi kurang jelas”.',
          'Ia juga menjaga satu aturan: jawaban lisan tidak boleh keluar sebelum barisnya ditandai. Kalau pelaksana sungguh buntu selama dua menit, pencatat memberi jawabannya, menandai baris itu sebagai gagal, dan latihan berlanjut.',
          'Hentikan jam pada saat pemesanan percobaan berhasil dibuka, dan jangan menghentikannya ketika perintah selesai. Selisih antara keduanya sering kali beberapa menit, dan angka itulah yang nanti dirasakan orang yang menunggu.') },
      { id: 'tanda-tanya', title: 'Mengolah tanda tanya', body:
        p('Pencatat pulang membawa daftar henti. Setiap henti punya jenis, dan jenisnya menentukan perbaikannya.') +
        table(['Pelaksana bertanya', 'Jenisnya', 'Perbaikan'],
          ['“Nomor versi yang sehat yang mana?”', 'Informasi tidak ada', 'Tandai versi sehat setiap habis rilis'],
          ['“Aku tidak punya izin”', 'Akses', 'Beri izin hari ini, coba ulang'],
          ['“Ini sudah selesai atau belum?”', 'Tidak ada tanda berhasil', 'Tulis hasil yang diharapkan'],
          ['“Kenapa harus lima langkah?”', 'Terlalu panjang', 'Gabungkan menjadi satu skrip']) +
        p('Kerjakan perbaikan catatan dalam sepuluh menit terakhir. Perbaikan yang lebih besar, seperti skrip atau hak akses, masuk daftar kerja dengan nama dan tanggal.') },
      { id: 'lembar', title: 'Lembar latihan', body:
        checks('Selesai kalau semua tercentang',
          'Nama server uji diucapkan sebelum perintah pertama.',
          'Versi baru sempat menulis data sebelum dikembalikan.',
          'Pelaksana hanya memakai catatan tertulis.',
          'Lama mundur tercatat dalam menit.',
          'Versi lama terbukti bisa membaca data dari versi baru.',
          'Catatan sudah diperbaiki sebelum pukul 10.30.',
          'Pelaksana latihan berikutnya sudah ditunjuk.') },
      { id: 'batas', title: 'Kalau waktumu lebih sedikit', body:
        p('Belum punya server uji? Lakukan latihan lisan sepuluh menit. Bacakan catatan baris demi baris, dan minta rekanmu menunjukkan di layar tombol atau perintah mana yang akan ia pakai, tanpa menekannya. Banyak lubang sudah ketahuan di sini.',
          'Perlu diingat, latihan lisan tidak bisa menemukan paket yang hilang atau data yang tidak terbaca. Server uji pun tidak sama persis dengan server asli: datanya lebih sedikit dan pemakainya cuma kalian. Anggap angka yang kamu dapat sebagai batas bawah. Kalau di sana mundur butuh ' + c('7 menit') + ', jangan menjanjikan lima menit kepada siapa pun.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w19-36-berapa-menit-jalan-mundurmu',
    title: 'Berapa Menit Jalan Mundurmu, dan Siapa yang Bisa?',
    excerpt: 'Dua pertanyaan pendek yang jawabannya sering cuma perkiraan. Telusuri dari mana angkamu berasal, siapa yang bisa menjalankannya, dan apa langkah berikutnya.',
    tags: ['Refleksi', 'Rollback'],
    lead: 'Tulis satu angka sekarang juga: kalau rilis hari ini gagal, berapa menit sampai aplikasimu kembali seperti semula? Jangan diperbaiki dulu. Kita akan memeriksa dari mana angka itu datang.',
    sections: [
      { id: 'asal', title: 'Dari mana angkamu berasal?', body:
        p('Kebanyakan orang menulis angka yang enak didengar, sekitar lima menit. Angkanya bisa saja benar. Yang ingin kamu ketahui adalah seberapa jauh kamu boleh bersandar padanya.') +
        table(['Asal angkamu', 'Artinya'],
          ['Pernah diukur bulan ini', 'Bisa dipakai untuk mengambil keputusan'],
          ['Pernah dilakukan, tahun lalu', 'Petunjuk yang baik, perlu diuji lagi'],
          ['Dikira-kira dari lama rilis', 'Hanya bagian menjalankan, belum bagian mencari'],
          ['Terasa masuk akal', 'Sebuah harapan yang kebetulan berbentuk angka']) +
        p('Kalau jawabanmu ada di dua baris terbawah, jangan buru-buru merasa buruk. Banyak tim yang bekerja baik belum pernah mengukurnya, karena tidak pernah ada yang menanyakannya. Simpan dulu angkanya. Di akhir halaman ini kamu akan tahu apakah ia perlu diganti.') },
      { id: 'mulai', title: 'Kapan jammu mulai berjalan?', body:
        p('Periksa sekali lagi apa yang kamu hitung. Banyak orang menghitung sejak perintah dijalankan sampai server menyala. Pembeli tiket kebun binatang yang tertahan di loket menghitung sejak tiketnya ditolak sampai ia bisa masuk.') +
        fig('Dua cara menghitung peristiwa yang sama', 'Bagian yang biasanya diukur hanya satu kotak di tengah.',
          row(node('Menyadari', 'Ada yang melapor'), arr(), node('Memutuskan', 'Siapa yang boleh bilang mundur?'), arr(), node('Menjalankan', 'Yang biasanya dihitung', true), arr(), node('Membuktikan', 'Satu orang berhasil masuk')),
          loop('Kalau pembuktiannya gagal, jamnya masih berjalan')) +
        p('Beri perkiraan untuk tiap kotak. Kotak mana yang terbesar? Untuk banyak tim jawabannya “memutuskan”, dan tidak ada alat yang bisa mempercepat itu. Kesepakatan tentang siapa yang berwenang bisa.') },
      { id: 'siapa', title: 'Siapa lagi yang bisa?', body:
        p('Sekarang tulis nama orang yang bisa menjalankan rollback tanpa menelepon siapa pun. Hitung jujur: ia punya izinnya, tahu di mana catatannya, dan pernah melakukannya.') +
        ul(b('Tidak ada nama.') + ' Maka angkamu tadi belum berlaku. Mulailah dengan satu orang, yaitu kamu, dan satu percobaan di server uji.',
          b('Satu nama.') + ' Bayangkan orang itu sedang di kereta tanpa sinyal. Apa yang terjadi pada menit pertama? Jawabannya biasanya “kami menunggu”.',
          b('Satu nama, dan itu kamu.') + ' Rasanya menyenangkan dibutuhkan. Harganya, kamu tidak pernah benar-benar libur.',
          b('Dua nama atau lebih.') + ' Tanyakan kapan nama kedua terakhir mencobanya. Kemampuan yang tidak dipakai ikut berkarat.') },
      { id: 'dengar', title: 'Tanyakan pertanyaan yang sama kepada rekanmu', body:
        p('Lakukan ini sebelum memperlihatkan angkamu. Perbedaan jawaban sering lebih menarik daripada jawabannya.') +
        chat('Dua angka untuk satu sistem', 'Selisihnya bukan soal siapa yang benar. Keduanya menghitung hal yang berbeda.',
          { who: 'Kamu', text: 'Kalau rilis sore ini gagal, berapa lama kita bisa mundur?', me: true },
          { who: 'Rekan', text: 'Setengah jam, paling cepat.' },
          { who: 'Kamu', text: 'Aku nulis lima menit. Kamu ngitung apa?', me: true },
          { who: 'Rekan', text: 'Nunggu kamu balik ke meja. Aku nggak punya aksesnya.' }) +
        p('Percakapan sependek itu bisa membuka masalah yang tidak akan muncul di dasbor mana pun. Kalau kamu bekerja sendirian, tanyakan kepada dirimu versi yang sedang demam dan hanya memegang HP.') },
      { id: 'syarat', title: 'Kapan angkamu tidak berlaku?', body:
        p('Angka yang baik pun punya syarat. Coba lengkapi kalimat ini: “Kami bisa mundur dalam sekian menit, asalkan...” Mungkin asalkan rilisnya tidak mengubah data. Asalkan hanya satu layanan yang naik. Asalkan jam kerja, karena malam hari tidak ada yang memegang akses.',
          'Setiap kata “asalkan” menunjukkan satu keadaan tanpa jalan mundur. Kamu tidak harus menutup semuanya. Yang perlu kamu lakukan adalah mengenali rilis mana yang masuk ke keadaan itu, lalu memperlakukannya berbeda: dinaikkan pada pagi hari, sedikit demi sedikit, dengan orang yang siap di tempat.',
          'Kalau daftar syaratmu kosong, periksa ulang. Biasanya itu berarti syaratnya belum pernah dipikirkan.') },
      { id: 'cukup', title: 'Apakah angkanya cukup kecil?', body:
        p('Tidak semua aplikasi harus kembali dalam lima menit. Bandingkan angkamu dengan kesabaran orang yang memakainya. Loket kebun binatang pada hari libur mungkin hanya sanggup mencatat manual selama seperempat jam. Laporan bulanan yang macet bisa menunggu sampai besok tanpa ada yang rugi.',
          'Jadi pertanyaan terakhirnya: apakah jalan mundurmu selesai sebelum jalan darurat kehabisan tenaga? Kalau ya, berhentilah memperbaiki angka itu dan kerjakan hal lain. Kalau tidak, kamu tahu berapa menit yang harus dipangkas dan dari kotak mana.') },
      { id: 'langkah', title: 'Satu langkah, sesuai jawabanmu', body:
        vs('Yang kosong dan yang dikerjakan', 'Kalau yang kamu temukan', 'Kerjakan pekan ini',
          ['Angkanya cuma kiraan', 'Ukur sekali di server uji'],
          ['Hanya satu orang yang bisa', 'Beri akses dan satu latihan untuk orang kedua'],
          ['Lama di keputusan', 'Tulis siapa yang boleh memutuskan'],
          ['Lama di pembuktian', 'Simpan nomor satu petugas yang bisa mencoba']) +
        p('Pilih satu baris saja. Setelah selesai, coret angka yang kamu tulis di awal dan ganti dengan yang baru, lengkap dengan tanggal pengukurannya. Tanggal itu akan mengingatkanmu kapan angkanya mulai basi.') },
    ],
  },
];
