import { p, ul, ol, b, c, pre, quote, table, checks, story, chat, hub, vs, fig, node, arr, row, range, quad, receipt, anatomy } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w28-25-membuat-peta-sebelum-menggali',
    title: 'Membuat Peta Sebelum Menggali Kode Lama',
    excerpt: 'Satu kotak di tengah kertas, panah masuk, panah keluar, dan satu pertanyaan kosong. Begini peta kecil mengubah cara kamu mengerjakan kode gaji.',
    tags: ['Kode lama', 'Perencanaan'],
    lead: 'Kamu sudah tahu alasan di balik fungsi penggajian yang aneh itu. Uang transpor tetap belum masuk ke slip. Sebelum tanganmu kembali ke keyboard, ambil selembar kertas.',
    sections: [
      { id: 'kenapa', title: 'Paham satu fungsi belum berarti paham akibatnya', body:
        p('Setelah menggali riwayat, kamu mengerti apa yang dilakukan ' + c('fixFinal2') + ' dan kenapa ia menaruh sisa pembulatan di uang makan. Pengetahuan itu berhenti di batas fungsinya. Yang belum kamu tahu, siapa saja di luar sana yang bersandar padanya.',
          'Mengubah kode berarti mengubah janji kepada semua pemakainya. Kalau kamu hanya mengenal satu pemakai, kamu hanya akan menguji satu janji. Peta dibuat supaya pemakai lain kelihatan sebelum mereka terganggu.') },
      { id: 'gambar', title: 'Kotak, panah masuk, panah keluar', body:
        p('Tulis nama fungsinya di tengah. Di sebelah kiri, semua yang memanggilnya. Di sebelah kanan, semua yang ia ubah. Tidak perlu aplikasi khusus dan tidak perlu simbol resmi.') +
        fig('Peta satu fungsi gaji', 'Kiri berasal dari pencarian, kanan dari membaca isi fungsinya.',
          row(node('Slip bulanan', 'sudah diketahui'), arr(), node('fixFinal2', 'menampung sisa rupiah', true), arr(), node('Uang makan', 'satu-satunya yang diubah')),
          row(node('Tunjangan hari raya', 'baru ketahuan'), arr(), node('Laporan tahunan', 'baru ketahuan'))) +
        p('Bagian kanan menenangkan: hanya uang makan yang disentuh. Bagian kiri mengejutkan. Selain slip bulanan, perhitungan tunjangan hari raya dan laporan tahunan ikut memakainya. Kalau tadi kamu hanya menguji slip bulanan, dua pemakai lain akan menguji perubahanmu sendiri, pada waktu yang mereka pilih.') },
      { id: 'kosong', title: 'Pertanyaan yang ditulis di bawah kotak', body:
        p('Sambil menggambar, muncul pertanyaan yang tidak bisa dijawab: bagaimana dengan karyawan yang tidak mendapat uang makan? Kalau komponennya tidak ada, sisanya ditaruh di mana?',
          'Kamu memeriksa. Ternyata sisanya diabaikan begitu saja. Dalam contoh ini ada tiga orang seperti itu, dan bagian keuangan selama ini membetulkan slip mereka dengan tangan setiap bulan. Tidak pernah ada tiketnya, karena sudah dianggap bagian dari pekerjaan.',
          'Temuan ini tidak dicari siapa pun. Ia muncul karena kertasnya punya tempat kosong yang meminta diisi.') },
      { id: 'kerja', title: 'Baru sesudah itu bekerja', body:
        p('Dengan peta di samping keyboard, urutan pengerjaannya jadi jelas dan setiap langkahnya kecil:') +
        ol('Ganti nama fungsinya menjadi ' + c('taruhSelisihPembulatan') + ' tanpa mengubah isinya.',
          'Salin alasan dari pesan perubahan lama menjadi komentar tepat di atasnya.',
          'Tambahkan uang transpor sebagai komponen baru, sehingga ikut dihitung dalam pencocokan.',
          'Jalankan ulang slip bulan lalu tanpa uang transpor, dan pastikan semuanya sama persis.',
          'Cek juga tunjangan hari raya dan laporan tahunan, karena keduanya ada di peta.') +
        p('Kasus tiga karyawan tadi dicatat sebagai tiket terpisah. Ia nyata dan layak dibereskan, tetapi mencampurnya ke perubahan ini akan membuat perbandingan hasil lama dan baru tidak lagi bersih.') },
      { id: 'harga', title: 'Harganya terasa', body:
        p('Perkiraan setengah hari berubah menjadi tiga hari. Atasanmu bertanya kenapa menambah satu baris di slip butuh selama itu, dan pertanyaan itu adil. Dari tempatnya berdiri, yang bertambah memang satu baris.',
          'Tunjukkan petanya. Tiga panah masuk dan satu pertanyaan kosong lebih cepat dipahami daripada penjelasan tentang kode lama yang rumit. Ia bisa melihat bahwa dua hari tambahan itu membeli kepastian untuk tunjangan hari raya dan laporan tahunan.',
          'Keuntungannya muncul dalam bentuk yang mudah terlewat: hari gajian berjalan biasa saja, dan tidak ada telepon dari bagian keuangan. Pekerjaan pencegahan jarang mendapat tepuk tangan, jadi simpan petanya sebagai bukti kecil untukmu sendiri.') },
      { id: 'ukuran', title: 'Seberapa besar petanya', body:
        p('Peta ini alat sementara. Cukup satu lapis di sekitar kode yang akan kamu ubah, dan boleh jelek. Kalau kamu mulai menggambar seluruh sistem penggajian, kamu sedang menunda.',
          'Untuk fungsi yang hanya dipanggil dari satu tempat di berkas yang sama, petanya bisa cukup di kepala. Untuk kode yang dipakai lintas bagian, kertas menang karena ia tidak lupa. Patokannya sederhana: ' + b('berhentilah menggambar ketika kamu sudah bisa menyebut semua orang yang akan terkejut kalau kamu salah.')) },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w28-26-panah-yang-tidak-diduga',
    title: 'Ada Panah yang Tidak Kamu Duga di Petamu',
    excerpt: 'Pencarian pemanggil fungsi menampilkan tiga nama, padahal kamu hanya mengenal satu. Isi sepuluh menit berikutnya sebelum menyentuh kode itu.',
    tags: ['Kode lama', 'Debugging'],
    lead: 'Kamu menjalankan pencarian sekadar untuk formalitas. Yang kamu harapkan satu hasil. Layar menampilkan tiga, dan dua di antaranya berasal dari folder yang belum pernah kamu buka.',
    sections: [
      { id: 'momen', title: 'Hasil pencarian yang lebih panjang', body:
        p('Bayangkan aplikasi pembayaran sekolah. Kamu diminta mengubah fungsi ' + c('hitungSisaSPP') + ' supaya siswa yang mendapat keringanan ditampilkan dengan benar di halaman orang tua. Kamu mencari siapa saja yang memakainya.') +
        pre('halaman/orangtua.js:31\npekerjaan/kunci-kartu-ujian.js:12\nlaporan/rekap-yayasan.js:77') +
        p('Baris pertama sudah kamu tahu. Baris kedua membuatmu berhenti: fungsi yang sama menentukan apakah kartu ujian seorang siswa terkunci. Perubahan kecil pada tampilan bisa membuat anak yang seharusnya boleh ikut ujian tertahan di pintu kelas.') },
      { id: 'terjadi', title: 'Apa arti panah kejutan', body:
        p('Panah yang tidak diduga berarti gambaranmu tentang sistem ini kurang lengkap. Kamu mengira fungsi itu milik sebuah halaman. Kenyataannya ia sudah menjadi milik bersama, dan setiap pemakai punya harapan sendiri terhadap hasilnya.',
          'Harapan itu bisa berbeda walaupun angkanya sama. Halaman orang tua ingin angka yang jelas dibaca. Pengunci kartu hanya peduli apakah hasilnya nol. Rekap yayasan menjumlahkan semuanya. Mengubah arti “sisa” demi satu pemakai bisa merusak dua lainnya.') +
        table(['Pemakai', 'Yang ia harapkan', 'Rusak kalau...'],
          ['Halaman orang tua', 'Angka setelah keringanan', 'Keringanan tidak dihitung'],
          ['Kunci kartu ujian', 'Nol berarti lunas', 'Hasilnya jadi teks atau kosong'],
          ['Rekap yayasan', 'Angka sebelum keringanan?', 'Belum diketahui']) },
      { id: 'tanda', title: 'Panah yang paling perlu dicurigai', body:
        ul(b('Pekerjaan terjadwal.') + ' Ia berjalan tengah malam, tanpa orang yang melihat hasilnya langsung.',
          b('Laporan berkala.') + ' Kesalahannya baru terlihat akhir bulan atau akhir tahun.',
          b('Pemakai dari tim lain.') + ' Mereka tidak tahu kamu sedang mengubah sesuatu.',
          b('Pemanggilan lewat nama yang dirangkai.') + ' Editor tidak bisa melacaknya, sehingga jumlah panahnya mungkin lebih banyak daripada yang tampak.') +
        p('Semakin lama jarak antara perubahan dan akibatnya, semakin penting panah itu diperiksa sekarang. Kesalahan yang muncul tiga bulan lagi sulit dihubungkan dengan pekerjaanmu hari ini.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        story('Mengenal pemakai yang baru ditemukan', 'Waktunya contoh. Pakai menit terbanyak untuk panah yang paling berisiko.',
          { at: 'Menit 0–1', title: 'Tulis semuanya', text: 'Gambar tiga panah itu, termasuk yang tidak kamu mengerti.' },
          { at: 'Menit 1–5', title: 'Buka tiap pemanggil', text: 'Baca hanya beberapa baris setelah hasilnya diterima. Dipakai untuk apa?' },
          { at: 'Menit 5–7', title: 'Beri tanda risiko', text: 'Mana yang akibatnya mengenai orang, dan mana yang hanya tampilan?', tag: 'kartu ujian' },
          { at: 'Menit 7–9', title: 'Cari dengan teks', text: 'Ulangi pencarian memakai teks biasa, termasuk di berkas pengaturan dan skrip basis data.' },
          { at: 'Menit 10', title: 'Tulis satu pertanyaan', text: '“Apakah rekap yayasan menghitung sebelum atau sesudah keringanan?”', mood: 'up' }) +
        p('Setelah itu pilih jalannya. Kalau ketiga pemakai menginginkan arti yang sama, ubah fungsinya dan uji ketiganya. Kalau berbeda, biarkan fungsi lama apa adanya dan buat fungsi baru khusus untuk halaman orang tua, dengan nama yang menyebutkan bedanya.') },
      { id: 'terlanjur', title: 'Kalau panahnya baru ketahuan setelah rilis', body:
        p('Yang pertama diurus adalah orang yang terdampak. Dalam contoh ini, minta petugas sekolah membuka kunci kartu secara manual sambil kamu mengembalikan perubahan. Penjelasan teknis bisa menunggu.') +
        chat('Kabar ke petugas sekolah', 'Mulai dari yang harus dilakukan sekarang.',
          { who: 'Kamu', text: 'Pak, ada kartu ujian yang terkunci padahal SPP-nya lunas. Penyebabnya perubahan kami tadi pagi.', me: true },
          { who: 'Kamu', text: 'Ini daftar 14 siswanya. Tolong diizinkan ikut dulu, sistemnya kami pulihkan siang ini.', me: true },
          { who: 'Petugas', text: 'Baik, saya teruskan ke pengawas ruang sekarang.' }) +
        p('Sesudah tenang, tambahkan panah itu ke peta dan satu tes yang menjaganya. Kejutan yang sama tidak perlu terjadi dua kali.') },
      { id: 'batas', title: 'Tidak semua panah perlu dikejar', body:
        p('Kalau perubahanmu tidak mengubah hasil, misalnya hanya mengganti nama variabel di dalam fungsi, pemakainya tidak perlu diperiksa satu per satu. Tes yang ada sudah cukup.',
          'Kalau pemanggilnya ada puluhan, jangan membaca semuanya. Kelompokkan berdasarkan cara mereka memakai hasilnya, lalu ambil satu wakil dari setiap kelompok. Tiga puluh panah sering ternyata hanya berisi empat jenis harapan.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w28-27-peta-memperlihatkan-yang-kosong',
    title: 'Peta yang Baik Memperlihatkan Apa yang Belum Kamu Tahu',
    excerpt: 'Manfaat terbesar menggambar alur kode muncul di kotak yang tidak bisa diisi. Pelajari kenapa ruang kosong itu lebih berguna daripada kotak yang penuh.',
    tags: ['Perencanaan', 'Kode lama'],
    lead: 'Pembuat peta zaman dulu membiarkan sebagian lembarnya kosong ketika belum ada yang pernah ke sana. Kekosongan itu jujur, dan pelaut memakainya untuk tahu di mana harus berhati-hati.',
    sections: [
      { id: 'prinsip', title: 'Kepala mengisi, kertas menolak', body:
        p('Ketika kamu memikirkan sebuah sistem di kepala, gambarnya selalu terasa utuh. Bagian yang tidak kamu ketahui tidak tampak sebagai lubang. Pikiranmu melompatinya dengan halus, sambil membisikkan “nanti juga jelas”.',
          'Kertas tidak bisa melakukan itu. Saat menggambar panah, kamu harus menentukan dari mana dan ke mana. Kalau tidak tahu, ujung panahnya menggantung. ' + b('Peta berguna karena ia memaksa ketidaktahuanmu mempunyai bentuk dan tempat.'),
          'Karena itu, peta yang selesai tanpa satu pun tanda tanya patut dicurigai. Mungkin kodenya memang sederhana. Mungkin juga kamu menggambar apa yang kamu bayangkan, tanpa memeriksanya.') },
      { id: 'lambat', title: 'Kenapa terasa lambat', body:
        p('Menggambar siapa memanggil siapa selama tiga puluh menit tidak menghasilkan kode satu baris pun. Papan kerja tidak bergerak. Dibandingkan rekan yang sudah mulai mengetik, kamu tampak tertinggal.') +
        range('Kapan pertanyaan yang sama ditemukan', 'Contoh perbandingan untuk satu pertanyaan yang terlewat, dalam jam kerja yang habis.', 'jam', 24,
          { name: 'Di kertas', from: 0.5, to: 1, note: 'satu coretan' },
          { name: 'Saat mengetik', from: 2, to: 6, note: 'sebagian kode diulang' },
          { name: 'Setelah dirilis', from: 8, to: 24, note: 'data dan orang ikut diurus' }) +
        p('Pertanyaannya sama pada ketiga baris. Yang berbeda hanya kapan ia ditemukan. Menggambar memindahkan pertemuan itu ke tempat yang paling murah, dan itulah yang kamu beli dengan tiga puluh menit tadi.') },
      { id: 'jenis', title: 'Tiga jenis kekosongan', body:
        table(['Yang kosong', 'Contoh di aplikasi rental mobil', 'Artinya'],
          ['Kotak tanpa isi', '“Hitung denda” ada, isinya tidak jelas', 'Baca kodenya sebelum lanjut'],
          ['Panah tanpa asal', 'Status “ditahan” muncul, entah siapa yang mengisi', 'Ada pemakai yang belum ditemukan'],
          ['Cabang tanpa ujung', 'Mobil dikembalikan di kota lain, lalu?', 'Aturannya mungkin belum pernah dibuat']) +
        p('Jenis ketiga paling berharga. Dua yang pertama bisa kamu isi sendiri dengan membaca lebih banyak. Yang ketiga tidak akan selesai dengan membaca, karena jawabannya memang belum ada. Kamu perlu membawanya kepada orang yang berhak memutuskan.') },
      { id: 'domain-lain', title: 'Denah rumah dan sakelar yang lupa', body:
        p('Pemilik rumah sering baru menyadari kekurangan saat melihat denah instalasi listrik. Di gambar tangga ada satu lampu dan satu sakelar di bawah. Lalu seseorang bertanya, “Kalau sudah di atas, mematikannya bagaimana?”',
          'Selama masih berupa obrolan, tidak ada yang memikirkannya. Semua orang bilang “ada lampu di tangga” dan merasa sudah sepaham. Denah memaksa sakelarnya digambar di satu titik, dan titik kosong di lantai atas langsung terlihat.',
          'Menambah sakelar di kertas butuh satu garis. Setelah tembok diplester, butuh tukang dan debu. Kode lama yang sudah berjalan mirip rumah yang sudah dihuni: membongkarnya selalu mengganggu orang yang tinggal di sana.') },
      { id: 'daftar', title: 'Ruang kosong adalah daftar kerjamu', body:
        p('Setelah menggambar, salin semua tanda tanya ke satu daftar. Urutkan berdasarkan dua hal: seberapa besar kemungkinan jawabannya mengubah rencanamu, dan seberapa mudah dicari.') +
        ol('Yang mengubah rencana dan mudah dicari: kerjakan sekarang.',
          'Yang mengubah rencana dan sulit dicari: tanyakan hari ini juga, karena jawabannya butuh waktu.',
          'Yang tidak mengubah rencana: catat, lalu tinggalkan.') +
        p('Daftar ini juga menjawab pertanyaan “sudah sampai mana?” dengan jujur. “Masih tiga hal yang belum kutahu, dua di antaranya sedang kutanyakan” jauh lebih bermakna daripada “sekitar tujuh puluh persen”.') },
      { id: 'retak', title: 'Kapan peta berhenti menolong', body:
        p('Peta cepat basi. Kodenya berubah pekan depan dan gambarnya tidak ikut. Karena itu, perlakukan ia sebagai catatan untuk satu pekerjaan, dan beri tanggal. Yang layak disimpan lama adalah kesimpulannya, dalam bentuk komentar atau tes.',
          'Peta juga bisa menjadi tempat bersembunyi. Kalau semua tanda tanya yang tersisa tidak lagi mengubah rencana, menambah kotak hanya terasa produktif. Beberapa hal memang baru bisa diketahui setelah satu perubahan kecil dicoba dan dilihat hasilnya. Ketika sampai di titik itu, letakkan pensilnya.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w28-28-sekalian-semua-dibetulkan',
    title: 'Mitos: Mumpung di Sini, Sekalian Saja Semua Dibetulkan',
    excerpt: 'Memetakan kode lama selalu memunculkan masalah lain. Kenapa membetulkan semuanya dalam satu perubahan justru membuat penyebabnya susah dilacak.',
    tags: ['Refactoring', 'Kebiasaan kerja'],
    lead: 'Kamu datang untuk mengganti satu engsel. Di dalam lemari, cat mengelupas, rak miring, dan ada sekrup longgar. Obeng sudah di tangan. Apa salahnya sekalian?',
    sections: [
      { id: 'terasa', title: 'Kenapa terdengar bijak', body:
        p('Sebuah aplikasi klub olahraga memintamu mengubah cara menghitung masa berlaku kartu anggota. Sambil membaca, kamu menemukan tiga hal lain: nama fungsi yang menyesatkan, kueri yang lambat, dan email pengingat yang terkirim dua kali untuk sebagian orang.',
          'Alasan untuk membereskan semuanya terasa kuat. Konteksnya masih hangat di kepala. Membuka berkas ini lagi bulan depan berarti belajar ulang. Meninggalkan masalah yang sudah kelihatan juga terasa tidak bertanggung jawab.',
          'Semua alasan itu benar sebagai alasan untuk membereskannya. Yang keliru hanya satu kata: “sekalian”, dalam arti satu perubahan yang sama.') },
      { id: 'biaya', title: 'Ketika hasilnya berbeda dan tidak ada yang tahu sebabnya', body:
        p('Kamu mengirim keempatnya bersama. Dua hari kemudian, petugas meja depan melapor bahwa beberapa anggota ditolak di pintu masuk.') +
        vs('Mencari penyebabnya', 'Satu perubahan besar', 'Empat perubahan kecil',
          ['Empat tersangka sekaligus', 'Lihat mana yang terakhir dirilis'], ['Membatalkan berarti kehilangan semuanya', 'Batalkan satu, sisanya tetap'], ['Peninjau membaca 600 baris', 'Peninjau membaca 40 baris'], ['Perbandingan hasil penuh perbedaan', 'Setiap perbedaan punya satu sebab']) +
        p('Baris terakhir paling terasa saat bekerja dengan kode lama. Cara terbaik memastikan kamu tidak merusak apa-apa adalah membandingkan hasil sebelum dan sesudah. Kalau empat hal berubah bersamaan, kamu akan melihat ratusan perbedaan dan tidak bisa memilah mana yang disengaja.') },
      { id: 'struk', title: 'Ongkos lain yang jarang disebut', body:
        receipt('Struk: “sekalian saja”', 'Contoh untuk tiket kartu anggota.', 'tiket utama terlambat sepekan',
          ['Perbaikan yang diminta, sudah jadi', 'tertahan'],
          ['Email ganda ternyata rumit', '2 hari'],
          ['Peninjau meminta penjelasan kueri', '1 hari'],
          ['Pengujian ulang semuanya', '1 hari'],
          ['Klub menunggu tanpa kabar', 'kepercayaan']) +
        p('Bagian yang diminta sebenarnya selesai di hari pertama. Ia ikut menunggu karena menumpang kendaraan yang sama dengan tiga pekerjaan yang tidak diminta siapa pun. Bagi klub, yang terlihat hanya satu perubahan kecil yang tidak kunjung datang.') },
      { id: 'ganti', title: 'Catat, selesaikan, kembali', body:
        p('Kebiasaan penggantinya tidak menyuruhmu tutup mata. Setiap temuan tetap dihargai, hanya jalurnya dipisah.') +
        ol(b('Saat menemukan masalah, tulis satu baris.') + ' Tempatnya di pinggir peta atau di catatan tiket. Jangan pindah jendela.',
          b('Kembali ke yang diminta') + ' sampai selesai dan terkirim.',
          b('Ubah tiap catatan menjadi tiket') + ' yang memuat lokasi, gejala, dan siapa yang terkena.',
          b('Usulkan satu yang paling merugikan') + ' untuk dikerjakan segera, selagi konteksnya masih segar.') +
        quote('Contoh isi tiket: “Email pengingat terkirim dua kali untuk anggota yang punya dua cabang. Terlihat di fungsi kirimPengingat. Keluhan ke meja depan ada, belum dihitung jumlahnya.”') +
        p('Langkah keempat menjawab kekhawatiran soal konteks yang mendingin. Kamu tetap bisa mengerjakannya besok pagi. Bedanya, ia berjalan dengan perubahan dan pengujiannya sendiri.') },
      { id: 'benar', title: 'Kapan “sekalian” memang tepat', body:
        p('Ada perapian yang memang harus dilakukan supaya perubahan utama bisa masuk dengan aman. Mengganti nama fungsi yang menyesatkan sebelum menambah logika di dalamnya adalah contoh yang baik. Simpan sebagai commit terpisah tepat sebelum perubahan utamanya, supaya keduanya bisa dibaca sendiri-sendiri.',
          'Perbaikan yang sangat kecil dan tidak mengubah perilaku, seperti ejaan di komentar yang sedang kamu sunting, juga tidak perlu tiket. Dan kalau temuanmu berbahaya, misalnya data anggota bisa dibuka orang lain, hentikan pekerjaan utama dan dahulukan itu.') +
        quad('Temuan di tengah jalan', 'Kotak yang disorot paling sering membuat orang tergoda.', ['Tidak perlu untuk tiket ini', 'Perlu untuk tiket ini'], ['Mengubah perilaku', 'Tidak mengubah perilaku'],
          [['Catat', 'Tiket sendiri'], ['Bahas dulu', 'Ruang lingkupnya berubah'], ['Lewati atau catat', 'Kerjakan bila senggang'], ['Rapikan dulu', 'Commit terpisah']], 0) },
      { id: 'tenang', title: 'Meninggalkan masalah tanpa merasa bersalah', body:
        p('Yang membuat kita berat pergi adalah dugaan bahwa masalah yang ditinggalkan akan terlupakan. Dugaan itu masuk akal kalau catatannya hanya ada di kepala. Dengan tiket yang jelas, masalahnya sekarang justru lebih mungkin dibereskan daripada kemarin, ketika belum ada yang mengetahuinya.',
          'Petamu juga masih ada. ' + b('Lemari itu boleh dibuka lagi besok, setelah engselnya terpasang dan pintunya bisa ditutup.')) },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w28-29-peta-satu-kertas',
    title: 'Menggambar Peta Satu Kertas untuk Fungsi yang Akan Diubah',
    excerpt: 'Empat bagian kertas, dua kali pencarian, dan satu foto untuk tiket. Dikerjakan langkah demi langkah pada fungsi stok di sebuah aplikasi toko roti.',
    tags: ['Perencanaan', 'Kode lama'],
    lead: 'Siapkan satu lembar kertas dan bolpoin. Kalau petanya tidak muat di satu lembar, itu informasi juga: perubahan yang akan kamu buat mungkin terlalu besar.',
    sections: [
      { id: 'tugas', title: 'Tugas contohnya', body:
        p('Sebuah toko roti menjual lewat kasir dan aplikasi. Kamu diminta membuat roti yang dipesan untuk besok tidak mengurangi stok hari ini. Kodenya mengarah ke satu fungsi lama bernama ' + c('kurangiStok') + '.',
          'Belum ada yang diubah. Tujuan setengah jam ke depan hanya mengisi empat sisi kertas: tengah, kiri, kanan, dan bawah.') },
      { id: 'tengah', title: 'Tengah: nama dan janjinya', body:
        p('Tulis nama fungsinya di dalam kotak, lalu di bawahnya satu kalimat tentang apa yang ia lakukan sekarang. Bukan yang seharusnya. Untuk contoh ini: “mengurangi jumlah roti di tabel stok sesuai pesanan”.',
          'Kalau kalimatnya butuh dua kata “dan”, fungsinya mungkin mengerjakan beberapa hal. Tandai, karena masing-masing punya pemakai yang bisa berbeda.') },
      { id: 'kiri', title: 'Kiri: semua yang memanggil', body:
        p('Pakai fitur cari pemakaian di editormu lebih dulu. Lalu ulangi dengan pencarian teks biasa di seluruh proyek:') +
        pre('git grep -n "kurangiStok"\ngit grep -n "kurangi_stok"\ngit grep -n "kurangi"') +
        p('Pencarian kedua dan ketiga menangkap yang lolos dari editor: nama yang disimpan di berkas pengaturan, tugas terjadwal, prosedur di basis data, atau pemanggilan yang namanya dirangkai dari potongan teks seperti ' + c('"kurangi" + jenis') + '. Kalau ada aplikasi lain yang memakai basis data yang sama, cari juga di sana.',
          'Hasil untuk toko roti: kasir, aplikasi pemesanan, dan satu yang tidak disangka, yaitu skrip malam yang mencatat roti tidak laku.') },
      { id: 'kanan', title: 'Kanan: semua yang diubah', body:
        p('Baca isi fungsinya dan catat setiap bekas yang ditinggalkan di luar dirinya. Nilai yang dikembalikan hanya salah satunya.') +
        table(['Jenis bekas', 'Temuan di contoh'],
          ['Tabel', 'Kolom jumlah di tabel stok'],
          ['Catatan', 'Satu baris di riwayat stok'],
          ['Pesan keluar', 'Notifikasi “stok menipis” ke dapur'],
          ['Berkas atau tembolok', 'Daftar menu di aplikasi diperbarui']) +
        p('Notifikasi ke dapur adalah temuan penting. Kalau pesanan besok tidak lagi mengurangi stok, dapur juga tidak akan diberi tahu bahwa besok ada tiga puluh roti yang harus dibuat. Perubahan yang diminta diam-diam menghapus sebuah kebiasaan kerja.') },
      { id: 'bawah', title: 'Bawah: yang belum terjawab', body:
        p('Sekarang tulis pertanyaan yang muncul selama mengisi tiga sisi tadi. Berikut kertas yang sudah penuh:') +
        hub('Peta satu kertas: kurangiStok', 'Nomor 1–3 dari sisi kiri, 4–5 dari sisi kanan, 6 dari bagian bawah.', 'kurangiStok', 'mengurangi jumlah roti sesuai pesanan',
          ['Kasir', 'selalu untuk hari ini'],
          ['Aplikasi', 'hari ini atau besok'],
          ['Skrip malam', 'roti tidak laku'],
          ['Stok dan riwayatnya', 'dibaca laporan harian'],
          ['Notifikasi dapur', 'dipakai merencanakan produksi'],
          ['Belum terjawab', 'Siapa memberi tahu dapur soal pesanan besok?']) +
        p('Pertanyaan nomor enam lebih baik ditanyakan ke kepala dapur sebelum kode ditulis. Jawabannya bisa mengubah bentuk fitur, misalnya menambahkan daftar produksi untuk besok.') },
      { id: 'pakai', title: 'Foto, tempel, lalu gunakan', body:
        p('Foto kertasnya dan tempelkan di tiket bersama satu kalimat ringkasan. Peninjau akan tahu apa yang sudah kamu periksa, dan bisa menunjuk panah yang terlewat. Itu jauh lebih mudah daripada meminta mereka menebak dari kodenya.') +
        checks('Kertas sudah cukup kalau',
          'Setiap pemanggil sudah kubuka dan kutahu kenapa ia memanggil.',
          'Aku sudah mencari dengan teks, tidak hanya lewat editor.',
          'Semua yang diubah fungsi ini tercatat, termasuk pesan keluar.',
          'Setiap pertanyaan punya orang atau tempat untuk ditanyakan.',
          'Foto dan tanggalnya sudah ada di tiket.') +
        p('Kalau pemanggilnya lebih dari sepuluh, tulis kelompoknya saja. Kalau fungsi ini hanya dipakai di satu tempat dan tidak meninggalkan bekas di luar, kamu akan selesai dalam lima menit, dan lima menit itu tetap berguna karena sekarang kamu tahu pasti.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w28-30-setengah-hari-jadi-tiga-hari',
    title: 'Setengah Hari yang Menjadi Tiga Hari: Apa yang Kamu Katakan?',
    excerpt: 'Menjelaskan pekerjaan yang membengkak kepada orang yang hanya melihat satu baris itu sulit. Periksa kebiasaanmu dan susun kalimat yang lebih jernih.',
    tags: ['Komunikasi', 'Estimasi'],
    lead: '“Kok lama? Kan cuma nambah satu baris.” Pertanyaannya terdengar ringan. Mulutmu terbuka, dan yang ingin keluar adalah penjelasan sepanjang dua puluh menit tentang kode lama.',
    sections: [
      { id: 'ingat', title: 'Ingat kejadian terakhir', body:
        p('Pilih satu pekerjaan yang membengkak dalam beberapa bulan ini. Tulis tiga hal: perkiraan awalmu, lama sebenarnya, dan kalimat pertama yang kamu ucapkan ketika ditanya kenapa.',
          'Kalimat pertama itu yang akan kita lihat. Bukan untuk menilaimu, karena tidak ada orang yang tampil terbaik saat merasa disudutkan. Kalimat itu menunjukkan apa yang kamu kira sedang dipertanyakan.') },
      { id: 'dengar', title: 'Apa yang kamu dengar dari pertanyaan “kok lama”?', body:
        table(['Yang kamu dengar', 'Biasanya kamu menjawab', 'Yang mungkin ia butuhkan'],
          ['“Kamu lambat”', 'Membela diri', 'Tahu apakah jadwal lain ikut mundur'],
          ['“Kamu tidak bilang”', 'Minta maaf panjang', 'Kabar lebih awal di kesempatan berikutnya'],
          ['“Aku tidak paham”', 'Menjelaskan teknis', 'Satu gambaran sederhana'],
          ['“Masih akan bertambah?”', 'Menenangkan', 'Tanggal dan apa yang masih belum pasti']) +
        p('Kolom kiri adalah tafsiranmu, dan kolom kanan adalah hal yang bisa kamu tanyakan. Kalau ragu, tanyakan langsung: “Yang paling perlu diketahui sekarang jadwalnya atau sebabnya?” Dengan satu kalimat itu, kamu tidak perlu menebak nada orang.') },
      { id: 'kapan', title: 'Kapan kamu sadar pekerjaannya membesar?', body:
        ul(b('Hari pertama, dan langsung mengabari.') + ' Kebiasaan yang bagus. Pertanyaan “kok lama” mungkin jarang kamu terima.',
          b('Hari pertama, tetapi menunggu.') + ' Kamu berharap bisa mengejar. Harapan itu yang mengubah kabar biasa menjadi kejutan.',
          b('Hari terakhir.') + ' Mungkin tidak ada titik untuk memeriksa ulang perkiraan. Coba pasang satu titik ketika separuh waktunya habis.',
          b('Saat ditanya.') + ' Pekerjaannya menyerapmu sepenuhnya. Itu menyenangkan, dan orang lain tetap perlu tahu.') +
        p('Perhatikan jaraknya. Kebanyakan kekecewaan tumbuh di antara saat kamu tahu dan saat kamu memberi tahu. Tiga hari yang dikabarkan pada hari pertama terasa sebagai rencana baru. Tiga hari yang ketahuan pada hari ketiga terasa sebagai janji yang gagal.') },
      { id: 'berhasil', title: 'Penjelasan mana yang pernah berhasil?', body:
        p('Ingat satu kesempatan ketika lawan bicaramu mengangguk dan benar-benar paham. Apa yang kamu pakai waktu itu? Sering kali bentuknya sesuatu yang bisa dilihat atau dibayangkan: gambar panah, contoh satu pelanggan, atau perbandingan dengan renovasi rumah.') +
        anatomy('Tiga kalimat yang cukup', 'Contoh dari penambahan satu kolom di struk bengkel.',
          ['Menampilkannya sendiri selesai kemarin.', 'Mengakui bahwa bagian yang ia lihat memang kecil.'],
          ['Hitungan yang sama ternyata dipakai untuk klaim garansi dan komisi mekanik,', 'Menunjukkan apa yang tidak terlihat, dengan benda yang ia kenal.'],
          ['jadi dua hari ini kupakai memastikan keduanya tidak berubah.', 'Menjelaskan apa yang ia dapatkan dari tambahan waktunya.']) +
        p('Tidak ada nama fungsi di sana, tidak ada keluhan tentang kode lama, dan tidak ada permintaan maaf berlebihan. Kalau ia ingin tahu lebih jauh, ia akan bertanya.') },
      { id: 'jujur', title: 'Bagian yang tidak enak ditanyakan', body:
        p('Kadang tambahan waktunya memang bukan karena kode lama. Mungkin kamu mengerjakan perapian yang tidak diminta, tersangkut pada hal yang bisa ditanyakan dalam lima menit, atau sedang tidak fokus karena urusan lain.',
          'Kamu tidak harus menceritakan semuanya kepada atasan, tetapi jangan membohongi catatanmu sendiri. Pisahkan waktunya dengan jujur: berapa untuk memahami, berapa untuk mengetik, berapa untuk memeriksa, dan berapa yang tersesat. Kalau bagian “tersesat” selalu paling besar, perbaikannya adalah meminta bantuan lebih cepat, dan perkiraan yang lebih panjang tidak akan menolong.') },
      { id: 'langkah', title: 'Satu langkah untuk pekerjaan berikutnya', body:
        p('Siapkan kalimatnya sebelum dibutuhkan. Begitu kamu menemukan pemakai kedua atau pertanyaan yang tidak terjawab, kirim pesan ini pada hari yang sama:') +
        quote('“Perkiraan awalku setengah hari. Setelah kubuka, [hal yang ia kenal] ikut memakai hitungan ini, jadi perlu sampai [hari]. Kalau harus lebih cepat, yang bisa dikurangi adalah [bagian], dengan risiko [akibat].”') +
        p('Bagian terakhir memberi ia pilihan nyata. Ia mungkin memilih menunggu, mungkin memilih risiko yang kecil. Keduanya lebih baik daripada menebak-nebak kenapa satu baris belum juga muncul.',
          'Simpan juga angka awal dan angka akhirnya. Setelah lima pekerjaan, kamu akan melihat pola yang bisa dipakai untuk perkiraan berikutnya, dan pertanyaan “kok lama” pelan-pelan akan lebih jarang datang.') },
    ],
  },
];
