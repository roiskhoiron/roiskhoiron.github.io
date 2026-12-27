import { p, ul, ol, b, quote, table, vs, checks, story, chat, anatomy, quad, dots, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w42-01-lima-kali-dibuka-lagi',
    title: 'Lima Kali Dibuka Lagi: Apa yang Sedang Dikatakan Tiketmu',
    excerpt: 'Angka lima di pojok tiket terasa seperti nilai merah. Kalau kelima catatannya dibaca berurutan, yang muncul adalah peta fitur yang selama ini tidak terlihat.',
    tags: ['QA', 'Kualitas'],
    lead: 'Tiket yang sama dibuka lagi, dan kamu sudah tahu siapa pelakunya sebelum membaca namanya. Sebelum menghela napas, coba lihat apa yang sebenarnya dibawa pulang oleh tiket itu.',
    sections: [
      { id: 'angka', title: 'Fitur kecil dengan riwayat panjang', body:
        p('Fiturnya terdengar ringan: di aplikasi dompet belanja, orang memilih voucher, total berkurang, lalu membayar dengan saldo. Kamu menutup tiketnya hari Senin dan sudah memikirkan pekerjaan berikutnya. Lalu tiket itu pulang. Lagi, dan lagi.') +
        story('Riwayat satu tiket', 'Contoh catatan QA untuk fitur “Pakai voucher saat bayar”.',
          { at: 'Catatan 1', title: 'Keranjang dikosongkan', text: 'Voucher masih menempel di keranjang yang kosong.' },
          { at: 'Catatan 2', title: 'Voucher lebih besar', text: 'Total belanja menjadi minus.', mood: 'down' },
          { at: 'Catatan 3', title: 'Tombol ditekan cepat', text: 'Dua voucher terpasang sekaligus.' },
          { at: 'Catatan 4', title: 'Mundur dari halaman bayar', text: 'Voucher hangus, padahal belum membayar.', mood: 'down' },
          { at: 'Catatan 5', title: 'Jam HP dimundurkan', text: 'Voucher yang sudah lewat masih diterima.', tag: 'yang ini terasa aneh' }) +
        p('Di titik kelima, yang terasa biasanya lelah bercampur malu. Papan rilis menunjukkan hari Jumat, dan tiketmu masih berwarna merah. Wajar kalau yang pertama kamu lihat adalah angkanya.') },
      { id: 'angka-bisu', title: 'Jumlah kembalinya hampir tidak bercerita', body:
        p('Angka lima hanya memberi tahu bahwa pekerjaannya belum selesai. Ia tidak menjelaskan apakah kodenya rapuh, permintaannya kabur, atau fiturnya memang lebih besar daripada judulnya. Tiga penyebab itu butuh obat yang berbeda.',
          'Kalau kamu berhenti di angka, reaksi yang tersedia juga cuma dua: bekerja lebih cepat supaya tiketnya segera tertutup, atau bekerja lebih hati-hati tanpa tahu harus berhati-hati di sebelah mana. Keduanya cenderung menghasilkan kembalinya yang keenam.',
          'Isi catatannya jauh lebih cerewet daripada jumlahnya. Untuk mendengarnya, susun semuanya berdampingan, lalu tanyakan satu hal pada tiap baris: ' + b('bagian mana dari fitur ini yang sedang ditunjuk?')) +
        p('Ada kerugian lain. Angka mudah dibandingkan antarorang, jadi tiketmu yang kembali lima kali terlihat lebih buruk daripada tiket rekan yang kembali sekali. Padahal rekanmu mungkin mengganti teks di satu layar, sedangkan kamu mengurus potongan harga yang menyentuh saldo. Membandingkan keduanya seperti membandingkan jumlah belokan di gang dan di jalan pegunungan.') },
      { id: 'peta', title: 'Membaca lima catatan sebagai peta', body:
        table(['Catatan', 'Yang disentuh', 'Pertanyaan di baliknya'],
          ['Keranjang kosong', 'Umur voucher', 'Kapan voucher harus lepas sendiri?'],
          ['Total minus', 'Batas angka', 'Berapa potongan terbesar yang boleh?'],
          ['Ketukan ganda', 'Permintaan berulang', 'Apa jadinya kalau perintah datang dua kali?'],
          ['Mundur', 'Saat voucher dianggap terpakai', 'Terpakai ketika dipilih, atau ketika dibayar?'],
          ['Jam HP', 'Siapa yang menentukan waktu', 'Jam siapa yang dipercaya?']) +
        p('Sekarang kelihatan bahwa kelima catatan menunjuk satu hal yang sama besar: ' + b('siklus hidup voucher') + '. Kapan ia menempel, kapan ia lepas, kapan ia habis, dan siapa yang memutuskan. Judul tiketnya bilang “pakai voucher”, sementara pekerjaan sungguhannya adalah mengurus sebuah benda bernilai uang dari dipilih sampai habis.',
          'Kalau siklus itu digambar dulu di kertas, catatan pertama, ketiga, dan keempat bisa dijawab oleh satu keputusan: voucher ditandai “dipesan” saat dipilih, dan baru “terpakai” ketika pembayaran berhasil. Tanpa gambar, kamu menambal setiap catatan di tempat ia muncul, dan tambalannya bisa saling bertabrakan.') },
      { id: 'aneh', title: 'Catatan yang paling aneh sering paling berharga', body:
        p('Catatan kelima mengundang bantahan. Siapa yang memundurkan jam HP demi voucher? Tahan sebentar dan buka kodenya. Kalau masa berlaku diperiksa di aplikasi memakai jam HP, dan server menerima begitu saja, maka seluruh aturan masa berlaku bergantung pada jam milik orang lain.',
          'Langkah yang janggal tadi membuka anggapan yang tidak pernah kamu tulis: bahwa jam di semua HP benar. Catatan yang biasa menunjukkan lubang di jalan. Catatan yang aneh kadang menunjukkan bahwa jalannya dibangun di tanah yang salah.') +
        p('Perbaikannya pun berbeda kelas. Menambal catatan biasa berarti menambah satu pengecekan. Menjawab catatan kelima berarti memindahkan keputusan ke server, yang memakai jamnya sendiri. Begitu dipindahkan, sederet masalah yang belum pernah dilaporkan ikut selesai: HP yang jamnya terlambat, HP yang baru kembali dari luar negeri, dan aplikasi versi lama yang belum mengenal aturan baru.',
          'Jadi ketika sebuah catatan membuatmu berkata “mana ada”, tandai catatan itu. Bisa saja ia memang tidak penting. Namun kalau penting, letaknya biasanya di fondasi.') },
      { id: 'lakukan', title: 'Yang bisa kamu lakukan pada kembalinya berikutnya', body:
        ol(b('Baca semua catatan lama lebih dulu,') + ' termasuk yang sudah diperbaiki. Catatan terbaru jarang berdiri sendiri.',
          b('Tulis satu kalimat tentang benang merahnya.') + ' Misalnya: “Semua ini tentang kapan voucher dianggap terpakai.”',
          b('Tebak catatan berikutnya.') + ' Dari benang merah tadi, apa yang belum dicoba? Untuk voucher, mungkin dua HP dengan akun yang sama.',
          b('Kabari QA dugaanmu.') + ' “Sepertinya semuanya soal siklus voucher. Aku mau rapikan di situ dulu, ada yang mau ditambah?”') +
        p('Langkah ketiga mengubah posisimu. Kamu tidak lagi menunggu tiket pulang membawa kejutan, karena kamu ikut mencari kejutannya.') },
      { id: 'batas', title: 'Kalau petanya kosong', body:
        p('Tidak setiap riwayat menyimpan pola. Lima catatan tentang salah ketik, jarak, dan warna mungkin hanya berarti layarnya belum sempat dirapikan. Selesaikan sekaligus, dan jangan paksa muncul teori besar.',
          'Ada juga tiket yang terus dibuka karena permintaannya berubah di tengah jalan. Itu lebih tepat dicatat sebagai tiket baru, supaya riwayat lama tetap jujur bercerita tentang fiturnya.',
          'Selain dua keadaan itu, perlakukan tiket yang kembali seperti kurir yang rajin. Ia mengetuk lagi karena masih ada paket yang belum kamu buka.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w42-02-pemberitahuan-yang-sudah-hafal',
    title: 'Pemberitahuan yang Bunyinya Sudah Kamu Hafal',
    excerpt: 'Tiketmu dibuka lagi dan jarimu sudah mengetik bantahan. Kenali sepuluh menit yang menentukan apakah percakapan ini berakhir di perbaikan atau perdebatan.',
    tags: ['QA', 'Komunikasi'],
    lead: '“Tiket dibuka kembali.” Tiga kata, dan perutmu langsung menegang. Balasannya bahkan sudah setengah jadi di kepala sebelum catatannya selesai kamu baca.',
    sections: [
      { id: 'kenali', title: 'Momen ketika balasan mendahului bacaan', body:
        p('Ambil contoh pendaftaran pasien di sebuah klinik. Tiketnya sudah dikembalikan tiga kali. Catatan yang keempat berbunyi: “Kalau tanggal lahir diisi lalu HP diputar, tanggalnya hilang.”') +
        chat('Dua balasan yang mungkin', 'Yang pertama ditulis dalam sepuluh detik. Yang kedua butuh sepuluh menit.',
          { who: 'QA', text: 'Tanggal lahir hilang kalau HP diputar.' },
          { who: 'Kamu, cepat', text: 'Siapa yang muter HP pas daftar?', me: true },
          { who: 'Kamu, nanti', text: 'Terulang di HP-ku. Kolom lain ternyata ikut hilang.', me: true }) +
        p('Balasan cepat terasa memuaskan selama kira-kira satu menit. Setelah itu kamu punya bug yang masih hidup, ditambah satu orang yang akan berpikir dua kali sebelum menulis catatan berikutnya.') },
      { id: 'terjadi', title: 'Apa yang sedang terjadi di kepalamu', body:
        p('Menutup tiket memberi rasa selesai. Kamu sudah melepas bebannya dan memindahkan perhatian ke pekerjaan lain. Ketika tiket itu dibuka lagi, kamu harus mengambil kembali beban yang sudah diletakkan, dan itu terasa seperti kehilangan.',
          'Di atasnya ada lapisan kedua: pandangan orang lain. Tiket punya riwayat yang bisa dibaca satu tim, jadi pengembalian keempat terasa seperti pengumuman. Dorongan membela diri muncul dari sana, jauh sebelum kamu menilai apakah catatannya benar.',
          'Mengetahui hal ini tidak menghapus rasanya. Gunanya supaya kamu tidak salah mengira rasa itu sebagai pendapat teknis.') +
        p('Ada hitungan waktu juga di sana. Sore ini kamu sudah merencanakan pekerjaan lain, dan tiket yang pulang menggeser semuanya. Kesalmu mungkin tertuju pada jadwal, tetapi yang kebetulan berdiri di depan pintu adalah nama penulis catatannya.') },
      { id: 'tanda', title: 'Tanda bahwa kamu belum siap membalas', body:
        ul('Kamu membalas dengan pertanyaan yang tidak butuh jawaban, seperti “masa sih?”.',
          'Kamu menyebut tenggat lebih dulu daripada masalahnya.',
          'Kamu menulis “di HP-ku aman” tanpa mengulang langkah yang tertulis.',
          'Kamu mencari siapa yang salah menulis permintaan, padahal belum membuka kodenya.') +
        p('Kalau satu saja cocok, simpan draf balasannya. Draf itu boleh dikirim nanti, setelah kamu tahu apa yang terjadi. Anehnya, hampir tidak ada orang yang masih mau mengirimnya.') },
      { id: 'sepuluh', title: 'Sepuluh menit yang lebih berguna', body:
        ol(b('Dua menit membaca.') + ' Baca catatan sampai habis, termasuk versi aplikasi dan jenis perangkatnya. Banyak perdebatan lahir dari versi yang berbeda.',
          b('Empat menit mengulang.') + ' Ikuti langkahnya persis, dengan urutan yang sama. Jangan memperbaiki urutannya supaya “lebih wajar”.',
          b('Dua menit melebar.') + ' Coba satu hal di sebelahnya. Kalau tanggal lahir hilang, apakah nama dan nomor telepon juga hilang?',
          b('Dua menit mengabari.') + ' Tulis apa yang kamu lihat, lalu kapan kamu akan melanjutkan.') +
        p('Pada contoh klinik tadi, menit keenam sudah membuka cerita yang sebenarnya. Memutar HP hanya salah satu cara agar halaman dibuat ulang oleh sistem. Pasien yang menerima telepon di tengah pengisian, lalu kembali ke aplikasi di HP yang memorinya sempit, bisa kehilangan isian yang sama. Itu kejadian yang jauh lebih lazim di ruang tunggu.') },
      { id: 'balasan', title: 'Balasan yang bisa kamu pakai', body:
        p('Dua keadaan ini paling sering muncul setelah sepuluh menit itu.') +
        quote(b('Kalau terulang:') + ' “Terulang di HP-ku. Penyebabnya isian tidak disimpan saat halaman dibuat ulang, jadi kolom lain juga kena. Kuperbaiki sekalian, besok siang kukabari.”') +
        quote(b('Kalau tidak terulang:') + ' “Sudah kuikuti langkahnya di versi [nomor versi], isiannya masih ada. Boleh tahu jenis HP-nya, atau kita coba bareng lima menit?”') +
        p('Balasan kedua penting. “Tidak terulang di tempatku” boleh menjadi awal penyelidikan, asalkan disertai apa yang sudah kamu coba dan ajakan untuk mencocokkan.') +
        p('Perhatikan bahwa keduanya menyebut apa yang sudah kamu lakukan sebelum menyebut pendapatmu. Urutan itu membuat orang yang membaca tahu bahwa catatannya ditanggapi, bahkan ketika kesimpulanmu berbeda dengan kesimpulannya.',
          'Kalau setelah dicoba bersama ternyata perilakunya memang disengaja, tulis juga alasannya di tiket. Enam bulan lagi, orang lain akan memutar HP di halaman yang sama dan bertanya hal yang serupa. Jawabanmu hari ini akan menghemat satu putaran untuknya.') },
      { id: 'pengecualian', title: 'Kapan boleh langsung bereaksi', body:
        p('Kalau catatannya berkata uang pengguna terpotong dua kali dan fiturnya sudah terbit, jangan duduk sepuluh menit merapikan perasaan. Hentikan dulu kerusakannya, kabari orang yang perlu tahu, dan selidiki sambil jalan.',
          'Sebaliknya, untuk catatan yang isinya satu huruf salah, semua langkah tadi berlebihan. Perbaiki, sebut versinya, selesai.',
          'Sisanya berada di tengah. Pada pengembalian yang berikutnya, cukup ingat satu urutan: ulangi dulu, baru balas. Perutmu boleh tetap menegang, jarimu saja yang disuruh menunggu.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w42-03-menyebar-atau-menumpuk',
    title: 'Catatan QA yang Menyebar dan yang Menumpuk Punya Arti Berbeda',
    excerpt: 'Lima temuan di lima tempat dan lima temuan yang mirip meminta tindakan yang berlawanan. Cara membaca bentuk kumpulan catatan sebelum mulai menambal.',
    tags: ['QA', 'Pemecahan masalah'],
    lead: 'Dua tiket sama-sama dikembalikan lima kali. Yang satu perlu akar yang dicabut, yang satunya perlu dipecah menjadi beberapa pekerjaan. Dari angkanya saja, kamu tidak akan bisa membedakannya.',
    sections: [
      { id: 'bentuk', title: 'Lihat bentuk kumpulannya', body:
        p('Taruh semua catatan sebuah tiket di satu halaman dan perhatikan jaraknya satu sama lain. Ada dua bentuk yang mudah dikenali.') +
        fig('Dua bentuk, dua dugaan', 'Dugaan ini titik awal penyelidikan, dan masih harus dicocokkan dengan kodenya.',
          row(node('Menumpuk', 'Catatan mirip satu sama lain'), arr(), node('Satu akar', 'Belum disentuh', true)),
          row(node('Menyebar', 'Catatan di tempat berbeda'), arr(), node('Lingkup besar', 'Fitur lebih luas dari judulnya', true))) +
        p('Prinsipnya: ' + b('jumlah pengembalian mengukur lelahmu, bentuk catatannya menunjukkan arah kerjamu.') + ' Bentuk itu menentukan apakah kamu perlu menggali lebih dalam atau melebarkan pandangan.') },
      { id: 'contoh', title: 'Dua tiket di aplikasi absensi sekolah', body:
        p('Tiket pertama tentang rekap kehadiran. Catatannya: jumlah hadir salah di akhir bulan, salah untuk siswa pindahan, salah kalau dibuka dari HP guru lain. Layarnya berbeda-beda, tetapi keluhannya sama: ' + b('jumlah hadir salah') + '. Kemungkinan besar angka itu dihitung di beberapa tempat dengan aturan yang tidak persis sama. Memperbaiki tiap layar akan memberi tiga jawaban yang kebetulan cocok, sampai layar keempat dibuat.',
          'Tiket kedua tentang izin tidak masuk. Catatannya: foto surat terlalu besar, orang tua tidak menerima kabar, wali kelas pengganti tidak bisa menyetujui, dan tanggal izin bisa mundur ke tahun lalu. Tidak ada kemiripan di antara empat catatan itu. Tiket yang judulnya “form izin” ternyata memuat unggah berkas, pemberitahuan, hak akses, dan aturan tanggal.',
          'Untuk tiket pertama, berhentilah menambal dan cari satu tempat yang seharusnya menghitung kehadiran. Untuk tiket kedua, pecah menjadi empat pekerjaan yang masing-masing bisa diselesaikan dan diuji sendiri.') +
        p('Bedanya terasa di taksiran juga. Tiket pertama bisa selesai dengan satu perubahan di tempat yang tepat, asal kamu menemukan tempat itu. Tiket kedua tidak punya jalan pintas. Empat pekerjaan tetap empat pekerjaan, dan jadwalnya harus mengakui itu.') },
      { id: 'kenapa', title: 'Kenapa cara baca ini bekerja', body:
        p('Kesalahan dalam kode jarang tersebar acak. Satu anggapan yang keliru dipakai di banyak tempat, lalu muncul sebagai banyak gejala. Gejalanya terlihat mirip karena induknya sama.',
          'Sementara itu, fitur yang menyentuh banyak bagian membawa banyak anggapan berbeda, dan masing-masing bisa keliru dengan caranya sendiri. Hasilnya adalah catatan yang tidak saling mengenal.',
          'Orang di luar kode, termasuk QA, hanya bisa melaporkan gejala. Tugas menghubungkan gejala ke induknya jatuh kepadamu, karena kamulah yang bisa melihat kedua sisinya.') },
      { id: 'bengkel', title: 'Montir sudah lama memakainya', body:
        p('Seorang pemilik motor datang ke bengkel tiga kali. Lampu redup, klakson lemah, mesin susah dinyalakan. Montir yang teliti tidak mengganti lampu, klakson, dan busi satu per satu. Ketiganya bergantung pada kelistrikan, jadi ia memeriksa aki lebih dulu.',
          'Pemilik motor lain datang dengan rem berdecit, spion longgar, dan jok sobek. Mencari satu akar di sana hanya membuang waktu. Motor itu memang sudah lama tidak dirawat, dan daftarnya harus dikerjakan butir demi butir.',
          'Montir melihat susunan keluhannya sebelum mengambil kunci pas. Kamu bisa melakukan hal serupa sebelum membuka editor.') +
        p('Yang menarik, ia juga bertanya sejak kapan. Tiga keluhan yang muncul di pekan yang sama menguatkan dugaan satu akar. Tiga keluhan yang menumpuk selama setahun menguatkan dugaan sebaliknya. Kamu punya alat yang sama di riwayat perubahan kode: lihat apakah gejala-gejala itu mulai muncul setelah satu perubahan tertentu.') },
      { id: 'retak', title: 'Di mana cara ini bisa menipu', body:
        table(['Jebakan', 'Yang sebenarnya terjadi', 'Penawarnya'],
          ['Catatan mirip karena penguji mengulang jalur yang sama', 'Yang menumpuk adalah perhatiannya', 'Tanyakan bagian mana yang belum dicoba'],
          ['Catatan tampak menyebar', 'Akarnya ada di lapisan bersama, misalnya penyimpanan data', 'Periksa kapan masing-masing mulai terjadi'],
          ['Baru ada dua catatan', 'Terlalu sedikit untuk disebut pola', 'Perbaiki dulu, simpan dugaannya']) +
        p('Baris kedua paling licik. Kalau empat hal yang tampak tidak berhubungan rusak setelah perubahan yang sama, waktu kejadiannya menjadi petunjuk yang lebih kuat daripada tempatnya.') +
        p('Karena itu, perlakukan bentuk catatan sebagai dugaan yang harus dibuktikan. Kalau kamu yakin ada satu akar, sebutkan akarnya, lalu tunjukkan bagaimana ia menghasilkan setiap gejala. Kalau ada satu gejala yang tidak bisa dijelaskan, mungkin kamu sedang melihat dua masalah yang kebetulan bertetangga.') },
      { id: 'pakai', title: 'Pertanyaan yang memisahkan keduanya', body:
        p('Pada pengembalian ketiga, sebelum menulis perbaikan, jawab satu pertanyaan ini: “Kalau aku hanya boleh mengubah satu tempat di kode, apakah semua catatan ini ikut hilang?”',
          'Jawaban “ya” berarti kamu sudah menemukan akarnya, dan perbaikan di sana lebih murah daripada tiga tambalan. Jawaban “mustahil” berarti tiketnya terlalu gemuk. Ajak timmu memecahnya, dan sampaikan bahwa taksiran awal dibuat untuk judulnya saja.',
          'Kalau jawabannya “tidak tahu”, itu juga petunjuk yang jujur. Kamu belum cukup mengenal bagian itu untuk menambalnya, jadi telusuri dulu dari mana datanya berasal.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w42-04-tidak-ada-yang-memakainya-begitu',
    title: 'Mitos: “Tidak Ada Orang yang Memakainya Begitu”',
    excerpt: 'Langkah QA memang sering janggal, karena ia mencari jalan tercepat menuju masalah. Terjemahkan langkahnya ke keadaan biasa sebelum menutup catatannya.',
    tags: ['QA', 'Pengguna'],
    lead: 'Mode pesawat dinyalakan, tombol ditekan tujuh kali, aplikasi ditutup paksa, dibuka lagi. Membaca langkah seperti ini, siapa pun tergoda menulis: “Pengguna normal tidak begini.”',
    sections: [
      { id: 'benar-rasanya', title: 'Kenapa kalimat itu terasa masuk akal', body:
        p('Kamu punya gambaran tentang pemakai aplikasimu, dan orang di gambaran itu tenang. Ia duduk, sinyalnya penuh, baterainya cukup, dan ia menekan tombol satu kali lalu menunggu. Langkah QA tidak cocok dengan orang itu, sehingga terlihat seperti kasus buatan.',
          'Sebagian dari penilaianmu benar. Hampir tidak ada orang yang sengaja menyalakan mode pesawat tepat setelah memesan tiket kereta. Yang keliru adalah kesimpulannya, karena kamu menilai ' + b('langkahnya') + ', padahal yang dilaporkan adalah ' + b('akibatnya') + '.') +
        p('Ada juga bias dari meja kerjamu. HP yang kamu pakai cenderung baru, jaringannya cepat, dan kamu mencoba aplikasi itu sambil duduk. Setelah ratusan kali begitu, pemakaian yang tenang terasa seperti satu-satunya pemakaian yang ada.') },
      { id: 'jalan-pintas', title: 'Langkah aneh adalah jalan pintas', body:
        p('Penguji tidak mungkin menunggu di dalam kereta sampai sinyalnya hilang di terowongan. Ia menyalakan mode pesawat karena itu meniru terowongan dalam satu detik. Begitu juga dengan mengubah jam, memutar layar, atau menutup paksa aplikasi. Semuanya cara cepat untuk menciptakan keadaan yang di dunia nyata datang sendiri.') +
        vs('Terjemahan langkah janggal', 'Yang ditulis QA', 'Yang terjadi di luar sana',
          ['Mode pesawat setelah menekan Bayar', 'Kereta masuk terowongan'],
          ['Tombol ditekan tujuh kali', 'Layar lambat, orang tidak yakin'],
          ['Aplikasi ditutup paksa', 'Baterai habis, atau ada telepon'],
          ['Jam HP diubah', 'Jam salah setel, atau pindah zona waktu'],
          ['Nama 200 huruf', 'Alamat lengkap ditempel di kolom nama']) +
        p('Setelah diterjemahkan, kolom kanan berisi hari yang biasa saja.') +
        p('Satu langkah buatan malah sering mewakili beberapa kejadian sekaligus. Menutup paksa aplikasi, misalnya, mewakili baterai habis, sistem yang membersihkan memori, dan anak kecil yang merebut HP. Penguji cukup menulis satu langkah yang paling mudah diulang, karena langkah yang mudah diulang akan memudahkanmu memperbaikinya.') },
      { id: 'biaya', title: 'Yang dibayar kalau catatannya ditutup', body:
        p('Kembali ke tiket kereta. Catatan QA berbunyi: “Bayar, nyalakan mode pesawat, buka lagi. Pesanan hilang, saldo berkurang.” Kamu menutupnya dengan alasan tidak wajar. Beberapa hari setelah terbit, orang yang membayar menjelang terowongan mengalami hal yang sama. Mereka tidak menyebut mode pesawat. Laporannya berbunyi, “Uang saya hilang, tiketnya tidak ada.”',
          'Laporan itu jauh lebih sulit ditelusuri. Tidak ada urutan langkah, tidak ada versi, dan pengirimnya sedang panik di peron. Bug-nya persis sama dengan yang tertulis rapi di tiket yang kamu tutup.',
          'Biaya lainnya lebih senyap. Penguji yang catatannya berkali-kali ditolak karena “tidak wajar” akan belajar menahan temuan yang aneh, dan yang aneh justru sulit kamu temukan sendiri.') },
      { id: 'ganti', title: 'Satu pertanyaan sebagai penggantinya', body:
        p('Sebelum menolak, tanyakan: ' + b('keadaan biasa apa yang menghasilkan akibat yang sama?') + ' Beri dirimu dua menit untuk mencari satu. Biasanya ketemu dalam setengahnya.',
          'Kalau kamu buntu, tanyakan kepada penulis catatannya dengan nada ingin tahu: “Keadaan apa yang kamu bayangkan waktu mencoba ini?” Penguji yang berpengalaman hampir selalu punya jawabannya, hanya saja jarang ditulis karena dianggap sudah jelas.') +
        quad('Seberapa serius catatan aneh ini?', 'Kejadiannya boleh jarang. Kalau akibatnya berat, ia tetap di urutan depan.',
          ['Jarang terjadi', 'Sering terjadi'], ['Akibat berat', 'Akibat ringan'],
          [['Tetap perbaiki', 'Uang terpotong tanpa tiket'], ['Perbaiki sekarang', 'Pesanan dobel saat layar lambat'], ['Catat, boleh menunggu', 'Ikon bergeser di layar terbelah'], ['Rapikan bersama', 'Teks terpotong di HP kecil']], 0) +
        p('Perhatikan juga kotak kiri atas pada peta itu. Di sanalah banyak catatan aneh berada: jarang, tetapi sekali terjadi, seseorang kehilangan uang atau data. Untuk kotak ini, pertanyaan “seberapa sering?” kurang membantu. Pertanyaan yang lebih baik adalah “kalau terjadi sekali, apakah orang itu masih bisa pulih sendiri?” Kalau jawabannya tidak, sediakan jalan pulihnya, atau perbaiki penyebabnya sebelum terbit.') },
      { id: 'saat-benar', title: 'Kapan kalimat itu memang benar', body:
        p('Ada temuan yang tidak punya padanan sehari-hari. Kalau sebuah masalah hanya muncul ketika orang membongkar aplikasi di HP-nya sendiri, dan yang rusak hanya tampilan di HP itu, menundanya adalah keputusan yang sehat. Begitu juga dengan perangkat yang memang sudah tidak kalian dukung.',
          'Hati-hati dengan satu perkecualian. Kalau bongkaran itu membuat orang bisa mengubah harga atau melihat data milik orang lain, jarangnya pelaku tidak lagi menenangkan. Satu orang yang berniat sudah cukup.',
          'Apa pun keputusannya, tulis alasannya di tiket. “Ditunda karena hanya tampilan, hanya di perangkat yang tidak didukung” bisa dibaca ulang tahun depan. “Tidak wajar” hanya merekam suasana hatimu hari itu.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w42-05-empat-langkah-sebelum-memperbaiki',
    title: 'Empat Langkah Saat Tiketmu Dikembalikan',
    excerpt: 'Ulangi, tulis akibatnya, cari saudaranya, baru perbaiki. Satu bug denda perpustakaan dikerjakan dari catatan QA sampai balasan yang siap diuji ulang.',
    tags: ['QA', 'Kebiasaan kerja'],
    lead: 'Perbaikan tercepat sering menghasilkan tiket yang kembali paling cepat juga. Empat langkah ini menambah sedikit waktu di depan dan menghemat satu putaran di belakang.',
    sections: [
      { id: 'kasus', title: 'Kasusnya: denda yang muncul sehari lebih awal', body:
        p('Sebuah perpustakaan kota punya aplikasi peminjaman. Buku yang harus kembali tanggal 10 tidak kena denda kalau dikembalikan pada tanggal itu. Tiketmu, “Hitung denda keterlambatan”, kembali dengan catatan ini:') +
        anatomy('Catatan dari QA', 'Catatan yang baik punya tiga bagian. Kalau salah satunya hilang, tanyakan dulu.',
          ['Buku jatuh tempo tanggal 10. Dikembalikan tanggal 10, jam 06.30.', 'Keadaan awal dan langkahnya.'],
          ['Muncul denda 1.000.', 'Yang terlihat. Angkanya contoh.'],
          ['Harusnya belum ada denda.', 'Yang diharapkan. Bagian ini mencegah salah paham.']) +
        p('Godaannya adalah membuka fungsi denda, mengurangi satu hari, lalu menutup tiket sebelum makan siang. Mari kerjakan dengan urutan yang lain.') },
      { id: 'ulangi', title: 'Langkah 1: ulangi persis seperti tertulis', body:
        p('Kamu mencoba jam 14.00 dan denda tidak muncul. Hampir saja kamu menulis “tidak terulang”. Lalu kamu membaca lagi: jam 06.30. Kamu menyiapkan data uji dengan jam itu, dan dendanya muncul.',
          'Perbedaan jamnya ternyata seluruh ceritanya. Server menyimpan waktu dalam UTC, tujuh jam di belakang Jakarta. Di suatu tempat, tanggal dihitung dari campuran keduanya: jatuh tempo dibaca menurut satu patokan, waktu pengembalian menurut patokan lain. Pada jam-jam pagi, tanggalnya berselisih satu hari.',
          'Kalau kamu langsung mengurangi satu hari, pengembalian siang akan lolos meski terlambat. Kamu menukar satu bug dengan bug lain yang lebih sulit dilihat.') +
        p('Ini alasan langkah pertama harus dikerjakan persis seperti tertulis, termasuk bagian yang tampak tidak penting. Penguji sering tidak tahu detail mana yang menentukan, jadi ia menulis semuanya. Kamu pun belum tahu. Selama masalahnya belum terulang, jangan membuang satu detail pun.',
          'Kalau tetap tidak muncul setelah semua detail diikuti, mintalah penguji mengulangnya di depanmu. Perbedaan kecil, seperti akun yang dipakai atau data yang sudah ada sebelumnya, lebih cepat terlihat berdua.') },
      { id: 'akibat', title: 'Langkah 2: satu kalimat tentang akibatnya', body:
        p('Tulis siapa yang terkena dan apa yang ia alami: “Orang yang mengembalikan buku tepat waktu pada pagi hari ditagih denda yang tidak seharusnya.”',
          'Kalimat ini memaksa dua keputusan. Pertama, seberapa mendesak: ini menyangkut uang dan rasa adil, jadi ia naik ke atas daftar. Kedua, apa yang harus dibereskan selain kode. Kalau fiturnya sudah dipakai, mungkin ada denda keliru yang perlu dihapus.') },
      { id: 'saudara', title: 'Langkah 3: cari saudaranya', body:
        p('Kesalahan ini lahir dari cara menghitung tanggal, jadi carilah tempat lain yang menghitung tanggal dengan cara serupa. Telusuri nama fungsinya, lalu telusuri juga pola yang ditulis ulang dengan tangan.') +
        table(['Tempat', 'Memakai cara yang sama?', 'Tindakan'],
          ['Pengingat “besok jatuh tempo”', 'Ya', 'Ikut diperbaiki'],
          ['Masa berlaku kartu anggota', 'Ya, ditulis ulang', 'Ikut diperbaiki'],
          ['Laporan bulanan', 'Belum yakin', 'Tanyakan patokan waktunya'],
          ['Tanggal terbit buku', 'Tidak', 'Biarkan']) +
        p('Dua baris pertama adalah dua tiket yang belum sempat ditulis siapa pun. Menemukannya sekarang memakan belasan menit. Kalau ditemukan nanti, masing-masing akan pulang membawa satu putaran uji.') },
      { id: 'perbaiki', title: 'Langkah 4: perbaiki, lalu beri tahu cara mengujinya', body:
        p('Buat satu fungsi yang mengubah waktu menjadi tanggal setempat, lalu pakai di ketiga tempat itu. Setelahnya, tutup dengan balasan yang bisa langsung dikerjakan penguji:') +
        quote('“Penyebabnya tanggal dihitung dari dua zona waktu yang berbeda, terlihat hanya sebelum jam 07.00. Yang kuubah: hitungan denda, pengingat jatuh tempo, dan masa berlaku kartu. Tolong coba ulang jam 06.30 dan 07.30 untuk ketiganya. Laporan bulanan belum kusentuh, masih menunggu jawaban soal patokan waktunya.”') +
        p('Bagian terakhir jangan dilewatkan. Menyebut yang belum disentuh menghemat waktu orang yang menguji, dan membuat catatannya tetap bisa dipercaya.') +
        checks('Sebelum mengembalikan tiket ke QA',
          'Aku sudah melihat masalahnya terjadi dengan mata sendiri.',
          'Aku menulis satu kalimat akibatnya bagi pengguna.',
          'Aku sudah mencari cara yang sama di tempat lain.',
          'Balasanku menyebut apa yang berubah dan apa yang perlu dicoba ulang.',
          'Balasanku menyebut apa yang belum tersentuh.') +
        p('Kalau memungkinkan, tambahkan juga satu tes otomatis yang memakai jam 06.30. Tes itu menyimpan pelajaran hari ini di tempat yang tidak bisa lupa. Orang yang suatu hari merapikan fungsi tanggal akan langsung diberi tahu ketika kesalahan lama muncul kembali.') },
      { id: 'takaran', title: 'Takaran yang wajar', body:
        p('Untuk salah ketik, langkah pertama dan keempat cukup. Langkah ketiga juga punya batas. Kalau pencarianmu menemukan belasan tempat, perbaiki yang diminta tiket ini dan buat tiket lain untuk sisanya. Perbaikan yang terlalu lebar menjelang rilis membawa risikonya sendiri.',
          'Mulailah dari pengembalian berikutnya, dan kalau hanya sanggup menambah satu kebiasaan, pilih langkah ketiga. Di sanalah pengembalian yang belum terjadi bisa dicegah.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w42-06-tiket-yang-tidak-mau-selesai',
    title: 'Tiket yang Tidak Mau Selesai, dan Apa yang Akhirnya Menutupnya',
    excerpt: 'Ingat satu tiket yang terus dibuka lagi. Lima pertanyaan ini membantumu menemukan apa yang sebenarnya menyelesaikannya, supaya bisa dipakai lebih awal.',
    tags: ['Refleksi', 'Kebiasaan kerja'],
    lead: 'Hampir semua orang yang menulis kode punya satu tiket yang masih diingat namanya. Ditutup, dibuka, ditutup, dibuka. Tiket itu guru yang mahal, sayang kalau pelajarannya tidak diambil.',
    sections: [
      { id: 'pilih', title: 'Pilih satu, lalu buka riwayatnya', body:
        p('Jangan mengandalkan ingatan. Ingatan menyimpan rasa kesalnya dengan baik dan menghilangkan detailnya. Cari tiket yang paling sering kembali, buka riwayatnya, lalu baca dari bawah ke atas dengan segelas minuman di samping.',
          'Kalau timmu tidak memakai tiket, carilah percakapan. Mungkin ada satu grup yang berisi “sudah ya” dan “masih ada nih” bergantian selama berhari-hari.',
          'Setelah ketemu, jawab pertanyaan berikut secara tertulis. Kalimat pendek saja, asal jujur.') +
        p('Pilih tiket yang ceritanya sudah selesai. Tiket yang masih berjalan sulit dilihat dengan tenang, karena kamu masih berada di dalamnya dan setiap jawaban terasa seperti pembelaan.') },
      { id: 'satu', title: 'Pertanyaan 1 dan 2: apa yang kembali, dan kapan mulai mirip', body:
        p(b('Pada pengembalian ke berapa catatannya mulai terdengar sama?') + ' Kalau jawabannya kedua atau ketiga, berarti petunjuk tentang akarnya sudah ada sejak awal dan kamu butuh waktu untuk mendengarnya. Kalau catatannya tidak pernah mirip, mungkin tiketnya memuat terlalu banyak pekerjaan dalam satu judul.',
          b('Berapa pengembalian yang berasal dari perbaikanmu sendiri?') + ' Ini pertanyaan yang agak perih. Perbaikan yang merusak bagian lain biasanya lahir dari tergesa-gesa, atau dari kode yang sulit dipahami bahkan oleh penulisnya. Dua penyebab itu meminta obat berbeda: waktu yang cukup, atau kode yang dirapikan dulu.') },
      { id: 'penutup', title: 'Pertanyaan 3: apa yang akhirnya menutupnya?', body:
        p('Ini pertanyaan intinya. Lihat dua atau tiga kejadian terakhir sebelum tiket benar-benar tertutup. Biasanya jawabannya masuk ke salah satu baris ini:') +
        table(['Yang menutupnya', 'Yang mungkin ditunjukkan', 'Lain kali, coba lebih awal'],
          ['Kodenya ditulis ulang', 'Rancangan awal tidak muat untuk kebutuhannya', 'Berhenti menambal di pengembalian ketiga'],
          ['Permintaannya diperjelas', 'Kalian mengerjakan dua hal yang berbeda', 'Minta satu contoh sebelum mulai'],
          ['Kalian duduk bersama', 'Tulisan tidak cukup membawa maksud', 'Ajak bertemu sepuluh menit di pengembalian kedua'],
          ['Orang lain ikut melihat', 'Kamu terlalu dekat dengan kodenya', 'Pinjam mata rekan lebih cepat'],
          ['Tidak pernah ditutup, hanya dilupakan', 'Masalahnya mungkin tidak sepenting itu', 'Tanyakan nilainya sebelum mulai']) +
        p('Kolom ketiga adalah hadiahnya. Apa pun yang akhirnya berhasil kemungkinan besar sudah bisa dilakukan beberapa putaran sebelumnya.') +
        p('Kalau yang menutupnya adalah gabungan dua hal, tulis keduanya beserta urutannya. Sering kali percakapan datang lebih dulu, lalu penulisan ulang menyusul, karena baru setelah berbicara kalian tahu apa yang seharusnya ditulis.') },
      { id: 'perasaan', title: 'Pertanyaan 4 dan 5: apa yang terjadi di antara kalian', body:
        p(b('Bagaimana nada balasanmu berubah dari awal sampai akhir?') + ' Coba bandingkan balasan pertama dan terakhir. Kalau makin lama makin pendek, mungkin percakapannya sudah berhenti sebelum masalahnya selesai. Kalau makin panjang dan makin rinci, kalian justru mulai saling mengerti.',
          b('Apa yang diketahui penemu bug itu sejak awal, tetapi baru kamu dengar belakangan?') + ' Sering ada satu informasi yang terselip, misalnya jenis perangkat, contoh pengguna, atau kekhawatiran yang ia anggap terlalu sepele untuk ditulis. Kalau kamu tidak tahu jawabannya, kamu bisa menanyakannya sekarang. Pertanyaannya masih menarik meski tiketnya sudah lama tertutup.') +
        dots('Yang membuat tiket terus berputar', 'Isi sendiri titiknya untuk tiketmu. Ini hanya contoh bacaan dari satu orang.',
          ['Akar belum ketemu', 4, 'Ditambal di tempat gejalanya muncul.'],
          ['Permintaan kabur', 3, 'Kata “sesuai” diartikan berbeda.'],
          ['Terburu-buru menutup', 4, 'Jalur lain tidak sempat dicoba.'],
          ['Komunikasi macet', 2, 'Balasan makin pendek.']) +
        p('Lihat baris yang titiknya paling banyak di versimu sendiri. Kalau “terburu-buru menutup” menang, obatnya ada pada cara kamu menyatakan selesai. Kalau “permintaan kabur” yang menang, obatnya berada di awal pekerjaan, jauh sebelum QA menyentuhnya. Satu baris saja cukup untuk dikerjakan, karena empat baris biasanya saling memengaruhi.') },
      { id: 'jangan', title: 'Kalau jawabannya terasa seperti dakwaan', body:
        p('Refleksi ini mudah tergelincir menjadi daftar kesalahan. Kalau kamu mulai menulis “aku memang ceroboh”, hapus dan ganti dengan kejadian: “Aku menutup tiket tanpa mencoba akun kedua.” Kalimat pertama tidak bisa dikerjakan. Kalimat kedua bisa.',
          'Berlaku juga untuk orang lain di dalam riwayat itu. “Permintaannya tidak jelas” lebih berguna kalau ditulis sebagai “kami tidak pernah menyepakati apa yang terjadi saat pesanan dibatalkan”. Sekarang ada satu hal yang bisa disepakati.',
          'Sebagian tiket juga memang sulit. Masalah yang muncul sesekali, tergantung urutan kejadian yang tipis, bisa bolak-balik beberapa kali walau semua orang bekerja dengan baik. Mengakuinya termasuk bagian dari kejujuran.') },
      { id: 'langkah', title: 'Satu langkah dari sini', body:
        p('Ambil satu baris dari kolom ketiga tadi, lalu ubah menjadi pemicu yang mudah diingat. Contohnya: “Kalau tiketku kembali untuk kedua kalinya, aku ajak penemunya bicara sepuluh menit sebelum menulis kode.”',
          'Tempel kalimat itu di dekat tempatmu melihat pemberitahuan tiket. Satu pemicu yang benar-benar dipakai sudah cukup untuk membuat tiket legendaris itu akhirnya memberi keuntungan, meski datangnya terlambat.') },
    ],
  },
];
