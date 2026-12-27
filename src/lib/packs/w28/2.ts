import { p, ul, ol, b, c, pre, quote, table, checks, story, chat, iceberg, fig, node, arr, row, dots, vs, screens } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w28-07-siapa-yang-menulis-begini',
    title: '“Siapa yang Menulis Begini?” dan Jawaban yang Terlalu Cepat',
    excerpt: 'Satu perintah memberimu nama penulis, lalu kepalamu mengarang sifatnya. Ikuti bagaimana tuduhan itu berujung pada tiga puluh tujuh slip salah jumlah.',
    tags: ['Kode lama', 'Refactoring'],
    lead: 'Kalimat itu keluar begitu saja, cukup keras sampai rekan di sebelahmu menoleh. Tidak ada yang menjawab. Orang yang kamu maksud sudah lama tidak duduk di ruangan ini.',
    sections: [
      { id: 'tersangka', title: 'Tersangka yang tidak bisa membela diri', body:
        p('Kamu menjalankan ' + c('git blame') + ' pada fungsi penggajian yang kusut itu. Muncul satu nama, milik orang yang tidak kamu kenal. Dalam sepuluh menit kamu sudah punya gambaran lengkap tentangnya: terburu-buru, malas memberi nama, suka menambal tanpa berpikir.',
          'Semua sifat itu kamu simpulkan dari empat puluh baris kode. Kamu tidak tahu berapa lama waktu yang ia punya, siapa yang mendesaknya, atau percobaan apa yang sudah gagal sebelumnya.',
          'Orang yang tidak hadir memang mudah dijadikan penjelasan. Ia tidak bisa menyela dan berkata, “Sebentar, itu ada sebabnya.” Dan penjelasan “penulisnya ceroboh” punya daya tarik tersendiri, karena ia membuatmu tidak perlu mencari penjelasan lain.',
          'Perhatikan juga apa yang tidak kamu lakukan setelah nama itu muncul. Kamu tidak membuka perubahannya, tidak membaca pesannya, dan tidak melihat tanggalnya. Nama sudah terasa seperti jawaban, sehingga pencarian berhenti di pintu masuk.') },
      { id: 'izin', title: 'Dari menilai orang ke membuang kodenya', body:
        p('Penilaian tentang orang jarang berhenti sebagai obrolan. Diam-diam ia menjadi izin teknis. Kalau penulisnya ceroboh, berarti kodenya pasti berisi kecerobohan. Kalau isinya kecerobohan, tidak ada yang hilang saat ditulis ulang.') +
        fig('Lompatan yang jarang disadari', 'Hanya kotak pertama yang berdasar pada bukti. Sisanya kesimpulan yang saling menopang.',
          row(node('Kodenya kusut', 'terlihat jelas'), arr(), node('Penulisnya ceroboh', 'tebakan', true), arr(), node('Isinya pasti salah', 'tebakan atas tebakan'), arr(), node('Aman ditulis ulang', 'keputusan'))) +
        p('Rantai itu terasa seperti penalaran. Coba tarik satu mata rantainya: orang yang teliti pun menulis kode kusut pada malam sebelum gajian. Begitu kotak kedua goyah, dua kotak setelahnya ikut kehilangan pijakan.') },
      { id: 'sebelas', title: 'Sebelas baris yang membanggakan', body:
        p('Maka kamu menulis versi baru. Panjangnya sebelas baris, dengan nama variabel yang bisa dibaca siapa saja. Setiap komponen gaji dibulatkan ke rupiah terdekat. Totalnya dihitung dari angka asli, kemudian dibulatkan juga. Tidak ada lagi rupiah liar yang menyelinap ke uang makan.',
          'Rekanmu melirik dan bilang versimu lebih enak dibaca. Ia benar, dan kamu berhak senang. Rasanya seperti baru membersihkan dapur orang lain.',
          'Perhatikan apa yang sedang diperiksa oleh pujian itu. Ia menilai bentuk. Tidak ada yang bertanya apakah hasil hitungannya masih sama, karena versi yang rapi membuat orang menganggap hal itu sudah beres.',
          'Kamu pun tidak bertanya. Setelah satu jam menata kode, kamu melihatnya sebagai hasil karyamu, dan orang jarang curiga pada karyanya sendiri saat sedang puas.') },
      { id: 'angka', title: 'Tiga puluh tujuh slip', body:
        p('Sebelum pulang kamu menjalankan kedua versi pada data gaji bulan lalu. Niatnya sekadar melengkapi catatan. Dengan angka contoh, hasilnya begini:') +
        table(['Yang dihitung', 'Hasil', 'Dugaanmu'],
          ['Seluruh slip', '214', ''],
          ['Slip yang hasilnya berbeda', '37', 'Wajar, uang makannya kini benar'],
          ['Dari yang berbeda, rinciannya tidak cocok dengan total', '37', 'Tidak terduga']) +
        p('Baris kedua tidak mengejutkan. Kamu memang mengubah perilaku uang makan. Baris ketiga yang membuat tasmu diletakkan lagi. Pada setiap slip yang berubah, rinciannya kalau dijumlahkan tidak lagi sama dengan angka di bawahnya.',
          'Versi lama yang jelek menghasilkan slip yang cocok. Versi barumu yang cantik menghasilkan slip yang salah jumlah. Empat puluh baris itu rupanya sedang mengerjakan sesuatu.') },
      { id: 'pelajaran', title: 'Yang menyelamatkanmu sore itu', body:
        p('Kamu tidak diselamatkan oleh kepandaian membaca kode. Yang menolong adalah satu langkah membosankan, yaitu menjalankan dua versi pada data yang sama dan melihat bedanya. Langkah itu bekerja walaupun kamu sedang kesal, terburu-buru, atau yakin sekali.',
          'Karena itu, jangan bergantung pada niat untuk berpikiran terbuka. Rasa kesal pada kode orang lain akan muncul lagi, dan itu manusiawi. Pasang kebiasaan yang tetap berjalan saat kesal: ' + b('versi lama tidak dihapus sampai setiap perbedaannya bisa dijelaskan.'),
          'Ubah juga pertanyaannya. “Siapa yang menulis begini?” hanya bisa dijawab dengan nama. “Keadaan seperti apa yang membuat orang menulis begini?” mengantarmu ke tenggat, permintaan, dan kejadian yang bisa diperiksa.') },
      { id: 'batas', title: 'Boleh kok menulis ulang', body:
        p('Semua ini tidak melarangmu mengganti kode kusut. Fungsi yang tidak bisa dibaca memang mahal bagi semua orang yang datang sesudahnya, dan versi sebelas baris bisa menjadi tujuan yang baik. Masalahnya ada pada urutan. Menulis ulang sebelum paham membuatmu menghapus aturan yang belum pernah kamu lihat.',
          'Ada juga kode yang memang lahir dari kecerobohan. Kamu akan menemuinya. Bedanya, kesimpulan itu datang di akhir pemeriksaan, setelah pemanggil, riwayat, dan hasilnya dilihat. Kalau ternyata benar tidak ada alasannya, kamu bisa menghapus tanpa perlu marah kepada siapa pun.',
          'Versi sebelas barismu juga belum tentu terbuang. Bentuknya sudah bagus, dan yang kurang adalah satu aturan. Simpan dulu di cabang terpisah sampai kamu tahu aturan apa itu.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w28-08-sebelas-baris-lebih-cantik',
    title: 'Versi Cantikmu Sudah Jadi, dan Kamu Hampir Pulang',
    excerpt: 'Kode kusut sudah ditulis ulang, rekan memuji, tinggal dikirim. Kenali celah di momen ini dan pakai sepuluh menit untuk menguji hasilnya dulu.',
    tags: ['Refactoring', 'Pengujian'],
    lead: 'Fungsi harga tiket bioskop yang dulu empat puluh baris kini tinggal sebelas. Semua orang yang melihat layarmu mengangguk. Jam menunjukkan waktu pulang.',
    sections: [
      { id: 'momen', title: 'Momen yang terasa seperti garis akhir', body:
        p('Kode lamanya penuh percabangan bertingkat: hari, jam tayang, jenis kursi, kartu anggota. Kamu mengurainya menjadi satu tabel harga dan satu potongan. Setiap barisnya bisa dibaca tanpa mengerutkan dahi.',
          'Lalu datang percakapan kecil yang menutup semuanya.') +
        chat('Tinjauan yang memeriksa bentuk', 'Tidak ada yang salah dengan pujian ini. Ia hanya menjawab pertanyaan yang berbeda.',
          { who: 'Rekan', text: 'Wah, jauh lebih enak dibaca.' },
          { who: 'Kamu', text: 'Kan? Yang lama bikin pusing.', me: true },
          { who: 'Rekan', text: 'Kirim aja. Besok pagi langsung ikut rilis.' }) +
        p('Hasil kerja sudah terlihat, pengakuan sudah didapat, dan energimu tinggal sedikit. Semua tanda mengatakan selesai, kecuali satu hal yang belum disebut siapa pun: apakah harga tiketnya masih sama?') },
      { id: 'terjadi', title: 'Yang berpindah tanpa terlihat', body:
        p('Saat menulis ulang, kamu menerjemahkan apa yang kamu pahami. Yang tidak kamu pahami biasanya terlewat dengan salah satu dari dua cara: kamu menganggapnya tidak penting, atau kamu tidak sadar ia ada.',
          'Cara kedua lebih berbahaya karena tidak meninggalkan rasa ragu. Di kode bioskop tadi mungkin ada syarat bahwa tayangan pukul 00.15 hari Sabtu dihitung sebagai malam Jumat. Syarat itu tersembunyi dalam pengurangan jam yang tampak seperti kesalahan. Di versi barumu, ia hilang tanpa pernah kamu putuskan untuk menghapusnya.',
          'Penonton yang membeli tiket tengah malam akan melihat harga berbeda, dan petugas loket tidak tahu kenapa. Dari luar, itu tampak seperti kenaikan harga yang diam-diam. Dari dalam, itu cuma satu cabang yang kamu anggap sisa.') },
      { id: 'tanda', title: 'Tanda bahwa kamu terlalu cepat selesai', body:
        ul('Kamu bisa menceritakan kode barunya dengan lancar, tetapi tersendat saat ditanya isi kode lamanya.',
          'Ada bagian yang kamu lewati sambil berpikir “ini pasti sisa”.',
          'Pengujianmu sejauh ini hanya membuka satu layar dan melihat angkanya muncul.',
          'Kamu sudah menghapus versi lama, jadi membandingkan terasa merepotkan.',
          'Kamu lebih ingin memperlihatkan hasilnya daripada memeriksanya.') +
        p('Tanda pertama paling jujur. Kalau kamu tidak bisa menyebutkan tiga aturan yang dijaga kode lama, ada kemungkinan besar sebagian aturan itu tidak ikut pindah.',
          'Cobalah sekarang juga, tanpa melihat kodenya: sebutkan tiga keadaan yang harganya diperlakukan khusus. Kalau berhenti di dua, buka lagi versi lama dan baca khusus bagian yang tadi kamu lewati.') },
      { id: 'sepuluh', title: 'Sepuluh menit sebelum mengirim', body:
        story('Membandingkan dengan cepat', 'Waktunya contoh. Kamu tidak sedang menguji semuanya, hanya mencari satu perbedaan pertama.',
          { at: 'Menit 0–2', title: 'Kembalikan versi lama', text: 'Ambil dari riwayat Git dan taruh di sebelah versi baru dengan nama berbeda.' },
          { at: 'Menit 2–5', title: 'Ambil transaksi nyata', text: 'Seratus tiket dari akhir pekan lalu, tanpa nama pembeli.' },
          { at: 'Menit 5–7', title: 'Jalankan keduanya', text: 'Cetak hanya baris yang harganya berbeda.', tag: 'inti pemeriksaan' },
          { at: 'Menit 7–10', title: 'Pilih satu, hitung tangan', text: 'Kalau versi lama yang benar, kamu baru saja menemukan aturan yang hilang.', mood: 'up' }) +
        p('Hasilnya bisa dua macam. Kalau tidak ada perbedaan sama sekali, kamu punya bukti kecil dan bisa menulisnya di deskripsi perubahan. Kalau ada yang berbeda, jangan mengirim apa pun malam itu, sekecil apa pun bedanya.',
          'Kode yang ikut rilis pagi hari ketika kamu masih di jalan adalah kode yang akan diperbaiki orang lain tanpa konteks. Menunda semalam jauh lebih murah.') },
      { id: 'berbeda', title: 'Kalau hasilnya ternyata berbeda', body:
        p('Reaksi pertama biasanya mencari alasan agar versi baru tetap benar: “yang lama kan memang salah.” Mungkin saja. Tetapi kalimat itu perlu bukti yang sama kuatnya dengan kalimat sebaliknya.',
          'Ambil satu tiket yang berbeda dan hitung dengan tangan berdasarkan aturan harga resmi. Kalau aturannya tidak tertulis, tanyakan kepada orang loket keesokan harinya. Sementara itu, kabari rekan yang tadi menyuruhmu mengirim:') +
        quote('“Belum jadi kukirim. Dari seratus tiket contoh, ada enam yang harganya beda, semuanya tayangan lewat tengah malam. Besok kutanyakan aturannya dulu ke loket.”') +
        p('Rekanmu tahu apa yang sudah diperiksa, apa yang masih terbuka, dan kapan jawabannya datang. Versi cantikmu tidak terbuang. Ia tinggal menunggu satu aturan yang belum kamu ketahui.') },
      { id: 'cukup', title: 'Kapan pujian saja sudah cukup', body:
        p('Kalau yang kamu rapikan hanya tata letak halaman, melihat layarnya memang cara menguji yang tepat. Begitu juga kode yang sudah dijaga tes otomatis dengan contoh lengkap. Tes itu sudah melakukan perbandingan untukmu, asal kamu tidak ikut mengubah harapannya supaya lulus.',
          'Untuk hitungan yang hasilnya dibayar orang, sepuluh menit tadi layak dipertahankan. Kamu tetap pulang hari ini, dan besok pagi tidak ada antrean di loket yang mempertanyakan harga.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w28-09-kode-bukan-rapor-penulisnya',
    title: 'Kode Hanya Hasil Akhir, Belum Tentu Cermin Penulisnya',
    excerpt: 'Yang tersisa di berkas adalah kode, tanpa tenggat dan pilihan yang sudah gagal. Cara menunda penilaian tentang orang dan mencari tahu keadaannya.',
    tags: ['Kerja tim', 'Kode lama'],
    lead: 'Foto dapur sehabis pesta tidak memberi tahu apa pun soal kebiasaan bersih-bersih pemiliknya. Kode yang kamu buka hari ini juga sebuah foto, dan pestanya tidak ikut terpotret.',
    sections: [
      { id: 'prinsip', title: 'Yang tertinggal hanya hasilnya', body:
        p('Ketika seseorang menulis kode, ada banyak hal di sekitarnya: permintaan yang berubah di tengah jalan, tenggat dari luar, pustaka yang belum mendukung cara lebih rapi, atau dua percobaan yang gagal. Setelah kode disimpan, semua itu menguap. Yang bertahan hanya baris-barisnya.',
          'Pembaca berikutnya melihat baris tersebut tanpa keadaan, lalu mengisi ruang kosongnya dengan sifat orang. “Ia malas.” “Ia tidak paham.” Padahal ' + b('kode menunjukkan keputusan, dan keputusan lahir dari orang bersama keadaannya.') + ' Kamu hanya memegang separuh persamaannya.',
          'Bayangkan menilai seorang koki dari satu piring tanpa tahu bahwa gasnya habis di tengah memasak. Piringnya boleh kamu nilai kurang enak. Kesimpulan tentang kokinya masih menunggu cerita soal gas itu.') },
      { id: 'condong', title: 'Kenapa kita condong menyalahkan sifat', body:
        p('Kecenderungan ini berlaku jauh di luar kode. Pengendara yang memotong jalanmu terasa egois. Saat kamu sendiri yang memotong jalan, sebabnya jelas: kamu hampir terlambat menjemput anak. Untuk diri sendiri kita punya akses ke keadaan. Untuk orang lain kita hanya melihat perbuatannya.',
          'Psikologi sosial menamainya kesalahan atribusi mendasar. Di dunia kode, gejalanya makin kuat karena penulisnya sering sudah pergi. Tidak ada wajah, tidak ada nada suara, hanya variabel bernama ' + c('tmp') + '.') +
        table(['Yang kamu lihat', 'Tebakan tentang orangnya', 'Kemungkinan keadaannya'],
          ['Kode disalin tiga kali', 'Tidak mengerti fungsi', 'Tiga permintaan datang di bulan berbeda, dari tiga bagian berbeda'],
          ['Tidak ada tes', 'Tidak peduli mutu', 'Proyeknya belum punya tempat menjalankan tes'],
          ['Angka ajaib di tengah rumus', 'Asal menulis', 'Ketentuan yang disampaikan lewat telepon malam itu'],
          ['Komentar “sementara”', 'Suka menunda', 'Orangnya dipindah sebelum sempat kembali']) },
      { id: 'praktis', title: 'Kenapa ini soal teknis juga', body:
        p('Menunda penilaian terdengar seperti nasihat sopan santun. Manfaat terbesarnya sebenarnya teknis. Penilaian tentang orang menghentikan pencarian, karena ia sudah menjadi jawaban. Pertanyaan tentang keadaan melanjutkannya, sebab setiap keadaan meninggalkan jejak yang bisa dicek.',
          'Kalau kamu menduga kodenya ditulis terburu-buru, tanggal perubahannya bisa dibandingkan dengan tanggal rilis. Kalau kamu menduga ada permintaan mendadak, nomor tiketnya mungkin ada. Setiap dugaan itu bisa berakhir dengan “oh, ternyata begitu” dan sering membawa satu aturan yang belum kamu tahu.',
          'Dugaan “ia ceroboh” tidak bisa dicek di mana pun. Ia hanya bisa dipercaya atau tidak.',
          'Itu sebabnya dua orang bisa berdebat lama soal mutu seorang mantan rekan tanpa maju selangkah pun, sementara satu orang yang membuka tiket lama sudah menemukan aturannya.') },
      { id: 'domain-lain', title: 'Guru pengganti dan catatan di papan', body:
        p('Seorang guru pengganti masuk ke kelas dan melihat materi di papan melompat dari pecahan langsung ke persentase, tanpa bagian desimal. Ia bisa menyimpulkan guru sebelumnya tidak sistematis. Lalu seorang murid memberi tahu bahwa desimal sudah dipelajari dua bulan sebelumnya karena dibutuhkan untuk pelajaran lain.',
          'Urutan yang tampak kacau itu masuk akal di dalam sejarah kelasnya. Kalau guru pengganti langsung mengulang desimal, tidak ada bencana, tetapi satu pekan pelajaran terpakai untuk menutup lubang yang sebenarnya tidak ada.',
          'Pola yang sama muncul ketika dokter membaca catatan pasien dari klinik lain. Obat yang tampak kurang lazim mungkin dipilih karena alergi. Dokter yang baik mencari alasan itu sebelum mengganti resepnya.') },
      { id: 'retak', title: 'Batas prinsip ini', body:
        p('Memahami keadaan tidak berarti semua hasil harus diterima. Kode yang menyimpan kata sandi tanpa pengamanan tetap harus diperbaiki, apa pun tekanannya waktu itu. Kamu bisa menilai kodenya dengan tegas sambil tetap tidak tahu apa-apa tentang orangnya.',
          'Prinsip ini juga tidak meniadakan umpan balik. Kalau rekan yang duduk di sebelahmu berulang kali mengirim perubahan tanpa mengujinya, bicarakan langsung. Bedanya, kamu punya beberapa kejadian dan orangnya bisa menjawab. Itu percakapan, sedangkan menebak sifat dari satu berkas tua adalah karangan.') },
      { id: 'pakai', title: 'Mengganti satu kata', body:
        p('Cara termudah menerapkannya adalah mengubah kalimat yang keluar dari mulutmu saat melihat kode aneh.') +
        vs('Kalimat yang sama, arah yang berbeda', 'Mengarah ke orang', 'Mengarah ke keadaan',
          ['Siapa yang bikin begini?', 'Apa yang terjadi waktu ini dibuat?'], ['Kok nggak dites?', 'Dulu cara mengeceknya bagaimana?'], ['Ini ngawur', 'Aku belum paham alasannya']) +
        p('Perubahan ini menular. Kalau orang di tim terbiasa mendengar versi kanan, mereka lebih berani mengaku, “Itu kodeku, dan memang waktu itu kepepet.” Satu pengakuan seperti itu bisa menghemat penyelidikan setengah hari, sebab penulisnya masih ada dan mau bercerita.',
          'Mulailah dari dirimu sendiri. Saat rekan membuka kode lamamu dan mengernyit, ceritakan keadaannya sebelum ditanya. Kamu memberi contoh bahwa latar belakang sebuah keputusan boleh dibicarakan tanpa ada yang kehilangan muka.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w28-10-lebih-pendek-lebih-baik',
    title: 'Mitos: Kode yang Lebih Pendek Pasti Lebih Baik',
    excerpt: 'Menyusutkan dua puluh baris jadi satu terasa seperti kemenangan. Tanyakan dulu apa yang diurus oleh baris yang hilang, dengan contoh nomor telepon.',
    tags: ['Refactoring', 'Kode lama'],
    lead: 'Ada kepuasan khusus saat layar menampilkan lebih banyak baris merah daripada hijau. Kode berkurang, fungsi tetap ada, dan kamu merasa sedang membuat dunia sedikit lebih ringan.',
    sections: [
      { id: 'terasa', title: 'Kenapa ini mudah dipercaya', body:
        p('Kode pendek punya keunggulan nyata. Lebih sedikit yang dibaca, lebih sedikit tempat bug bersembunyi, dan perubahan berikutnya lebih murah. Banyak nasihat bagus dalam pemrograman memang mendorong kita membuang yang tidak perlu.',
          'Dari sana muncul jalan pintas: kalau pendek itu baik, maka yang lebih pendek selalu lebih baik. Jumlah baris juga mudah dilihat, sedangkan kebenaran perlu diuji. Kita cenderung memuji hal yang bisa dihitung sekilas.',
          'Jalan pintas itu melupakan satu syarat. Kedua versi harus mengerjakan hal yang sama. Kalau tidak, kamu membandingkan dua program berbeda dan memilih yang fiturnya lebih sedikit.',
          'Syarat ini jarang disebut saat orang memamerkan hasil rapihannya. Biasanya yang ditunjukkan adalah gambar sebelum dan sesudah, dengan jumlah baris sebagai judul. Pertanyaan tentang kesamaan perilaku datang belakangan, kalau memang datang.') },
      { id: 'contoh', title: 'Satu baris yang menggantikan banyak baris', body:
        p('Misalkan ada fungsi yang merapikan nomor telepon pelanggan laundry sebelum dikirimi pesan “cucian selesai”. Versi lamanya panjang, dengan beberapa cabang. Kamu menggantinya:') +
        pre('// versi baru\nconst rapikan = (n) => n.replace(/^0/, "62");') +
        p('Untuk ' + c('081234567890') + ' hasilnya ' + c('6281234567890') + ', tepat seperti versi lama. Kamu mencoba tiga nomor lain yang semuanya diawali nol, dan semuanya benar. Kemenangan.',
          'Lalu lihat data yang diketik manusia:') +
        table(['Yang tersimpan', 'Versi panjang', 'Versi satu baris'],
          [c('081234567890'), 'Benar', 'Benar'],
          [c('0812-3456-7890'), 'Tanda hubung dibuang', 'Tanda hubung ikut terkirim'],
          [c('+6281234567890'), 'Tanda plus dibuang', 'Tetap memakai plus'],
          [c('81234567890'), 'Ditambah 62', 'Tidak berubah'],
          ['kosong', 'Dilewati', 'Tetap dicoba dikirim']) +
        p('Baris yang kamu buang ternyata mengurus empat jenis kebiasaan orang mengetik. Pelanggan dengan nomor seperti itu tidak akan mendapat pesan, dan mereka juga tidak akan melapor. Mereka hanya datang ke laundry dan bertanya kenapa tidak dikabari.',
          'Tiga nomor percobaanmu tidak salah. Hanya saja semuanya kamu ketik sendiri, dengan kebiasaan mengetik yang sama.') },
      { id: 'ongkos', title: 'Kerusakan yang tidak bersuara', body:
        p('Kasus khusus yang hilang jarang membuat program berhenti. Hasilnya hanya sedikit keliru untuk sebagian kecil orang, dan itu yang membuatnya mahal. Berminggu-minggu bisa lewat sebelum ada yang menghubungkan keluhan pelanggan dengan perubahan yang “cuma merapikan”.',
          'Saat ketahuan, orang yang memperbaikinya akan menambahkan cabang satu per satu lagi: tanda hubung bulan depan, tanda plus bulan berikutnya. Kodenya perlahan kembali panjang, dan setiap cabang dibayar dengan satu keluhan. Versi lama sudah pernah membayar semua itu.',
          'Kalau dihitung sampai akhir, penyusutan tadi hanya memindahkan pekerjaan dari satu sore yang tenang ke beberapa hari yang ribut.') },
      { id: 'tanya', title: 'Pertanyaan pengganti', body:
        p('Sebelum merayakan penyusutan, ajukan satu pertanyaan kepada dirimu: ' + b('baris yang hilang tadi mengurus apa?') + ' Kemungkinan jawabannya ada empat, dan masing-masing punya langkah sendiri.') +
        ol(b('Mengurus hal yang sama dengan cara berbelit.') + ' Bagus. Itu penyederhanaan yang sesungguhnya.',
          b('Mengurus keadaan yang sudah tidak mungkin terjadi.') + ' Bagus juga, asal kamu bisa menunjukkan kenapa sudah tidak mungkin.',
          b('Mengurus keadaan yang masih terjadi.') + ' Kembalikan, dengan nama yang lebih jelas.',
          b('Tidak tahu.') + ' Pekerjaannya belum selesai, sependek apa pun hasilnya.') +
        p('Jawaban keempat adalah yang paling sering disembunyikan. Tidak ada salahnya menulisnya di deskripsi perubahan. “Aku belum yakin apa guna cabang ini” mengundang rekan yang tahu untuk ikut bicara.') },
      { id: 'benar', title: 'Kapan pendek memang menang', body:
        p('Mitos ini sering benar ketika panjangnya berasal dari pengulangan. Tiga blok yang sama persis untuk tiga hari berbeda layak menjadi satu fungsi. Kode yang menulis ulang fasilitas bawaan bahasa juga layak diganti, misalnya pengurutan buatan sendiri yang tidak punya keistimewaan apa pun.',
          'Kode mati bahkan lebih jelas. Kalau tidak ada yang memanggilnya, menghapusnya adalah perbaikan murni.',
          'Ujilah dengan daftar masukan yang sama untuk kedua versi, termasuk yang kosong, yang aneh, dan yang di tepi batas. Kalau semua hasilnya sama, silakan nikmati baris merahnya.') },
      { id: 'ukuran', title: 'Ukuran yang lebih berguna', body:
        dots('Apa yang membuat versi baru layak dipilih', 'Bobot untuk membandingkan, sebagai bahan berpikir.',
          ['Hasilnya sama untuk data nyata', 5, 'Tanpa ini, yang lain belum relevan.'],
          ['Kasus khusus terlihat jelas', 4, 'Pembaca tahu ada nomor bertanda plus.'],
          ['Mudah diubah berikutnya', 4, 'Satu aturan di satu tempat.'],
          ['Jumlah baris berkurang', 2, 'Senang kalau terjadi, tidak perlu dikejar.']) +
        p('Versi terbaik untuk nomor laundry tadi mungkin delapan baris. Lebih panjang daripada satu baris yang kamu banggakan, dan lebih pendek daripada versi asli. Setiap barisnya bisa menjawab ketika ditanya sedang mengurus apa.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w28-11-adu-versi-lama-dan-baru',
    title: 'Adu Versi Lama dan Baru dengan Data Satu Periode',
    excerpt: 'Panduan mengganti fungsi hitungan tanpa menebak: kumpulkan masukan nyata, jalankan dua versi, lalu jelaskan setiap beda. Contohnya tagihan air.',
    tags: ['Refactoring', 'Pengujian'],
    lead: 'Fungsi tagihan air di sebuah perumahan sudah dipakai bertahun-tahun. Kamu punya versi yang lebih rapi. Yang kamu butuhkan sekarang adalah cara menunjukkan bahwa warga tidak akan ditagih berbeda.',
    sections: [
      { id: 'ide', title: 'Pakai versi lama sebagai pembanding', body:
        p('Menulis tes untuk kode lama sering macet di pertanyaan pertama: hasil yang benar itu berapa? Tidak ada dokumen aturannya, dan orang yang tahu sudah pindah.',
          'Metode ini melewati pertanyaan itu untuk sementara. Anggap hasil versi lama sebagai patokan, karena itulah angka yang selama ini diterima orang. Lalu cari di mana versi barumu berbeda. Kamu tidak perlu menilai semuanya, hanya yang tidak sama.',
          'Cara ini juga menurunkan ketegangan saat berdiskusi. Pengelola perumahan tidak perlu percaya pada seleramu soal kode rapi. Cukup tunjukkan berapa rumah yang tagihannya sama dan berapa yang masih kamu periksa.') },
      { id: 'siapkan', title: 'Langkah 1 dan 2: simpan yang lama, kumpulkan data', body:
        p('Biarkan versi lama tetap ada dengan nama yang jelas, misalnya ' + c('hitungTagihanLama') + '. Jangan sentuh isinya, termasuk hal yang kelihatan salah. Begitu kamu ikut merapikan versi lama, patokanmu bergeser.',
          'Setelah itu ambil masukan nyata satu periode penuh. Untuk tagihan air, satu periode berarti satu bulan. Pilih bulan yang ramai kejadian: ada warga baru, ada yang menunggak, ada meteran yang diganti. Nama dan alamat diganti nomor urut, karena hitungannya tidak membutuhkan identitas.') +
        checks('Data yang layak dipakai',
          'Mencakup satu periode penuh, dari awal sampai akhir.',
          'Berisi keadaan jarang, seperti pemakaian nol atau sangat besar.',
          'Identitas orang sudah dihapus atau disamarkan.',
          'Disimpan di tempat aman dan tidak ikut masuk ke repo.') },
      { id: 'jalankan', title: 'Langkah 3 dan 4: jalankan, tampilkan yang beda', body:
        p('Skripnya pendek. Tidak perlu alat khusus.') +
        pre('const beda = [];\nfor (const w of dataBulanLalu) {\n  const lama = hitungTagihanLama(w);\n  const baru = hitungTagihan(w);\n  if (lama !== baru)\n    beda.push({ no: w.no, pakai: w.pakai, lama, baru });\n}\nconsole.log(beda.length, "dari", dataBulanLalu.length);\nconsole.table(beda);') +
        p('Dua hal perlu dijaga. Hasilnya berupa bilangan bulat rupiah, jadi perbandingan dengan ' + c('!==') + ' aman. Kalau fungsimu mengembalikan objek atau pecahan, bandingkan isinya satu per satu dan putuskan ketelitiannya lebih dulu.',
          'Pastikan juga kedua fungsi tidak mengubah data yang masuk. Kalau versi lama diam-diam mengubah ' + c('w') + ', versi baru akan menerima masukan yang sudah berbeda. Beri masing-masing salinannya sendiri kalau ragu.',
          'Coba juga skripnya dengan membandingkan versi lama terhadap dirinya sendiri. Hasilnya harus nol perbedaan. Kalau tidak, ada tanggal, urutan, atau angka acak yang ikut bermain, dan itu perlu dikunci dulu sebelum hasil lain bisa dipercaya.') },
      { id: 'jelaskan', title: 'Langkah 5: jelaskan setiap perbedaan', body:
        p('Misalkan dari 180 rumah, lima berbeda. Kelompokkan berdasarkan pola, lalu beri tiap kelompok sebuah penjelasan dan keputusan.') +
        table(['Rumah', 'Lama', 'Baru', 'Penjelasan', 'Keputusan'],
          ['17, 52, 140', 'Rp15.000', 'Rp0', 'Pemakaian nol tetap kena biaya minimum', 'Perbaiki versi baru'],
          ['88', 'Rp96.000', 'Rp69.000', 'Angka meteran kembali ke nol setelah diganti', 'Perbaiki versi baru'],
          ['121', 'Rp54.001', 'Rp54.000', 'Belum ketemu', 'Berhenti dulu']) +
        p('Empat perbedaan pertama mengungkap dua aturan yang tidak pernah kamu tahu. Itulah hasil terbaik dari metode ini. Versi barumu jadi lebih lengkap tanpa harus menunggu warga mengadu.',
          'Tulis kedua aturan itu di dekat kodenya, lalu jalankan ulang skrip dari awal setiap kali versi baru diubah.',
          'Perbedaan kelima menggoda untuk diabaikan karena hanya satu rupiah pada satu rumah. Justru di sana kamu berhenti. ' + b('Selisih yang tidak bisa dijelaskan berarti ada perilaku yang belum kamu pahami') + ', dan besarnya bulan depan belum tentu tetap satu rupiah.') },
      { id: 'lama-salah', title: 'Kalau yang salah justru versi lama', body:
        p('Kadang penjelasannya berakhir di kalimat “versi lama memang keliru”. Jangan membetulkannya diam-diam sambil merapikan. Bagi warga, tagihan yang berubah tetap sebuah perubahan, walaupun menjadi benar.',
          'Pisahkan menjadi dua langkah. Pertama, rilis versi baru yang meniru hasil lama, termasuk kekeliruannya, dengan catatan. Kedua, perbaiki kekeliruan itu sebagai perubahan tersendiri setelah pengelola perumahan setuju dan warga diberi tahu.') +
        quote('Contoh catatan: “Rumah dengan meteran baru dihitung mulai tanggal pasang, sama seperti versi lama. Pengelola sedang memutuskan apakah aturannya mau diubah.”') },
      { id: 'batas', title: 'Yang tidak tertangkap cara ini', body:
        p('Data satu bulan hanya memuat keadaan yang terjadi di bulan itu. Denda akhir tahun atau tarif saat Lebaran bisa lolos. Tambahkan beberapa masukan buatan untuk keadaan yang kamu tahu ada tetapi tidak muncul di data.',
          'Metode ini juga paling cocok untuk fungsi yang menerima masukan dan mengembalikan hasil. Kode yang mengirim pesan atau memindahkan uang tidak boleh dijalankan dua kali begitu saja. Pisahkan dulu bagian hitungannya, lalu adu bagian itu.',
          'Setelah semua beda punya penjelasan, hapus versi lama dan simpan beberapa kasus terbaiknya sebagai tes. Rumah nomor 17 dan 88 pantas tinggal di sana untuk waktu yang lama.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w28-12-ternyata-penulisnya-kamu',
    title: 'Mencari Siapa Penulisnya, Lalu Menemukan Namamu Sendiri',
    excerpt: 'Kesal pada sepotong kode, membuka riwayat, dan nama yang muncul adalah namamu. Refleksi pendek tentang jarak, ingatan, dan jejak yang kamu tinggalkan.',
    tags: ['Refleksi', 'Kode lama'],
    lead: 'Kamu sudah menyiapkan gerutuan yang cukup panjang. Perintahnya dijalankan, satu baris hasil muncul, dan nama di sana dieja persis seperti namamu.',
    sections: [
      { id: 'hening', title: 'Beberapa detik yang hening', body:
        p('Hampir semua orang yang cukup lama menulis kode pernah mengalaminya. Mula-mula tidak percaya, lalu membuka tanggalnya, lalu tertawa kecil sambil memastikan tidak ada yang melihat layar.',
          'Momen itu lucu, dan sekaligus langka. Inilah satu-satunya kesempatan kamu melihat kode asing sambil punya akses, walau samar, ke isi kepala penulisnya. Sayang kalau hanya dijadikan bahan bercanda. Ambil satu kejadian seperti itu, yang lama atau yang baru, lalu jawab pertanyaan berikut.',
          'Kalau belum pernah mengalaminya, buka saja berkas yang kamu tulis paling awal di proyek sekarang. Bacalah seolah kiriman orang lain, dan catat bagian pertama yang membuatmu berhenti.') },
      { id: 'jarak', title: 'Berapa lama jaraknya?', body:
        ul(b('Beberapa hari atau minggu.') + ' Kodenya kemungkinan memang belum selesai kamu pikirkan ketika disimpan. Coba lihat apakah kamu sering menyimpan perubahan tepat sebelum berpindah tugas.',
          b('Beberapa bulan.') + ' Ini jarak yang paling umum. Kamu paham betul waktu itu, dan pemahamannya habis bersama proyek berikutnya.',
          b('Bertahun-tahun.') + ' Sebagian rasa kesalmu adalah kabar baik. Kamu melihat kekurangan yang dulu tidak bisa kamu lihat.') +
        p('Jarak itu memberi perkiraan kasar tentang umur ingatanmu. Kalau dalam tiga bulan alasanmu sudah hilang, orang lain yang membaca kodemu besok pagi berada di posisi yang sama tanpa perlu menunggu tiga bulan.') },
      { id: 'alasan', title: 'Masih ingat kenapa menulisnya begitu?', body:
        p('Tulis jawabanmu sebelum membuka apa pun. Setelah itu buka pesan perubahannya dan bandingkan.') +
        screens('Tiga hasil yang mungkin', 'Isi layar di tengah paling sering muncul, dan paling banyak mengajari.',
          { name: 'Alasannya ada', state: 'ok', text: '“Stok gudang B dikirim dua kali sehari, jadi dihitung terpisah.”' },
          { name: 'Pesannya kosong', state: 'empty', text: '“update”' },
          { name: 'Ingatan meleset', state: 'error', text: 'Alasanmu dulu berbeda dari yang kamu ingat.' }) +
        p('Hasil pertama layak dirayakan, karena kamu di masa lalu berbuat baik kepadamu hari ini. Hasil kedua menunjukkan apa yang akan ditemukan orang lain. Hasil ketiga mengejutkan: kamu bisa sangat yakin tentang alasan sebuah keputusan dan tetap keliru. Ingatan mudah merapikan cerita.',
          'Kalau kamu mendapat hasil ketiga, jangan buru-buru menganggap dirimu pelupa. Itu alasan bagus untuk tidak lagi mengandalkan ingatan siapa pun, termasuk ingatan rekan yang bercerita dengan sangat yakin.') },
      { id: 'keadaan', title: 'Keadaan apa yang tidak tampak di kode itu?', body:
        p('Coba daftar apa yang sedang terjadi waktu itu. Mungkin ada demo besok pagi. Mungkin aturan bisnisnya berubah dua kali dalam sehari. Mungkin kamu baru pindah tim dan malu bertanya.',
          'Sekarang baca ulang kodenya sebagai orang asing. Tidak satu pun dari daftar tadi bisa ditebak dari sana. Orang asing itu hanya akan melihat syarat ganda yang aneh, lalu menyimpulkan sesuatu tentang ketelitianmu.',
          'Pertanyaan lanjutannya sedikit tidak nyaman: kapan terakhir kali kamu yang menjadi orang asing itu bagi kode milik rekanmu?',
          'Ingat satu kejadian saja. Apa yang waktu itu kamu simpulkan, dan apakah kamu sempat menanyakannya kepada orang yang bersangkutan?') },
      { id: 'pola', title: 'Apa yang terbaca dari jawabanmu', body:
        table(['Yang kamu temukan', 'Arti yang mungkin', 'Yang bisa dicoba'],
          ['Kode bingung, pesan kosong', 'Kamu mengandalkan ingatan', 'Tulis alasan sebelum menyimpan'],
          ['Kode bingung, pesan jelas', 'Catatanmu ada, tetapi jauh dari kodenya', 'Salin satu kalimat jadi komentar'],
          ['Kode jelas, pesan kosong', 'Namanya sudah bekerja baik', 'Pertahankan, tambah alasan bila ada pilihan sulit'],
          ['Kamu malu dan ingin cepat menggantinya', 'Kamu menilai diri dari satu potong kode', 'Beri keringanan yang sama seperti untuk rekan']) +
        p('Baris terakhir tampak seperti urusan perasaan, padahal akibatnya teknis. Rasa malu mendorong orang menulis ulang terburu-buru, tanpa mengecek apa yang dijaga kode lama. Kodemu sendiri pun bisa menyimpan aturan yang sudah kamu lupakan.') },
      { id: 'langkah', title: 'Satu langkah kecil', body:
        p('Buka tiga perubahan terakhir yang kamu simpan. Untuk masing-masing, tanyakan: kalau aku membacanya enam bulan lagi, apakah alasannya akan kutemukan? Pilih satu yang jawabannya tidak, lalu tambahkan komentar satu kalimat di dekat kodenya hari ini, selagi kamu masih ingat.',
          'Lakukan juga hal kecil untuk orang lain. Ketika nanti kamu menemukan kode aneh dan nama yang muncul adalah nama rekan, ingat rasa hening beberapa detik tadi. Orang itu mungkin sama terkejutnya kalau melihatnya lagi sekarang.',
          'Lalu tanyakan saja dengan santai: “Kamu masih ingat ini dulu kenapa?” Kalau ia menjawab tidak, kamu sudah tahu persis bagaimana rasanya, dan kalian bisa mencari jawabannya bersama.') },
    ],
  },
];
