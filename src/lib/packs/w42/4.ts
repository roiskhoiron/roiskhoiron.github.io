import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, receipt, fig, node, arr, row, range, stack, anatomy } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w42-19-bug-yang-ditahan-sebelum-rilis',
    title: 'Bug yang Ditahan QA Sehari Sebelum Rilis',
    excerpt: 'Orang membayar lima puluh ribu, membatalkan pesanan, lalu menerima delapan puluh ribu. Bug ini tidak ada di kode yang kamu ubah, dan di situlah pelajarannya.',
    tags: ['Rilis', 'QA'],
    lead: 'Catatan rilis sudah setengah jadi ketika seseorang berdiri di samping mejamu dan berkata, “Jangan terbit dulu.” Ia hanya membawa tiga angka yang ditulis tangan.',
    sections: [
      { id: 'angka', title: 'Tiga angka yang tidak akur', body:
        p('Fitur vouchermu sudah melewati banyak pengujian. Semua tiket yang kembali sudah kamu bereskan. Lalu QA menyodorkan catatan kecilnya: belanja 80.000, voucher 30.000, dibayar dari saldo 50.000. Sampai di sini semuanya benar.',
          'Kemudian ia membatalkan pesanan itu, dan saldonya bertambah 80.000.') +
        table(['Kejadian', 'Saldo', 'Voucher'],
          ['Awal', '100.000', 'Ada'],
          ['Belanja 80.000, pakai voucher', '50.000', 'Terpakai'],
          ['Pesanan dibatalkan', '130.000', 'Kembali'],
          ['Diulang sekali lagi', '160.000', 'Kembali lagi']) +
        p('Angka saldo awalnya contoh, polanya nyata. Setiap putaran menghasilkan 30.000 dari udara. Vouchernya juga dikembalikan, jadi tidak ada yang menghentikan orang untuk mengulanginya sampai bosan.') },
      { id: 'asal', title: 'Dari mana datangnya', body:
        p('Kamu membuka riwayat perubahanmu dan tidak menemukan apa pun tentang pembatalan. Memang tidak ada. Fitur itu ditulis lama sebelum voucher dikenal, dan aturannya satu baris: kembalikan harga pesanan.',
          'Pada masanya, aturan itu benar. Harga pesanan selalu sama dengan uang yang dibayar, sehingga tidak ada yang merasa perlu membedakannya. Fitur vouchermu diam-diam memisahkan dua angka yang selama ini kembar. Kode lama tetap mengambil angka yang dulu, dan sekarang angka itu salah.') +
        pre('// ditulis jauh sebelum ada voucher\nsaldo += pesanan.harga;\n\n// yang dimaksud sejak awal\nsaldo += pesanan.dibayarDariSaldo;') +
        p('Tidak ada yang ceroboh di sini. Penulis kode lama tidak bisa meramal voucher. Kamu tidak mengubah berkasnya, sehingga alat peninjau perubahan juga tidak menampilkannya.') },
      { id: 'terpikir', title: 'Kenapa QA terpikir dan kamu tidak', body:
        p('Daftar ujimu disusun dari apa yang berubah: memilih voucher, melepas voucher, membayar dengan voucher. Daftar QA disusun dari apa yang dilakukan orang. Orang membeli, lalu kadang berubah pikiran. Memakai voucher tidak membuat mereka lebih setia pada pesanannya.',
          'Kedua sudut itu saling melengkapi. Dari sudut perubahan, kamu tahu bagian mana yang baru dan rapuh. Dari sudut pemakai, terlihat perjalanan yang melewati bagian baru dan bagian lama sekaligus. Bug paling mahal sering tinggal di ' + b('sambungan') + ' keduanya.') },
      { id: 'putusan', title: 'Menahan rilis adalah keputusan', body:
        p('QA menyampaikan temuan. Menunda atau tidak tetap harus diputuskan, sebaiknya bersama orang yang bertanggung jawab atas tanggalnya. Untuk memutuskan dengan tenang, jawab tiga hal: seberapa buruk akibatnya, seberapa mudah terjadi, dan apakah kerusakannya bisa dibalikkan.') +
        ul(b('Akibat:') + ' uang keluar tanpa dasar.',
          b('Kemudahan:') + ' cukup dua ketukan, tanpa alat khusus.',
          b('Pemulihan:') + ' saldo yang sudah dibelanjakan sulit ditarik lagi, dan menagihnya membuat pengguna marah.') +
        p('Tiga jawaban itu mengarah ke satu keputusan. Ada juga pilihan di antara terbit dan mundur: rilis tetap jalan, tetapi vouchernya dimatikan dulu dari server. Pilihan ini hanya tersedia kalau sakelarnya sudah kamu buat sebelum hari itu.',
          'Kabar ke atasan sebaiknya berisi akibat, pilihan, dan tanggal baru: “Pembatalan pesanan bervoucher mengembalikan uang terlalu banyak. Kami perbaiki hari ini, uji ulang Senin, terbit Selasa. Kalau perlu tetap Jumat, voucher bisa dimatikan dulu.”') },
      { id: 'setelah', title: 'Setelah perbaikannya selesai', body:
        p('Memperbaiki satu baris itu cepat. Yang lebih berharga adalah menelusuri siapa lagi yang membaca harga pesanan dan mengira itu uang yang dibayar. Laporan pendapatan, poin belanja, komisi penjual, dan struk mungkin memegang anggapan yang sama. Tuliskan semuanya, lalu periksa satu per satu.',
          'Kemudian baca lagi catatan-catatan QA yang dulu membuatmu kesal. Kalimatnya tidak berubah, tetapi nadanya sering terdengar lain setelah kamu melihat apa yang hampir terjadi pada hari Jumat.') },
      { id: 'batas', title: 'Tidak semua temuan layak menahan rilis', body:
        p('Kalau yang ditemukan sehari sebelumnya adalah jarak ikon yang miring, terbitkan saja dan perbaiki menyusul. Menahan rilis juga punya harga: orang lain sudah menunggu, dan perubahan yang ditumpuk terlalu lama membuat rilis berikutnya makin berisiko.',
          'Yang perlu dihindari adalah memutuskan berdasarkan kesal atau takut. Pakai tiga pertanyaan tadi, tulis jawabannya, lalu putuskan. Tanggal bisa digeser dengan satu pesan. Saldo yang telanjur berlipat tidak semudah itu.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w42-20-jangan-terbit-dulu',
    title: '“Jangan Terbit Dulu”: Sepuluh Menit Setelah Mendengarnya',
    excerpt: 'Semua orang sudah menunggu tanggalnya, lalu QA meminta berhenti. Ini cara mendengar temuan menit akhir, mengukurnya, dan mengabarkannya tanpa panik.',
    tags: ['Rilis', 'Komunikasi'],
    lead: 'Kamu menutup mata sebentar. Pengumumannya sudah dijadwalkan, dan orang yang berdiri di samping mejamu jelas tidak datang untuk mengucapkan selamat.',
    sections: [
      { id: 'saat', title: 'Kalimat yang datang pada waktu terburuk', body:
        p('Misalkan kamu mengerjakan aplikasi pemesanan tiket bus antarkota. Fitur barunya memungkinkan penumpang mengganti jadwal keberangkatan. Rilisnya besok pagi, menjelang libur panjang.') +
        chat('Pukul 15.40', 'Perhatikan bahwa QA datang membawa angka, dan kamu datang membawa tanggal.',
          { who: 'QA', text: 'Jangan terbit dulu. Coba lihat ini.' },
          { who: 'Kamu', text: 'Besok pagi harus naik.', me: true },
          { who: 'QA', text: 'Kuganti jadwal ke bus malam. Kursiku di bus pagi masih tercatat terisi.' },
          { who: 'Kamu', text: 'Berarti kursinya hilang dua?', me: true }) +
        p('Baris terakhir adalah titik baliknya. Di situ kamu berhenti membela tanggal dan mulai melihat masalahnya. Kadang peralihan itu butuh beberapa detik, kadang butuh sampai besok, ketika semuanya sudah terlambat.') },
      { id: 'tarikan', title: 'Yang menarikmu untuk tidak mendengar', body:
        p('Mendekati rilis, pikiranmu sudah pindah ke keadaan selesai. Catatan rilis ditulis, ucapan terima kasih disiapkan, mungkin akhir pekan sudah direncanakan. Temuan baru memaksa semuanya mundur, dan otak yang lelah mencari alasan agar tidak perlu.',
          'Alasan itu biasanya terdengar profesional: “Kasusnya jarang”, “nanti kita perbaiki di versi berikutnya”, “sudah diumumkan”. Ketiganya mungkin benar. Bedanya, kamu mengucapkannya sebelum tahu apa masalahnya. ' + b('Kesimpulan yang datang sebelum fakta patut dicurigai') + ', apalagi kalau kesimpulan itu kebetulan yang paling kamu inginkan.') },
      { id: 'tanda', title: 'Tanda temuan ini serius', body:
        ul('Ada uang, kursi, stok, atau kuota yang jumlahnya tidak kembali ke semula.',
          'Data yang salah akan tersimpan, dan terus salah walau kodenya sudah diperbaiki.',
          'Masalahnya muncul dari urutan yang wajar, seperti membeli lalu berubah pikiran.',
          'Tidak ada pesan galat, sehingga tidak ada yang akan melapor sampai terlambat.') +
        p('Kursi bus yang hantu memenuhi keempatnya. Bus pagi akan berangkat dengan kursi kosong yang tertulis penuh, sementara calon penumpang lain ditolak pada pekan tersibuk.') },
      { id: 'sepuluh', title: 'Isi sepuluh menitnya', body:
        story('Dari “aduh” ke pilihan yang jelas', 'Contoh pembagian waktu untuk temuan di menit akhir.',
          { at: 'Menit 0–3', title: 'Lihat kejadiannya', text: 'Minta diulang di depanmu. Jangan menyela dengan penjelasan.' },
          { at: 'Menit 3–5', title: 'Sebut akibatnya', text: 'Satu kalimat, dari sisi penumpang atau petugas.', tag: 'tulis' },
          { at: 'Menit 5–7', title: 'Cari sakelarnya', text: 'Bisakah fiturnya dimatikan tanpa menahan sisanya?' },
          { at: 'Menit 7–9', title: 'Kabari pemilik tanggal', text: 'Akibat, pilihan, dan kapan kamu memberi kabar lagi.', mood: 'up' },
          { at: 'Menit 10', title: 'Baru buka kode', text: 'Sekarang kamu memperbaiki dengan kepala yang lebih dingin.', mood: 'up' }) +
        p('Membuka kode sengaja ditaruh di akhir. Kalau dikerjakan pertama, kamu akan tenggelam selama dua jam sementara orang lain terus menyiapkan pengumuman untuk fitur yang belum tentu terbit.') },
      { id: 'pesan', title: 'Kabar yang bisa langsung dikirim', body:
        quote('“Ada temuan di fitur ganti jadwal: kursi lama tidak dilepas, jadi bus terlihat penuh padahal kosong. Pilihannya dua. Pertama, rilis besok tanpa ganti jadwal, fiturnya menyusul [hari]. Kedua, semuanya mundur ke [hari]. Aku sarankan yang pertama. Jam 17.00 kukabari hasil pemeriksaannya.”') +
        p('Pesan itu menyebut masalah dalam bahasa penerimanya, menawarkan pilihan yang nyata, dan memberi saran. Nama penemunya boleh disebut dengan nada menghargai. Jangan sampai terbaca sebagai “rilis tertahan karena QA”, karena yang menahan adalah kursinya.') },
      { id: 'salah-alarm', title: 'Kalau ternyata alarmnya keliru', body:
        p('Mungkin setelah dilihat, kursi lama sebenarnya dilepas setiap beberapa menit oleh proses lain, dan QA hanya melihatnya sebelum waktunya. Terbitkan sesuai rencana, dan jangan mengejek alarmnya. Sepuluh menit adalah harga yang murah untuk kepastian.',
          'Tulis penjelasannya di tiket supaya tidak ada yang kaget lagi, misalnya petugas terminal yang melihat hal serupa. Orang yang sekali ditertawakan karena alarm keliru akan ragu membunyikan alarm berikutnya.',
          'Adapun untuk temuan kecil di menit akhir, seperti salah ketik di halaman bantuan, cukup catat dan lanjutkan. Berani berhenti ada gunanya kalau dipakai pada saat yang tepat.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w42-21-kode-yang-tidak-kamu-sentuh',
    title: 'Kode yang Tidak Kamu Sentuh Bisa Rusak oleh Perubahanmu',
    excerpt: 'Kode lama berdiri di atas anggapan yang jarang ditulis. Saat fitur baru menggugurkan satu anggapan, baris yang tadinya benar menjadi salah tanpa diubah.',
    tags: ['Arsitektur', 'Pemecahan masalah'],
    lead: 'Riwayat perubahannya bersih. Berkas itu terakhir disentuh tahun lalu oleh orang yang sudah pindah. Hari ini ia mulai memberi jawaban yang salah.',
    sections: [
      { id: 'prinsip', title: 'Kebenaran kode bergantung pada keadaan sekitarnya', body:
        p('Kita biasa menganggap kode yang sudah lama berjalan sebagai kode yang benar. Lebih tepatnya, ia benar ' + b('selama anggapannya masih berlaku') + '. Anggapan itu jarang ditulis, karena pada masanya terasa seperti kenyataan: satu pasien punya satu dokter, satu pesanan dibayar dengan satu cara, harga selalu di atas nol.',
          'Fitur baru sering bekerja dengan menggugurkan salah satu kenyataan itu. Kamu menulisnya dengan benar di tempat baru, dan semua kode lama yang bersandar pada kenyataan tadi menjadi salah serentak. Tidak ada satu baris pun yang berubah di sana.') +
        fig('Dari benar menjadi salah tanpa disentuh', 'Yang berubah hanya kotak tengah.',
          row(node('Kode lama', 'mengambil dokter pertama'), arr('bersandar'), node('Anggapan', 'satu pasien, satu dokter', true), arr(), node('Hasil', 'selalu tepat'))) },
      { id: 'contoh', title: 'Satu pasien, dua dokter', body:
        p('Sebuah klinik ingin pasiennya bisa ditangani lebih dari satu dokter. Kamu menambah daftar dokter di halaman pasien, dan halaman itu bekerja dengan baik. Beberapa hari kemudian, tiga keluhan datang.') +
        table(['Kode lama', 'Dulu benar karena', 'Sekarang'],
          ['Pengingat jadwal', 'Dokternya cuma satu', 'Hanya jadwal dokter pertama yang diingatkan'],
          ['Laporan bulanan', 'Jumlah kunjungan sama dengan jumlah pasien', 'Pasien terhitung dua kali'],
          ['Hak lihat rekam medis', 'Dokter pasien berarti dokter itu', 'Dokter kedua ditolak']) +
        p('Ketiganya tidak ada dalam daftar perubahanmu. Rekan yang meninjau kodemu juga tidak melihatnya, sebab alat peninjau hanya menampilkan apa yang ditambah dan dihapus. Yang perlu dilihat justru baris yang diam.') },
      { id: 'jenis', title: 'Anggapan yang paling sering gugur', body:
        ul(b('Jumlah.') + ' Dari satu menjadi banyak: alamat, dokter, metode bayar, bahasa.',
          b('Kesamaan.') + ' Dua angka yang selalu sama kini berbeda: harga dan yang dibayar, tanggal pesan dan tanggal kirim.',
          b('Kepastian isi.') + ' Kolom yang selalu terisi kini boleh kosong.',
          b('Urutan.') + ' Hal yang selalu terjadi berurutan kini bisa terbalik atau diulang.',
          b('Pelaku.') + ' Tindakan yang dulu hanya dilakukan admin kini dilakukan pengguna.') +
        p('Kata “selalu” muncul di hampir semua baris. Itu kata yang patut kamu cari. Setiap kali kamu mendengar diri sendiri berkata “kan selalu begini”, ada anggapan yang baru saja menampakkan diri.') },
      { id: 'kos', title: 'Rumah yang diubah menjadi kos', body:
        p('Pemilik rumah menyekat ruang tamu menjadi tiga kamar kos. Sekatnya rapi, pintunya bagus. Sebulan kemudian, listrik sering turun, air di lantai atas mengecil, dan tempat sampah meluap. Tidak ada yang menyentuh meteran, pipa, atau tempat sampah.',
          'Semua itu dulu dirancang untuk satu keluarga. Tukang yang berpengalaman bertanya sebelum memasang sekat pertama: berapa orang yang akan tinggal di sini? Pertanyaan itu tidak ada hubungannya dengan sekat, dan justru karena itu ia menyelamatkan pekerjaan.') },
      { id: 'cari', title: 'Menemukan yang bersandar', body:
        ol('Tulis satu kalimat: “Mulai hari ini, tidak lagi benar bahwa…” Lengkapi dengan anggapan yang digugurkan fiturmu.',
          'Cari siapa yang membaca data itu. Telusuri nama kolom atau fungsinya, termasuk di laporan, pengingat otomatis, dan aplikasi lain yang memakai data yang sama.',
          'Untuk setiap pembaca, tanyakan apa yang ia dapat sekarang. Tidak perlu memperbaiki semuanya, tetapi kamu harus tahu jawabannya.',
          'Kalau bisa, buat anggapan lama gagal dengan berisik. Mengganti nama ' + c('harga') + ' menjadi ' + c('hargaSebelumPotongan') + ' memaksa setiap pemakainya terlihat saat kompilasi.') +
        p('Langkah pertama tampak sepele dan paling sering dilewati. Kalau kalimatnya tidak bisa kamu tulis, tanyakan kepada rekan paling lama di tim. Mereka biasanya masih ingat alasan sebuah kode dibuat begitu sederhana.') },
      { id: 'batas', title: 'Kapan boleh berhenti mencari', body:
        p('Fitur yang hanya menambah hal baru tanpa mengubah arti data lama jarang membutuhkan penelusuran ini. Menambah halaman “Tentang kami” tidak menggugurkan apa pun.',
          'Penelusuran juga tidak akan pernah lengkap di sistem yang besar. Karena itu, dahulukan pembaca yang menyangkut uang, hak akses, dan kesehatan orang. Sisanya bisa dijaga dengan pengujian perjalanan utuh dari awal sampai akhir, sebab perjalanan itu melewati kode baru dan lama tanpa peduli siapa yang menulisnya.',
          'Jadi pertanyaan yang tepat sebelum menambah fitur ada dua. Apa yang akan kutambahkan? Dan, sejak itu ada, apa yang berhenti menjadi benar?') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w42-22-qa-menghambat-rilis',
    title: 'Mitos: QA Menghambat Rilis',
    excerpt: 'Tanggal yang mundur terlihat jelas, bug yang tidak jadi terbit tidak terlihat sama sekali. Hitung dua sisi biayanya sebelum menunjuk siapa yang memperlambat.',
    tags: ['QA', 'Rilis'],
    lead: 'Di papan jadwal, penyebabnya tertulis singkat: “menunggu QA”. Dua kata itu membuat satu orang terlihat seperti palang pintu, dan bug yang ada di baliknya tidak disebut sama sekali.',
    sections: [
      { id: 'terlihat', title: 'Kenapa tuduhan ini mudah dipercaya', body:
        p('Urutannya memang seperti itu. Fitur berjalan lancar, sampai di meja QA, lalu berhenti. Kalau kamu hanya melihat tempat berhentinya, kesimpulannya jelas.',
          'Ada ketimpangan lain. Tanggal yang mundur bisa dilihat semua orang, dibahas di rapat, dan diumumkan. Bug yang berhasil dicegah tidak meninggalkan jejak apa pun. Tidak ada pelanggan yang menulis, “Terima kasih saldo saya tidak hilang hari ini.” ' + b('Biaya QA tercatat, manfaatnya tidak') + ', sehingga hitungannya selalu tampak merugi.') },
      { id: 'sudah-ada', title: 'Bug itu sudah ada sebelum ditemukan', body:
        p('Ambil aplikasi donasi masjid. QA menemukan bahwa donasi rutin terpotong dua kali kalau tanggalnya jatuh di akhir bulan. Rilis mundur tiga hari.',
          'Temuan itu tidak menciptakan masalahnya. Pada saat QA menekan tombolnya, bug sudah duduk di sana, siap ikut terbit. Yang diputuskan hari itu hanya siapa yang akan menemuinya lebih dulu.') +
        vs('Bug yang sama, dua penemu', 'Ditemukan QA', 'Ditemukan donatur',
          ['Satu orang tahu', 'Tersebar di grup jemaah'],
          ['Data uji yang salah', 'Uang sungguhan yang salah'],
          ['Perbaiki kode', 'Perbaiki kode, kembalikan uang, minta maaf'],
          ['Langkahnya tertulis', '“Saldo saya kok berkurang?”'],
          ['Tiga hari', 'Lebih lama, dan kepercayaannya belum tentu pulih']) },
      { id: 'biaya', title: 'Struk yang jarang dicetak', body:
        receipt('Struk: rilis tepat waktu dengan bug di dalamnya', 'Contoh rincian untuk potongan donasi ganda.', 'lebih mahal daripada tiga hari',
          ['Menghentikan pemotongan berikutnya', 'malam itu juga'],
          ['Mencari siapa saja yang terkena', 'berhari-hari'],
          ['Mengembalikan uang satu per satu', 'pengurus kewalahan'],
          ['Menjawab pertanyaan jemaah', 'berminggu-minggu'],
          ['Memperbaiki kodenya', 'satu sore']) +
        p('Baris terakhir muncul di kedua skenario dengan harga yang sama. Semua baris di atasnya hanya muncul kalau bug-nya sempat terbit. Kalau kamu ingin rilis yang cepat, baris-baris itulah yang paling layak dihindari, karena semuanya memakan waktu yang tadinya disediakan untuk fitur berikutnya.') },
      { id: 'lambat', title: 'Lalu apa yang sebenarnya lambat?', body:
        p('Kadang proses kalian memang lambat, dan QA berada di dekatnya. Lihat ke mana waktunya pergi.') +
        ul(b('Pertanyaan datang terakhir.') + ' Rancangannya baru dipersoalkan setelah kodenya jadi.',
          b('Pekerjaan datang bertumpuk.') + ' Lima fitur selesai di hari Kamis, satu orang menguji semuanya sampai Jumat.',
          b('Yang diserahkan belum dicoba.') + ' Satu putaran habis hanya untuk mengetahui layarnya tidak terbuka.',
          b('Lingkungan ujinya rusak.') + ' Setengah hari lewat untuk menyiapkan data.') +
        p('Tidak ada satu pun yang bisa diselesaikan dengan menyuruh QA bekerja lebih cepat. Semuanya bisa dikurangi dengan menyerahkan pekerjaan lebih kecil dan lebih sering, serta mengajaknya bicara lebih awal.',
          'Coba ukur dengan jujur untuk satu fitur: berapa jam ia menunggu, dan berapa jam ia benar-benar diuji. Banyak tim terkejut melihat betapa besar porsi menunggunya. Kalau hasilmu berbeda, setidaknya sekarang kamu tahu dan tidak perlu menebak lagi.') },
      { id: 'benar', title: 'Kapan keluhannya beralasan', body:
        p('Pengujian memang bisa menjadi hambatan yang tidak perlu. Tandanya: semua perubahan, termasuk satu huruf, harus melewati pemeriksaan penuh. Atau temuan kecil diperlakukan sama dengan uang yang hilang. Atau izin terbit hanya boleh datang dari satu orang yang sedang cuti.',
          'Kalau itu yang terjadi, ubah aturannya bersama. Sepakati perubahan mana yang boleh langsung terbit, tingkat keparahan mana yang menahan rilis, dan siapa penggantinya. QA biasanya mendukung, sebab mereka juga tidak menikmati menjadi palang pintu.') },
      { id: 'kecewa', title: 'Kecewa di tempat yang tepat', body:
        p('Tanggal yang mundur tetap mengecewakan, dan kamu boleh merasakannya. Coba saja ganti kalimat di papan jadwal. “Menunggu QA” menjadi “memperbaiki potongan ganda di akhir bulan”.',
          'Dengan kalimat baru itu, orang yang membacanya langsung tahu apa yang sedang diselamatkan. Percakapan di rapat ikut berpindah, dari siapa yang lambat ke apa yang harus dibereskan.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w42-23-menguji-jalan-pulang-uang',
    title: 'Menguji Jalan Pulang Uang, Berbekal Kertas dan Angka Bulat',
    excerpt: 'Membeli dengan potongan harga baru separuh ujian. Ikuti contoh lengkap dari saldo awal, pembatalan sebagian, sampai saldo kembali persis ke angka pertama.',
    tags: ['Pengujian', 'Pembayaran'],
    lead: 'Semua orang menguji uang yang keluar. Uang yang kembali biasanya baru diuji oleh pelanggan yang kecewa, dan mereka menghitungnya dengan sangat teliti.',
    sections: [
      { id: 'aturan', title: 'Satu aturan untuk menilai semuanya', body:
        p('Kalau sebuah transaksi dibatalkan seluruhnya, keadaan harus kembali ke titik awal. ' + b('Saldo akhir sama persis dengan saldo pertama.') + ' Aturan ini enak dipakai karena kamu tidak perlu memahami seluruh perhitungannya untuk tahu bahwa ada yang salah.',
          'Pakai kertas. Angka yang disimpan di kepala mudah menyesuaikan diri: melihat 148.000 di layar, kamu akan merasa memang segitu angka awalnya. Tulisan tangan tidak bisa dibujuk.') },
      { id: 'beli', title: 'Langkah 1 dan 2: catat, lalu beli', body:
        p('Kita pakai toko buku daring. Semua angka contoh, dan sengaja dibuat bulat supaya mudah dihitung. Saldo awal 150.000. Kamu membeli buku resep 60.000 dan kamus 40.000, lalu memakai potongan 20.000 untuk seluruh pesanan.') +
        table(['Barang', 'Harga', 'Bagian potongan', 'Dibayar'],
          ['Buku resep', '60.000', '12.000', '48.000'],
          ['Kamus', '40.000', '8.000', '32.000'],
          ['Jumlah', '100.000', '20.000', '80.000']) +
        p('Saldo setelah membeli harus 70.000. Kolom ketiga membagi potongan menurut porsi harga. Kamu akan membutuhkannya sebentar lagi. Kalau kode kalian tidak menyimpan pembagian seperti itu, tandai, karena pembatalan sebagian akan menebaknya.') },
      { id: 'batal', title: 'Langkah 3 dan 4: batalkan sebagian, lalu sisanya', body:
        p('Batalkan kamus saja. Uang yang kembali harus 32.000, yaitu yang benar-benar dibayar untuk kamus. Saldonya menjadi 102.000. Kalau yang kembali 40.000, toko baru saja memberi hadiah 8.000.',
          'Lalu batalkan buku resep. Kembali 48.000, saldo 150.000. Cocok dengan angka pertama di kertas.') +
        story('Kertas ujimu', 'Tulis angka yang seharusnya sebelum melihat layar.',
          { at: 'Awal', title: '150.000', text: 'Angka yang harus kamu temui lagi di akhir.', tag: 'patokan' },
          { at: 'Beli', title: '70.000', text: 'Berkurang 80.000 setelah potongan.', mood: 'down' },
          { at: 'Batal 1', title: '102.000', text: 'Kamus kembali 32.000.', mood: 'up' },
          { at: 'Batal 2', title: '150.000', text: 'Buku resep kembali 48.000.', mood: 'up', tag: 'cocok' }) +
        p('Ulangi dari awal dengan urutan pembatalan dibalik. Hasil akhirnya harus sama. Kalau urutan mengubah jumlah, ada perhitungan yang bergantung pada pesanan tersisa, padahal seharusnya bergantung pada yang dibayar.') },
      { id: 'potongan', title: 'Langkah 5: bagaimana nasib potongannya?', body:
        p('Uangnya sudah benar, sekarang voucher atau kodenya. Ada beberapa aturan yang masuk akal, dan kode harus mengikuti salah satunya dengan sengaja:') +
        ul('Pesanan batal seluruhnya, voucher kembali selama belum lewat masa berlakunya.',
          'Pesanan batal sebagian, voucher tetap dianggap terpakai.',
          'Voucher hangus begitu dipakai, dan orang diberi tahu sebelum membayar.') +
        p('Kesalahan yang mahal terjadi ketika uang dikembalikan sebesar harga penuh ' + b('dan') + ' vouchernya ikut pulang. Dengan angka tadi, pembatalan pertama saja sudah membuat saldo 170.000. Pakai lagi voucher yang kembali itu, batalkan sekali lagi, dan saldonya menjadi 190.000. Kalau saldo naik 20.000 di setiap putaran, kamu menemukan mesin pencetak uang.',
          'Kalau aturannya belum ada, jangan memilihnya sendirian. Tanyakan kepada orang keuangan atau pemilik produk, lalu tulis jawabannya di tiket.') },
      { id: 'ganjil', title: 'Sekarang pakai angka yang tidak ramah', body:
        p('Angka bulat menyembunyikan pembulatan. Bagi potongan 10.000 ke tiga buku berharga sama. Setiap buku mendapat 3.333, dan jumlahnya 9.999. Satu rupiah tidak punya rumah.',
          'Biasanya sisa itu dititipkan ke barang terakhir, sehingga pembagiannya 3.333, 3.333, dan 3.334. Yang penting, pembagian dihitung sekali saat membeli lalu disimpan. Kalau dihitung ulang saat membatalkan, selisih satu rupiah bisa muncul dan membuat laporan tidak pernah cocok.',
          'Tambahkan juga ongkos kirim dan biaya layanan kalau ada. Dua hal itu sering punya aturan pengembalian sendiri. Kalau biaya layanan memang tidak dikembalikan, angka akhir yang benar adalah saldo awal dikurangi biaya itu. Tulis angkanya di kertas sebelum menguji.') },
      { id: 'daftar', title: 'Daftar untuk dibawa', body:
        checks('Menguji jalan pulang uang',
          'Saldo awal tertulis di kertas sebelum apa pun ditekan.',
          'Batal penuh mengembalikan saldo ke angka pertama, dikurangi biaya yang menurut aturan memang tidak kembali.',
          'Batal sebagian mengembalikan yang dibayar, tidak sebesar harga label.',
          'Urutan pembatalan tidak mengubah hasil akhir.',
          'Nasib potongannya sesuai aturan yang tertulis.',
          'Tombol batal yang ditekan dua kali hanya mengembalikan sekali.') +
        p('Fitur yang tidak menyentuh jumlah uang tidak membutuhkan ini. Begitu ada diskon, poin, atau biaya tambahan, luangkan setengah jam. Setelah perhitungannya mantap, pindahkan contoh di atas menjadi tes otomatis, lengkap dengan kasus tiga buku tadi.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w42-24-rilis-yang-untung-ditunda',
    title: 'Rilis yang Untungnya Ditunda',
    excerpt: 'Ingat satu rilis yang ditahan pada saat terakhir. Lihat lagi siapa yang bicara, bagaimana ruangan bereaksi, dan apa yang membuat orang berani berkata “jangan dulu”.',
    tags: ['Refleksi', 'Rilis'],
    lead: 'Penundaan yang menyelamatkan jarang dirayakan. Bug-nya tidak pernah terjadi, jadi ceritanya cepat hilang. Sayang sekali, sebab di dalamnya ada banyak hal tentang timmu.',
    sections: [
      { id: 'ingat', title: 'Pilih satu kejadian', body:
        p('Cari rilis yang hampir berangkat, lalu ditahan. Kalau tidak punya, pakai kebalikannya: rilis yang seharusnya ditahan tetapi dibiarkan terbit. Keduanya bisa dipakai untuk pertanyaan yang sama.',
          'Tulis empat fakta tanpa penilaian: apa yang ditemukan, kapan, oleh siapa, dan kepada siapa ia mengatakannya pertama kali. Fakta terakhir sering mengejutkan. Kadang temuannya sudah dibisikkan kepada seseorang dua hari sebelumnya, dan berhenti di sana.') },
      { id: 'berani', title: 'Siapa yang berani, dan dengan modal apa?', body:
        p('Berkata “jangan dulu” kepada ruangan yang sedang bersemangat punya harga. Coba ingat apa yang dimiliki orang itu ketika mengatakannya.') +
        table(['Modalnya', 'Yang ditunjukkan', 'Kalau modal itu tidak ada'],
          ['Jabatan', 'Orang mendengar pangkatnya', 'Temuan dari anak baru mungkin sudah hilang'],
          ['Bukti yang jelas', 'Angka lebih kuat daripada suasana', 'Kekhawatiran tanpa contoh mudah ditepis'],
          ['Hubungan baik', 'Ia percaya tidak akan dimarahi', 'Ia memilih diam dan berharap'],
          ['Keras kepala', 'Ia membayar sendiri biayanya', 'Suatu hari ia akan lelah']) +
        p('Baris pertama dan terakhir patut membuatmu waspada. Tim yang aman tidak seharusnya bergantung pada pangkat atau pada orang yang rela dianggap menyebalkan.') },
      { id: 'ruangan', title: 'Apa reaksi pertama ruangan itu?', body:
        p('Pilih yang paling dekat dengan ingatanmu.') +
        ul(b('“Seberapa parah?”') + ' Tanda yang sehat. Orang ingin mengukur sebelum memutuskan.',
          b('“Kenapa baru sekarang?”') + ' Wajar, tetapi waktunya keliru. Pertanyaan ini berguna setelah semuanya beres. Diucapkan di awal, ia terdengar sebagai hukuman bagi orang yang bicara.',
          b('“Siapa yang ngerjain?”') + ' Orang berikutnya akan berpikir panjang sebelum melapor.',
          b('Diam.') + ' Mungkin semua orang sudah tahu dan menunggu orang lain mengatakannya.') +
        p('Lalu tanyakan reaksimu sendiri. Kamu berada di ruangan itu juga. Apa yang kamu katakan, dan apa yang kamu pikirkan tetapi tidak kamu ucapkan?') },
      { id: 'kamu', title: 'Kalau kamu yang pernah mengatakannya', body:
        p('Ingat jarak antara menemukan dan mengucapkan. Berapa lama kamu ragu? Apa yang akhirnya membuatmu yakin?',
          'Banyak orang menunggu sampai benar-benar pasti. Padahal temuan yang belum pasti pun boleh disampaikan, asalkan ditandai begitu.') +
        anatomy('Kalimat untuk temuan yang belum pasti', 'Tiap bagian menurunkan taruhannya, sehingga lebih mudah diucapkan.',
          ['Aku belum yakin,', 'Jujur tentang tingkat kepastian, jadi kamu tidak harus benar.'],
          ['tapi nilai siswa bisa tertukar kalau dua guru menyimpan bareng.', 'Akibatnya konkret. Orang tahu apa yang dipertaruhkan.'],
          ['Kasih aku dua puluh menit untuk memastikan?', 'Permintaannya kecil dan ada batas waktunya.']) +
        p('Menahan rilis dua puluh menit jauh lebih mudah disetujui daripada menahannya tanpa batas. Kalau dugaanmu keliru, hampir tidak ada yang rugi.') },
      { id: 'pola', title: 'Baca apa yang dikatakan jawabanmu', body:
        p('Kalau penyelamatnya selalu orang yang sama, tim itu beruntung, dan keberuntungan seperti itu tidak bisa dijadwalkan. Tanyakan apa yang ia lihat dan orang lain tidak, lalu jadikan bagian dari daftar periksa.',
          'Kalau temuannya selalu datang di hari terakhir, mungkin di hari terakhirlah untuk pertama kalinya seseorang memakai semuanya dari awal sampai akhir. Percobaan utuh itu bisa dipindahkan beberapa hari lebih awal tanpa biaya besar.',
          'Kalau kamu tidak bisa mengingat satu pun penundaan, ada dua bacaan. Rilismu memang kecil dan aman, atau orang-orang menyimpan keraguannya. Cara mengetahuinya adalah bertanya langsung kepada orang yang paling pendiam di tim, berdua saja.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Pada rilis berikutnya, sediakan satu menit sebelum tombolnya ditekan. Ajukan satu pertanyaan kepada semua orang yang terlibat:') +
        quote('“Ada yang membuatmu ragu, walau belum bisa dibuktikan?”') +
        p('Tunggu lebih lama daripada yang terasa nyaman. Mungkin tidak ada yang bicara, dan rilisnya berjalan seperti biasa. Mungkin seseorang berdeham dan menyebut nilai yang tertukar.',
          'Dan kalau kamu masih ingat siapa yang dulu berani menahan rilis itu, kabari ia bahwa kejadiannya kamu ingat. Kemungkinan besar belum pernah ada yang mengatakannya.') },
    ],
  },
];
