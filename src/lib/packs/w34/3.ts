import { p, ul, ol, b, quote, table, vs, checks, story, chat, receipt, dots, halve, screens, anatomy, quad } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w34-13-waktu-luang-yang-tidak-pernah-tiba',
    title: 'Waktu Luang yang Selalu Ada di Bulan Berikutnya',
    excerpt: 'Bulan sepi yang kamu tunggu ternyata punya kesibukannya sendiri. Mari lihat ke mana perginya waktu kosong dan apa yang bisa menggantikannya.',
    tags: ['Perencanaan', 'Utang teknis'],
    lead: 'Dari kejauhan, setiap bulan yang belum tiba terlihat lapang. Begitu didekati, ia sudah penuh oleh hal yang tidak bisa kamu lihat dari tempatmu berdiri sekarang.',
    sections: [
      { id: 'sepi', title: 'Bulan sepi yang ternyata ramai', body:
        p('Aplikasi pemesanan travel antarkota punya musim yang jelas. Lebaran ramai, libur sekolah ramai, sisanya tenang. Maka ketika tim ingin membereskan kode jadwal keberangkatan, mereka menunjuk September. Tidak ada libur, tidak ada lonjakan, tidak ada yang akan mengganggu.',
          'Lalu seseorang membuka catatan September tahun lalu. Ternyata isinya padat: pengembalian dana sisa libur, rute baru yang dibuka justru karena sedang sepi, audit tahunan, dan dua orang yang cuti karena mereka juga memilih bulan tenang.') +
        receipt('Isi September yang “kosong”', 'Contoh. Setiap baris masuk akal kalau dilihat sendiri-sendiri.', 'Tidak tersisa satu minggu utuh',
          ['Sisa musim ramai', 'pengembalian dana'], ['Persiapan musim berikut', 'rute dan tarif baru'], ['Urusan yang ditahan', 'audit dan laporan'], ['Orang yang beristirahat', 'dua cuti']) +
        p('Tidak seorang pun berbohong ketika menyebut September sebagai bulan tenang. Penumpangnya memang sedikit. Yang terlewat adalah bahwa sepi bagi penumpang tidak sama dengan sepi bagi orang yang mengurus aplikasinya.') },
      { id: 'sebab', title: 'Kenapa waktu kosong selalu terisi', body:
        p('Ada tiga sebab yang bisa kamu temukan hampir di tim mana pun.',
          b('Pekerjaan lain juga menunggu bulan yang sama.') + ' Kamu hanya tahu antreanmu sendiri. Bagian keuangan, operasional, dan rekan setim masing-masing menyimpan sesuatu untuk September.',
          b('Masa sepi adalah masa persiapan.') + ' Bagi bisnisnya, waktu tenang adalah saat terbaik untuk menyiapkan musim ramai. Permintaan fitur justru sering lahir di sana.',
          b('Kekosongan terlihat sebagai tempat.') + ' Begitu ada minggu tanpa tenggat, tiket lama yang tertunda langsung masuk. Tiket itu punya nama dan peminta, sedangkan perapian tidak.') },
      { id: 'wajar', title: 'Tidak ada yang perlu disalahkan', body:
        p('Mudah sekali mencari pelakunya. Padahal kalau kamu yang bertanggung jawab atas travel itu, kamu juga akan memakai September untuk menyiapkan rute akhir tahun. Penumpang butuh jadwal, sopir butuh kepastian, dan kantor cabang butuh tarif.',
          'Menerima hal ini menghemat banyak tenaga. Selama kamu percaya waktu luang hilang karena dirampas, kamu akan sibuk menjaganya. Begitu kamu melihat bahwa waktu luang memang jarang terbentuk, pertanyaannya bergeser ke hal yang bisa kamu atur sendiri, yaitu ukuran pekerjaanmu.') +
        p('Ada keuntungan lain. Setelah berhenti mencari pelaku, kamu lebih mudah diajak bicara soal jadwal. Orang operasional yang tidak merasa disalahkan akan memberi tahu lebih awal bahwa rute baru sedang disiapkan, dan kabar awal itulah yang memberimu kesempatan menitipkan perapian.') },
      { id: 'syarat', title: 'Perapian yang muat di minggu ramai', body:
        p('Kalau waktu lapang tidak bisa diandalkan, perapian harus dirancang untuk minggu yang sesak. Rancangan itu punya tiga syarat:') +
        ul('Tidak meminta tanggal sendiri. Ia ikut di dalam pekerjaan yang sudah punya tanggal.',
          'Selesai dalam satu kali duduk, sehingga gangguan tidak meninggalkan kode terbongkar.',
          'Membantu pekerjaan yang ditumpanginya, sehingga peminta fitur ikut diuntungkan.') +
        p('Pada aplikasi travel, tiket “tambah rute baru” akan melewati kode jadwal yang kusut. Di sana ada hitungan jam tiba yang ditulis dua kali dengan hasil sedikit berbeda. Menyatukan keduanya sebelum menambah rute membutuhkan waktu kurang dari satu jam, dan rute barunya langsung memakai hitungan yang benar.') +
        vs('Dua cara menulis rencana', 'Bergantung waktu luang', 'Bergantung tiket',
          ['September: rapikan jadwal', 'Tiket rute baru: satukan jam tiba'],
          ['Butuh dua minggu sepi', 'Butuh satu jam di awal'],
          ['Terjadi kalau tidak ada gangguan', 'Terjadi karena ada pekerjaan']) },
      { id: 'jujur', title: 'Yang hilang dari cara ini', body:
        p('Cara ini tidak gratis. Kamu kehilangan kepuasan melihat satu modul bersih dari ujung ke ujung. Selama berbulan-bulan akan ada bagian yang rapi berdampingan dengan bagian yang belum. Urutannya juga ditentukan oleh tiket yang datang, sehingga bagian yang paling mengganggumu belum tentu mendapat giliran pertama.',
          'Ada pula pekerjaan yang tetap tidak akan muat, seperti mengganti penyimpanan data. Untuk itu, waktu harus dibuat dengan sengaja: diminta, dijelaskan, dan dijaga. Berharap ia jatuh dari kalender yang sepi hampir pasti mengecewakan.') +
        p('Sampaikan kekurangan itu kepada tim sejak awal. Kalau orang membayangkan modul yang bersih dalam sebulan, mereka akan kecewa pada minggu kedua. Kalau mereka tahu yang akan terlihat hanyalah satu bagian kecil di setiap tiket, kemajuannya terasa sesuai janji.') },
      { id: 'mulai', title: 'Mulai dari minggu yang sekarang', body:
        p('Buka daftar tiketmu untuk beberapa hari mendatang. Pasti ada minimal satu yang melewati kode yang ingin kamu benahi. Tulis satu perapian kecil di samping tiket itu, lengkap dengan alasan kenapa ia membantu.',
          'Kalau ternyata bulan sepi benar-benar datang, anggap sebagai bonus. Kamu akan memasukinya dengan daftar yang sudah lebih pendek, dan dengan pengalaman bahwa perapian tidak bergantung padanya.') +
        p('Setelah tiketnya selesai, lihat kembali catatanmu. Kalau perapian itu benar-benar membantu, kamu punya contoh untuk ditunjukkan kepada rekan setim. Kalau tidak membantu, pilih yang lebih dekat dengan jalur tiket pada kesempatan berikutnya.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w34-14-hanya-satu-minggu-kosong',
    title: 'Kamu Mencari Enam Minggu Kosong, Ketemu Satu',
    excerpt: 'Kalender setahun sudah ditelusuri dan hasilnya jauh dari harapan. Tahan dulu rasa putus asanya, karena temuan itu membuka langkah berikutnya.',
    tags: ['Evaluasi', 'Perencanaan'],
    lead: 'Jarimu menggulir dari Januari. Penuh. Februari, penuh. Kamu mulai menggulir lebih cepat, seolah minggu kosong akan muncul kalau halamannya bergerak.',
    sections: [
      { id: 'layar', title: 'Yang ada di layarmu', body:
        p('Kamu merawat aplikasi penyewaan alat kemah. Tadi pagi kamu yakin ada lima atau enam minggu longgar dalam setahun, cukup untuk membenahi hitungan denda dan stok tenda. Kamu ingin membuktikannya sebelum mengajukan rencana.',
          'Setelah dua belas bulan ditelusuri, hanya satu minggu yang bebas dari permintaan mendesak. Pertengahan Maret. Kamu membuka catatan minggu itu dengan sedikit harapan tersisa: jangan-jangan waktu itu tim memang merapikan sesuatu.',
          'Ternyata minggu itu dipakai untuk mengejar tiket yang tertunda dari Februari.') +
        p('Kamu menggulir balik ke Januari dan memeriksa sekali lagi dengan syarat yang lebih longgar. Minggu yang hanya punya satu tenggat kecil, mungkin? Lalu kamu sadar sedang menawar hasil hitunganmu sendiri, dan berhenti.') },
      { id: 'reaksi', title: 'Tiga penjelasan yang langsung muncul', body:
        chat('Percakapan di dalam kepala', 'Ketiganya terdengar wajar, dan ketiganya menunda kesimpulan.',
          { who: 'Pikiran 1', text: 'Tahun ini memang aneh. Tahun depan normal.' },
          { who: 'Pikiran 2', text: 'Harusnya minggu Maret itu dijaga.' },
          { who: 'Pikiran 3', text: 'Berarti kita kurang orang.' },
          { who: 'Kamu', text: 'Atau aku menunggu sesuatu yang belum pernah ada.', me: true }) +
        p('Pikiran ketiga bisa saja benar, dan boleh dibicarakan. Hanya saja, orang baru biasanya datang bersama pekerjaan baru. Tim yang lebih besar pun jarang memiliki minggu kosong.') +
        p('Pikiran pertama juga layak diuji. Kalau tahun ini aneh, tahun lalu seharusnya normal. Kamu boleh memeriksa satu atau dua bulan dari tahun lalu untuk memastikan, cukup sebentar. Kebanyakan orang menemukan keanehan dengan nama lain di sana.') },
      { id: 'arti', title: 'Apa arti temuan itu', body:
        p('Satu minggu dalam setahun berarti rencana yang membutuhkan dua minggu berturut-turut tidak punya tempat. Kamu baru saja menghemat satu putaran perencanaan yang hampir pasti gagal. Itu hasil yang bagus untuk pekerjaan setengah jam.',
          'Cara minggu Maret itu dipakai juga memberi petunjuk. Ketika ada celah, tim mengisinya dengan tiket tertunda, karena tiket punya nama peminta. Jadi seandainya kamu menemukan tiga celah sekalipun, isinya kemungkinan sama.') +
        dots('Seberapa meyakinkan tiap bukti', 'Gambaran kasar untuk menimbang, tanpa pengukuran.',
          ['Perasaan “nanti longgar”', 1, 'Muncul hampir setiap bulan.'],
          ['Satu bulan catatan', 2, 'Bisa kebetulan ramai atau sepi.'],
          ['Setahun catatan', 4, 'Sudah melewati semua musim.'],
          ['Setahun plus cara pemakaiannya', 5, 'Menunjukkan kebiasaan tim juga.']) +
        p('Lihat juga apa yang tetap berjalan sepanjang tahun yang padat itu. Tiket selesai, tenda tersewa, denda terhitung walaupun dengan susah payah. Jadi tim ini mampu bekerja di minggu ramai. Yang belum pernah dicoba adalah memasukkan perapian ke dalam pekerjaan yang sudah terbukti jalan tersebut.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah menemukannya', body:
        ol(b('Tulis angkanya.') + ' “Satu dari lima puluh dua, dipakai untuk tiket tertunda.” Satu kalimat, dengan tanggal hari ini.',
          b('Tutup pencarian.') + ' Jangan membuka tahun sebelumnya hanya untuk mencari angka yang lebih enak.',
          b('Buka daftar perapianmu.') + ' Pilih satu baris. Untuk aplikasi kemah, misalnya hitungan denda.',
          b('Tanyakan seberapa kecil ia bisa dipotong.') + ' Denda terlambat satu hari saja dulu? Hanya memberi nama pada tarifnya?',
          b('Cari tiket yang lewat sana.') + ' Diskon sewa rombongan akan membuka berkas yang sama. Titipkan potongan tadi di tiket itu.') +
        p('Pada menit kesepuluh kamu sudah punya sesuatu yang tidak kamu miliki pagi tadi: perapian yang punya tempat.') +
        p('Kalau tidak ada tiket yang lewat di sana, pilih baris lain. Jangan memaksakan hitungan denda hanya karena ia berada di urutan pertama. Pada tahap ini kamu sedang membuktikan bahwa caranya bekerja, dan potongan mana pun yang cepat selesai sudah cukup untuk itu.') },
      { id: 'cerita', title: 'Menyampaikannya kepada tim', body:
        p('Hindari nada mengeluh, karena angkanya sudah cukup berbicara.') +
        quote('“Aku cek kalender setahun. Minggu yang benar-benar longgar cuma satu, dan waktu itu kita pakai untuk mengejar tiket. Jadi kurasa rencana dua minggu tidak akan pernah kebagian. Gimana kalau kita coba titip satu perapian kecil di tiket diskon rombongan?”') +
        p('Pesan itu berisi temuan, kesimpulan, dan satu ajakan yang mudah diiyakan. Orang yang membaca tidak perlu membela diri.') +
        p('Kalau ada yang menjawab “masa cuma satu?”, tunjukkan catatannya dan biarkan ia ikut memeriksa. Orang yang menemukan angka itu sendiri akan lebih mudah menerima kesimpulannya daripada orang yang hanya diberi tahu.') },
      { id: 'hati', title: 'Kalau yang kamu rasakan adalah lelah', body:
        p('Angka tersebut kadang mengungkap hal lain. Setahun tanpa jeda berarti orang-orang di dalamnya juga tidak punya jeda. Kalau dadamu terasa berat saat melihat kalender yang penuh, sebutkan itu sebagai masalah tersendiri. Beban kerja yang terus-menerus penuh perlu dibicarakan dengan atasan, dan jawabannya bukan perapian kode.',
          'Lalu perhatikan satu hal lagi. Kalau minggu kosong berikutnya benar-benar datang, memakainya untuk cuti atau pulang tepat waktu juga pilihan yang sangat baik. Tidak semua celah harus diisi dengan produktivitas.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w34-15-tanya-kalender-jangan-perasaan',
    title: 'Tanya Kalender Tahun Lalu, Jangan Tanya Perasaan',
    excerpt: 'Rasa bahwa bulan mendatang lebih longgar muncul hampir setiap bulan. Catatan masa lalu memberi dasar yang lebih kokoh untuk menyusun rencana.',
    tags: ['Estimasi', 'Perencanaan'],
    lead: 'Coba ingat apa yang kamu katakan bulan lalu tentang bulan sekarang. Kemungkinan besar kalimatnya sama dengan yang ingin kamu katakan tentang bulan berikutnya.',
    sections: [
      { id: 'prinsip', title: 'Dua cara melihat masa depan', body:
        p('Ada dua cara menebak seperti apa bulan mendatang. Cara pertama melihat ke dalam: apa yang sudah terjadwal, apa rencananya, bagaimana rasanya. Cara kedua melihat ke luar: seperti apa bulan-bulan yang mirip dengannya di masa lalu.',
          'Cara pertama terasa lebih teliti karena penuh rincian. Justru di sana jebakannya. ' + b('Rincian yang kamu lihat hanya yang sudah diketahui, sedangkan kesibukan sebagian besar datang dari yang belum diketahui.') + ' Catatan masa lalu sudah memuat kejutannya, lengkap dengan yang tidak pernah direncanakan siapa pun.') +
        p('Perencana yang berpengalaman memakai keduanya. Mereka memulai dari catatan untuk mendapat ukuran kasar, lalu menyesuaikannya dengan hal khusus yang sudah diketahui. Urutannya penting. Kalau kamu mulai dari perasaan, catatan akan dipilih-pilih supaya mendukungnya.') },
      { id: 'ilusi', title: 'Kenapa masa depan terlihat kosong', body:
        p('Buka kalender rapatmu untuk hari ini dan untuk enam minggu lagi. Yang jauh terlihat lebih lapang. Itu terjadi karena undangannya belum dikirim. Kekosongan di sana menunjukkan kurangnya informasi, dan otak membacanya sebagai waktu.') +
        screens('Kalender yang sama, dilihat dari jarak berbeda', 'Layar kedua dan ketiga adalah bulan yang sama.',
          { name: 'Hari ini', state: 'ok', text: 'Penuh rapat dan tiket' },
          { name: 'Dilihat sekarang', state: 'empty', text: 'Bulan depan kosong' },
          { name: 'Saat tiba', state: 'ok', text: 'Penuh rapat dan tiket' }) +
        p('Ditambah lagi, kita cenderung menganggap kesibukan yang baru lewat sebagai pengecualian. “Bulan ini kebetulan ada migrasi.” “Bulan lalu kebetulan ada yang sakit.” Kebetulan yang muncul setiap bulan sudah layak disebut keadaan normal, walaupun bentuknya selalu berganti.') +
        p('Cobalah satu percobaan kecil. Tulis tebakanmu tentang berapa jam longgar yang akan kamu miliki dua minggu lagi, lalu simpan. Saat minggunya selesai, bandingkan. Selisihnya memberitahumu seberapa jauh perasaanmu biasanya meleset, dan itu angka yang lebih jujur daripada nasihat siapa pun, karena berasal dari hidupmu sendiri.') },
      { id: 'pakai', title: 'Mengubah catatan menjadi rencana', body:
        p('Misalkan kamu merawat aplikasi jadwal bimbingan belajar. Kamu ingin menyisihkan satu hari per minggu untuk perapian. Sebelum menjanjikannya, tanyakan pada catatan:') +
        ul('Dari dua belas minggu terakhir, berapa kali ada satu hari penuh tanpa gangguan?',
          'Kalau ada celah, biasanya berapa lama? Sehari, setengah hari, atau satu jam?',
          'Apa yang biasa mengisi celah itu?') +
        p('Kalau jawabannya “hari penuh terjadi dua kali, celah satu jam terjadi hampir setiap hari”, bahan rencanamu sudah jelas. Sehari per minggu akan gagal. Satu jam per tiket punya peluang. Kamu merancang dengan ukuran celah yang benar-benar ada, seperti tukang yang mengukur ruang sebelum membeli lemari.') +
        p('Perhatikan bahwa pertanyaan kedua menanyakan ukuran, bukan jumlah. Dua puluh celah satu jam dan dua hari penuh bisa berjumlah mirip di atas kertas. Untuk membongkar hitungan jadwal, hanya yang kedua yang menolong. Untuk memberi nama pada kode ruangan, celah satu jam sudah lebih dari cukup.') },
      { id: 'lain', title: 'Berlaku juga untuk uang', body:
        p('Orang yang ingin menabung sering berkata bahwa bulan mendatang pengeluarannya akan lebih kecil. Ia menghitung makan, listrik, dan transportasi, lalu mendapat sisa yang menyenangkan. Bulan berikutnya ada undangan pernikahan, ban bocor, dan kado ulang tahun.',
          'Mutasi rekening setahun terakhir akan menunjukkan bahwa selalu ada sesuatu. Barangnya berbeda, jumlah totalnya mirip. Perencana yang baik memasukkan “sesuatu” itu sebagai pos tetap tanpa perlu menebak namanya. Untuk jadwal kerja, kamu bisa melakukan hal yang sama: sediakan ruang bagi gangguan yang belum bernama.') +
        p('Besarnya pos itu pun tidak perlu ditebak. Lihat rata-rata pengeluaran tak terduga dalam beberapa bulan terakhir, lalu pakai angka tersebut. Kalau ternyata sebulan benar-benar tenang, sisanya menjadi tabungan tambahan. Rencana yang meleset ke arah ini tidak pernah membuat siapa pun marah.') },
      { id: 'patah', title: 'Kapan masa lalu menyesatkan', body:
        table(['Yang berubah', 'Kenapa catatan lama kurang cocok'],
          ['Tim bertambah atau berkurang banyak', 'Cara membagi gangguan sudah berbeda'],
          ['Produk baru dirilis', 'Pola permintaannya belum pernah ada'],
          ['Peran kamu berpindah', 'Kalender lama milik pekerjaan lain'],
          ['Ada aturan baru yang benar-benar dijalankan', 'Sebagian gangguan mungkin tersaring']) +
        p('Pada keadaan seperti itu, jangan membuang catatan sepenuhnya. Pakai beberapa minggu terakhir saja, dan perbarui lebih sering. Waspadai juga baris terakhir. Aturan yang baru diumumkan belum mengubah apa-apa. Tunggu sampai terlihat akibatnya di kalender.') },
      { id: 'kalimat', title: 'Kalimat pengganti', body:
        p('Setiap kali mendengar “bulan berikutnya pasti lebih longgar”, termasuk dari mulutmu sendiri, tambahkan satu pertanyaan: “Terakhir kali kita bilang begitu, hasilnya bagaimana?”',
          'Pertanyaan itu tidak mengejek siapa pun. Ia hanya mengundang satu saksi yang belum sempat bicara. Kalau catatannya mendukung, bagus, rencana bisa jalan. Kalau tidak, kamu bisa memperkecil rencana selagi belum ada yang kecewa.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w34-16-mitos-kali-ini-bulannya-pas',
    title: 'Mitos: Kali Ini Bulannya Sudah Pas',
    excerpt: 'Memindahkan tanggal terasa seperti memperbaiki rencana. Periksa apa yang sungguh berubah selain angka di kalender sebelum kamu percaya lagi.',
    tags: ['Perencanaan', 'Utang teknis'],
    lead: 'Rencana yang gagal tiga kali diberi tanggal keempat, dan semua orang di ruangan merasa sedikit lebih baik. Perasaan itu nyata. Perbaikannya belum tentu.',
    sections: [
      { id: 'menarik', title: 'Kenapa tanggal baru terasa menyegarkan', body:
        p('Tanggal baru datang tanpa riwayat. Agustus punya catatan buruk, sedangkan Desember masih bersih. Menulisnya di kalender memberi rasa bahwa sesuatu sudah diurus, dan percakapan yang tidak enak bisa ditutup.',
          'Selalu ada alasan yang mendukungnya juga. Di sebuah toko seragam daring, tim percaya bulan Oktober adalah saat yang tepat: tahun ajaran sudah berjalan, pesanan turun, stok sudah dihitung. Semuanya benar. Alasan serupa juga pernah mendukung Februari dan Mei.') +
        p('Tanggal baru juga menyelamatkan muka semua orang. Yang membatalkan tidak merasa menolak, yang dibatalkan tidak merasa kalah. Rapat selesai dengan damai, dan justru karena damai, tidak ada yang bertanya apa yang sebaiknya diubah.') },
      { id: 'sama', title: 'Bandingkan rencana lama dan baru', body:
        p('Cara paling cepat menguji mitos ini adalah menaruh kedua rencana berdampingan lalu mencari perbedaannya.') +
        table(['Bagian', 'Rencana Mei', 'Rencana Oktober'],
          ['Lama', 'Dua minggu', 'Dua minggu'],
          ['Isi', 'Rapikan modul ukuran', 'Rapikan modul ukuran'],
          ['Hasil di tengah jalan', 'Tidak ada', 'Tidak ada'],
          ['Yang menunggu hasilnya', 'Tidak ada', 'Tidak ada'],
          ['Tanggal', 'Mei', 'Oktober']) +
        p('Empat baris identik, satu berbeda. Kalau kamu mengirim kunci yang sama ke gembok yang sama, menunggu bulan lain tidak membuatnya terbuka. Permintaan mendesak tidak membaca kalendermu, jadi ia tidak tahu bahwa Oktober sudah dipesan.') +
        p('Isi tabel seperti itu bersama tim, dan biarkan mereka yang menemukan baris samanya. Butuh waktu lima menit. Kalau ada yang berkata “tapi kali ini kita lebih serius”, tanyakan di baris mana keseriusan itu tertulis. Mungkin ada penjaga jadwal yang baru ditunjuk, dan itu perubahan sungguhan yang pantas ditambahkan.') },
      { id: 'harga', title: 'Kerugian dari mencoba sekali lagi', body:
        story('Yang terjadi sampai tanggal keempat', 'Ilustrasi urutan. Kerugiannya muncul sebelum tanggalnya tiba.',
          { at: 'Mei', title: 'Digeser ke Oktober', text: 'Semua lega. Tidak ada yang bertanya kenapa Mei gagal.' },
          { at: 'Juli', title: 'Tahun ajaran baru', text: 'Tambalan ukuran XXL ditulis, “toh Oktober dirapikan”.', mood: 'down' },
          { at: 'September', title: 'Kerja sama sekolah', text: 'Permintaan logo bordir masuk, tenggat Oktober.', mood: 'down' },
          { at: 'Oktober', title: 'Bertanya bulan berapa lagi', text: 'Pekerjaannya sekarang lebih besar daripada di Mei.', tag: 'kembali ke awal', mood: 'down' }) +
        p('Lima bulan lewat tanpa satu pun perbaikan kecil, karena semuanya disimpan untuk Oktober. Itulah ongkos sesungguhnya dari tanggal yang dipercaya terlalu lama.') +
        p('Ada ongkos yang tidak muncul di garis waktu. Setiap pembatalan mengurangi keberanian orang untuk mengusulkan. Pada tanggal kelima mungkin tidak ada lagi yang mau menulisnya, dan tim akan menyebut keadaan itu sebagai “sudah menerima kenyataan”.') },
      { id: 'ubah', title: 'Ubah bentuknya dulu', body:
        p('Setelah pembatalan kedua, larang dirimu menulis tanggal baru sebelum setidaknya satu hal di luar tanggal ikut berubah. Pilihannya cukup banyak:') +
        ul(b('Ukuran.') + ' Dari dua minggu menjadi satu jam yang ditempel di tiket.',
          b('Isi.') + ' Dari “rapikan modul ukuran” menjadi “satu tabel ukuran dipakai di halaman produk”.',
          b('Hasil antara.') + ' Setelah tiga hari sudah ada yang bisa dipakai.',
          b('Penunggu.') + ' Tim gudang ikut meminta, karena mereka yang repot saat ukuran salah.',
          b('Penjaga.') + ' Ada orang yang berhak menolak pekerjaan lain pada tanggal itu.') +
        p('Untuk toko seragam, perubahan isi saja sudah membuat perbedaan besar. Satu tabel ukuran di halaman produk bisa dikerjakan bersama tiket logo bordir, karena keduanya membuka berkas yang sama. Tidak ada bulan yang perlu dikosongkan.') +
        p('Kalau kamu bingung harus mengubah yang mana, mulai dari ukuran. Ukuran bisa kamu ubah sendiri tanpa meminta persetujuan siapa pun, dan mengecilkannya biasanya ikut mengubah isi serta hasil antaranya. Mencari penunggu dan penjaga butuh percakapan, jadi simpan untuk pekerjaan yang memang tidak bisa diperkecil.') },
      { id: 'benar', title: 'Kapan tanggal memang masalahnya', body:
        p('Kadang tanggalnya benar-benar salah, dan memindahkannya adalah jawaban yang tepat. Tandanya: penggesernya kejadian sekali, bisa disebut namanya, dan tidak punya saudara. Misalnya gudang kebanjiran, atau penyedia pembayaran mendadak mengganti sistem. Rencana berukuran wajar yang baru sekali tergeser oleh hal seperti itu boleh dijadwalkan ulang dengan tenang.',
          'Pekerjaan yang terikat musim juga berbeda. Mengubah cara stok dihitung memang sebaiknya jauh dari awal tahun ajaran. Di sana tanggal dipilih karena risikonya, dan alasan itu tetap berlaku tahun berikutnya. Pastikan saja rencana itu punya pemilik dan orang yang menyetujui harganya.') },
      { id: 'uji', title: 'Uji satu kalimat', body:
        p('Sebelum menulis tanggal, lengkapi kalimat ini: “Kali ini akan berhasil karena ____ sudah berbeda.” Kalau yang terisi hanya nama bulan, letakkan spidolnya.',
          'Kalau kamu bisa mengisinya dengan ukuran, isi, atau orang yang menunggu, silakan tulis. Rencana itu mungkin tetap menghadapi gangguan, tetapi setidaknya kamu tidak sedang mengulang percobaan yang sama sambil berharap hasil lain.') +
        p('Ajak orang yang dulu membatalkan ikut mengisi titik-titiknya. Ia tahu apa yang akan datang pada bulan itu, dan jawabannya mungkin menghemat satu putaran kekecewaan.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w34-17-hitung-minggu-kosong-setahun',
    title: 'Hitung Minggu Kosong Timmu dalam Setengah Jam',
    excerpt: 'Lima langkah untuk membandingkan waktu yang tersedia dengan waktu yang diminta daftar perapian, memakai contoh aplikasi tiket konser.',
    tags: ['Evaluasi', 'Estimasi'],
    lead: 'Perdebatan “kita selalu sibuk” melawan “ah, kadang longgar kok” bisa diselesaikan dengan kalender, satu pena, dan tiga puluh menit.',
    sections: [
      { id: 'siapkan', title: 'Tentukan arti “kosong” dulu', body:
        p('Sebelum menghitung, sepakati definisinya. Kalau tidak, kamu akan melonggarkannya di tengah jalan demi mendapat angka yang enak. Definisi yang cukup baik: ' + b('minggu tanpa tenggat, tanpa permintaan yang harus dijawab minggu itu juga, dan tanpa gangguan besar.'),
          'Sediakan papan tugas, kalender tim, dan catatan gangguan selama dua belas bulan. Kalau catatanmu hanya enam bulan, pakai enam bulan dan tulis batasnya. Contoh di bawah memakai aplikasi tiket konser dengan angka rekaan.') +
        p('Kerjakan bersama satu orang lain kalau bisa. Dua orang lebih sulit tergoda melonggarkan definisi, dan ingatan mereka saling mengisi pada minggu yang catatannya tipis.') },
      { id: 'tandai', title: 'Langkah 1 dan 2: saring per minggu', body:
        p('Tulis angka 1 sampai 52 di selembar kertas. Coret minggu yang jelas penuh, kemudian periksa sisanya satu per satu. Bekerja dari luar ke dalam seperti ini lebih cepat daripada membaca setiap tiket.') +
        halve('Berapa yang tersisa setelah disaring', 'Angka contoh dari aplikasi tiket konser.',
          [52, 'Semua minggu dalam setahun'], [31, 'Setelah minggu penjualan konser dicoret'], [14, 'Setelah minggu dengan tenggat dicoret'], [6, 'Setelah minggu dengan gangguan dicoret'], [3, 'Setelah minggu dengan separuh tim cuti dicoret']) +
        p('Penyaringan terakhir sering memicu perdebatan. Minggu ketika separuh tim libur memang tanpa tenggat, namun yang tersisa hanya cukup untuk menjaga aplikasi tetap hidup. Keluarkan dari hitungan, atau catat sebagai setengah.') },
      { id: 'isi', title: 'Langkah 3 dan 4: hitung dan lihat isinya', body:
        p('Pada contoh ini hasilnya tiga minggu. Sekarang buka catatan pada ketiganya dan tulis apa yang benar-benar dikerjakan.') +
        table(['Minggu', 'Yang dikerjakan', 'Untuk perapian?'],
          ['9', 'Tiket tertunda dari bulan sebelumnya', 'Tidak'],
          ['23', 'Pelatihan dan percobaan peta kursi', 'Tidak'],
          ['41', 'Separuh untuk membuang kode promo lama', 'Sebagian']) +
        p('Kolom terakhir memberitahumu berapa banyak dari waktu kosong itu yang selama ini berubah menjadi perapian. Di sini kira-kira setengah minggu dari setahun. Jangan menilai minggu 9 dan 23 sebagai pemborosan. Keduanya kebutuhan nyata, dan akan muncul lagi tahun berikutnya.') +
        p('Pada minggu 41 ada hal yang bisa ditiru. Kode promo lama terbuang karena kebetulan ada tiket promo di minggu sebelumnya, dan penulisnya masih ingat bagian mana yang mati. Kedekatan dengan pekerjaan nyata membuat perapian itu terjadi tanpa rapat.') },
      { id: 'banding', title: 'Langkah 5: letakkan dua angka berdampingan', body:
        p('Ambil daftar perapianmu dan jumlahkan taksirannya secara kasar. Misalnya delapan minggu kerja. Sekarang bandingkan:') +
        anatomy('Kalimat hasil hitungan', 'Satu kalimat ini cukup untuk membuka pembicaraan.',
          ['Setahun terakhir kita punya tiga minggu longgar,', 'Fakta dari catatan, bisa diperiksa siapa saja.'],
          ['dan setengah minggu terpakai untuk perapian,', 'Kebiasaan nyata tim saat ada celah.'],
          ['sedangkan daftar kita butuh delapan minggu.', 'Kebutuhan yang selama ini kita bayangkan akan muat.']) +
        p('Dengan laju itu, daftar yang sama butuh belasan tahun, dan selama itu isinya terus bertambah. Tidak perlu memperhalus kesimpulannya. Menunggu waktu luang sudah terbukti tidak cukup untuk tim ini.') +
        p('Kalau angkamu ternyata lebih ramah, misalnya sepuluh minggu longgar dan daftar yang hanya butuh dua, kesimpulannya pun berubah. Kamu bisa menjadwalkan perapian dengan tenang, karena rencananya bertumpu pada catatan. Hitungan yang jujur boleh mendukung jawaban mana pun.') },
      { id: 'obrolan', title: 'Bawa ke tim, geser pertanyaannya', body:
        p('Tunjukkan dua angka itu, lalu diam sebentar. Biasanya seseorang akan berkata, “Berarti tidak akan pernah selesai dong.” Itulah saatnya mengganti pertanyaan “kapan” dengan “bagaimana”.') +
        ol('Mana dari daftar delapan minggu ini yang bisa dicoret tanpa ada yang rugi?',
          'Mana yang bisa ikut di dalam tiket konser berikutnya?',
          'Mana yang memang butuh waktu khusus, dan siapa yang harus kita ajak bicara?') +
        p('Ketiga pertanyaan itu biasanya memendekkan daftar jauh lebih cepat daripada mencari minggu keempat.') +
        checks('Sebelum angkanya kamu bagikan',
          'Definisi “kosong” ditulis dan tidak diubah di tengah hitungan.',
          'Batas data disebut kalau catatannya kurang dari setahun.',
          'Isi minggu kosong ikut dilaporkan tanpa menyalahkan.',
          'Taksiran daftar perapian diberi label “kasar”.') +
        p('Tulis jawaban ketiga pertanyaan di tempat yang sama dengan angkanya. Tanpa itu, angka yang mengejutkan hanya akan menjadi bahan obrolan sehari lalu dilupakan.') },
      { id: 'batas', title: 'Kesalahan yang sering terjadi', body:
        p('Pertama, menghitung sisa jam per hari lalu menjumlahkannya menjadi minggu. Empat puluh celah satu jam tidak sama dengan satu minggu tenang. Ukuran celah ikut menentukan pekerjaan apa yang muat.',
          'Kedua, memakai hasilnya untuk menuntut waktu kosong lebih banyak. Boleh saja, dan mungkin perlu, tetapi itu pembicaraan tentang beban kerja. Gunakan hitungan ini untuk memilih bentuk perapian yang cocok dengan keadaan sekarang. Hitung ulang setahun lagi, atau ketika susunan tim berubah besar.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w34-18-terakhir-kali-tim-longgar',
    title: 'Kapan Terakhir Kali Timmu Benar-Benar Longgar?',
    excerpt: 'Ingat satu minggu ketika tidak ada yang mengejar timmu. Apa yang kalian lakukan waktu itu berkata banyak tentang rencana yang sedang ditunggu.',
    tags: ['Refleksi', 'Tim'],
    lead: 'Pejamkan mata sebentar dan cari satu minggu yang tenang. Tidak ada pesan bertanda seru, tidak ada tenggat yang digeser. Minggu yang mana yang muncul?',
    sections: [
      { id: 'ingat', title: 'Langsung ingat, ragu, atau tidak sama sekali', body:
        p('Kecepatan jawabanmu sudah memberi informasi. Kalau satu minggu langsung muncul, periksa kenapa ia begitu mudah diingat. Biasanya karena langka. Kalau kamu harus menebak-nebak, kemungkinan ada beberapa celah kecil yang tidak pernah terasa sebagai waktu luang.',
          'Kalau tidak ada yang muncul sama sekali, catat itu apa adanya. Jangan mengarang minggu demi bisa menjawab. Ketiadaan jawaban adalah jawaban yang paling berguna bagi rencana perapianmu.') +
        p('Boleh juga ingatanmu berhenti pada satu hari, bukan satu minggu. Sore ketika sistem sedang dipindahkan dan semua orang menunggu, misalnya. Celah pendek seperti itu tetap layak dicatat, sebab ukurannya lebih dekat dengan apa yang biasanya tersedia.') },
      { id: 'dipakai', title: 'Waktu itu dipakai untuk apa?', body:
        p('Cara sebuah tim memakai waktu longgar menunjukkan apa yang selama ini tertahan. Temukan pola yang paling mirip.') +
        quad('Peta pemakaian waktu longgar', 'Tidak ada kotak yang salah. Yang ditandai adalah pola yang jarang terjadi dengan sendirinya.',
          ['Memulihkan', 'Membangun'], ['Untuk orang', 'Untuk kode'],
          [['Istirahat', 'Cuti, pulang tepat waktu'], ['Belajar', 'Mencoba hal baru bersama'], ['Mengejar', 'Tiket tertunda dibereskan'], ['Merapikan', 'Kode dibuat lebih mudah']], 3) +
        ul(b('Istirahat.') + ' Tim sedang lelah. Meminta mereka merapikan kode di celah berikutnya akan ditolak oleh tubuh sebelum ditolak oleh jadwal.',
          b('Mengejar tiket.') + ' Antrean lebih panjang daripada kemampuan. Celah apa pun akan disedot ke sana.',
          b('Belajar.') + ' Ada rasa ingin tahu yang masih hidup. Perapian bisa menumpang kalau dibuat sebagai kesempatan belajar.',
          b('Merapikan.') + ' Kebiasaannya sudah ada. Yang kurang hanya frekuensinya.') +
        p('Kalau timmu berada di dua kotak sekaligus, lihat mana yang datang lebih dulu. Tim yang beristirahat dahulu lalu merapikan punya ritme berbeda dari tim yang langsung mengejar tiket sampai celahnya habis.') },
      { id: 'rasa', title: 'Bagaimana rasanya waktu itu?', body:
        p('Beberapa orang justru gelisah ketika tidak dikejar. Mereka membuka kotak pesan berulang kali, mencari sesuatu untuk ditanggapi. Kalau itu kamu, waktu luang tidak otomatis menghasilkan pekerjaan yang butuh ketenangan. Ia hanya mengganti sumber kegelisahan.',
          'Orang lain merasakan lega yang sangat singkat, lalu langsung memikirkan apa yang tertunda. Itu juga petunjuk. Daftar yang tidak pernah dipilah akan ikut ke mana pun kamu pergi, termasuk ke minggu yang tenang.') +
        p('Tulis satu kata untuk perasaan itu di samping nama minggunya. “Lega”, “kosong”, atau “cemas” akan membantumu merancang celah berikutnya. Orang yang cemas butuh satu pekerjaan kecil dengan ujung yang jelas. Orang yang lega mungkin hanya butuh dibiarkan.') },
      { id: 'siapa', title: 'Apakah rekanmu mengingat minggu yang sama?', body:
        p('Tanyakan kepada dua orang lain. Misalnya kamu bekerja di aplikasi antar makanan, dan yang kamu ingat adalah awal Juni. Rekanmu di bagian dukungan pelanggan mungkin tertawa, karena awal Juni adalah masa paling berat baginya.') +
        table(['Jawaban di tim', 'Yang bisa dibaca'],
          ['Semua menyebut minggu yang sama', 'Celahnya nyata dan bisa dipelajari'],
          ['Jawabannya berbeda-beda', 'Beban berpindah, tidak pernah hilang'],
          ['Hanya kamu yang longgar', 'Mungkin ada pekerjaan yang tidak kamu lihat'],
          ['Tidak ada yang punya jawaban', 'Bicarakan beban kerja lebih dulu']) +
        p('Baris ketiga sebaiknya tidak dibaca sebagai tuduhan. Ia mengajakmu bertanya apakah ada yang bisa kamu ambil, sebelum mengusulkan perapian yang akan menambah pekerjaan orang lain.') },
      { id: 'hubung', title: 'Hubungkan dengan rencana yang kamu tunggu', body:
        p('Sekarang ambil satu rencana yang ditulis dengan kata “nanti kalau longgar”. Tanyakan: seandainya minggu tenang yang kamu ingat tadi terulang persis, apakah rencana itu akan dikerjakan?',
          'Kalau jujur jawabannya tidak, karena tim akan beristirahat atau mengejar tiket, maka rencana itu menunggu keadaan yang tidak akan menolongnya. Kalau jawabannya ya, tanyakan satu hal lagi: seberapa sering minggu seperti itu datang? Setahun sekali tidak cukup untuk kode yang disentuh setiap hari.') +
        p('Coba lakukan pada tiga rencana sekaligus. Biasanya satu di antaranya ternyata tidak ditunggu siapa pun dan bisa dihapus. Satu lagi cukup kecil untuk ikut di pekerjaan yang sedang berjalan. Hanya satu yang benar-benar menuntut waktu, dan untuk yang itu kamu sekarang tahu bahwa menunggu saja tidak cukup.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Cari kata “nanti kalau longgar” di catatan atau papan tugasmu, lalu ganti salah satunya. Hapus frasa itu dan tulis kejadian yang pasti terjadi, misalnya “saat tiket ongkir berikutnya dikerjakan”.',
          'Dan kalau dari semua pertanyaan tadi yang paling membekas adalah betapa lamanya timmu tidak beristirahat, ambil langkah yang berbeda. Ajukan cuti, atau tawarkan menggantikan rekan yang belum sempat mengambilnya. Kode yang kusut masih bisa menunggu tiket berikutnya. Orang yang kelelahan sebaiknya tidak.') },
    ],
  },
];
