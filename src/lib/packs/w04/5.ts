import { p, ul, ol, b, quote, table, fig, node, ask, arr, row, vs, checks, story, chat, range, cycle, anatomy, dots, halve } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w04-25-menyepakati-arti-selesai',
    title: 'Menyepakati Arti Selesai Sebelum Tiketnya Dipindah',
    excerpt: 'Definisi selesai yang dipakai lahir dari obrolan singkat antara pembuat, penguji, dan orang yang terdampak. Ini cara menyusunnya, harganya, dan batasnya.',
    tags: ['Definisi selesai', 'Kerja tim'],
    lead: 'Kolom terakhir di papan tugas biasanya berisi satu kata. Memberi arti pada kata itu butuh setengah jam, beberapa orang, dan keberanian untuk mencoret.',
    sections: [
      { id: 'kumpul', title: 'Empat orang dan satu pertanyaan', body:
        p('Bayangkan kamu mengajak penguji, petugas loket, dan kepala bagian duduk bersama. Fiturnya pendaftaran ulang anggota koperasi lewat HP. Agendanya satu: apa yang harus benar sebelum tiket boleh masuk kolom Selesai?',
          'Jawaban akan berdatangan. Penguji ingin kasus gagal dicoba. Petugas ingin status anggota tampak di layarnya. Kepala bagian ingin anggota berhenti antre hanya untuk bertanya. Semua permintaan itu wajar, dan semuanya selama ini hanya hidup di kepala masing-masing.',
          'Yang kalian susun disebut ' + b('definisi selesai') + ': daftar pendek hal yang harus benar, berlaku untuk semua tiket sejenis, dan disetujui sebelum pekerjaan dimulai. Ia berbeda dari syarat khusus sebuah fitur, misalnya “anggota yang menunggak tidak bisa mendaftar ulang”. Syarat khusus tetap ditulis di tiketnya sendiri.') },
      { id: 'bentuk', title: 'Butir yang bisa dijawab ya atau tidak', body:
        p('Ukuran sebuah butir yang baik cukup satu: dua orang yang memeriksanya terpisah akan memberi jawaban yang sama. Kalau jawabannya bergantung pada selera, butir itu akan menjadi bahan debat di hari rilis.') +
        vs('Dari harapan ke pertanyaan', 'Harapan', 'Bisa dijawab ya atau tidak',
          ['Sudah diuji dengan baik', 'Sudah dicoba saat internet putus?'],
          ['Mudah dipakai', 'Satu orang di luar tim berhasil tanpa dibantu?'],
          ['Petugas tidak kerepotan', 'Status barunya tampak di layar petugas?'],
          ['Tidak ada error', 'Pesan gagalnya memberi tahu langkah berikutnya?']) +
        p('Perhatikan bahwa kolom kanan tidak lebih ketat. Ia hanya lebih terang. Harapan di kiri sama-sama mulia, dan justru karena mulia tidak ada yang berani mengaku belum memenuhinya.') },
      { id: 'kerja', title: 'Yang berubah dalam cara mengerjakan', body:
        p('Daftar itu paling berguna ketika dibaca di awal. Bila kamu tahu status harus tampak di layar petugas, kamu akan memikirkannya saat merancang data, ketika mengubahnya masih murah. Kalau baru dibaca di akhir, daftar yang sama berubah menjadi pos pemeriksaan yang menyebalkan.') +
        fig('Daftar dibaca dua kali', 'Kali pertama untuk merancang, kali kedua untuk memeriksa.',
          row(node('Tiket dibuka', 'baca daftarnya', true), arr(), node('Dikerjakan', 'ingat orang lain'), arr(), ask('Semua terjawab?'), arr('ya'), node('Selesai', 'boleh diumumkan'))) +
        p('Jawaban “tidak” juga berguna. Ia memberi tahu persis apa yang belum ada, sehingga kamu bisa menulis “selesai, kecuali untuk HP lama” dan orang lain tahu cara menyikapinya.') },
      { id: 'harga', title: 'Harganya akan ditanyakan', body:
        p('Setelah kesepakatan dipakai, tiket akan tampak lebih lama berada di kolom Dikerjakan. Pekerjaan yang dulu pindah hari Rabu mungkin baru pindah hari Jumat. Cepat atau lambat seseorang bertanya kenapa tim melambat.',
          'Jawaban yang jujur punya dua bagian. Sebagian waktu itu dulu juga terpakai, hanya letaknya sesudah kata selesai: perbaikan hari Kamis, telepon dari petugas, rilis tambahan. Sebagian lagi memang waktu baru, karena sekarang ada hal yang diperiksa dan dulu tidak pernah disentuh.',
          'Akui bagian kedua itu. Kalau kamu berjanji bahwa daftar ini gratis, orang akan kecewa pada tiket pertama. Yang kamu tawarkan adalah tanggal yang lebih bisa dipegang, dan bagi loket koperasi itu sangat berarti.') },
      { id: 'milik', title: 'Siapa yang memilikinya', body:
        p('Kesepakatan ini milik semua orang yang menyusunnya, dan perlu satu orang yang merawatnya. Tugas perawat itu ringan: menyimpan daftarnya di templat tiket, dan mengajak melihatnya lagi secara berkala.',
          'Undang orang yang melayani pengguna, walau hanya di pertemuan pertama. Tanpa mereka, daftarnya cenderung berisi hal teknis: kode sudah ditinjau, pengujian otomatis hijau. Itu penting, dan petugas loket tetap tidak akan tahu siapa yang sudah mendaftar ulang.') +
        ul('Tulis di tempat tiket dibuat, jangan di dokumen terpisah.',
          'Izinkan jawaban “tidak berlaku”, disertai alasannya.',
          'Ubah daftarnya bila ada kejadian baru, dan hapus yang sudah tidak menemukan apa-apa.') },
      { id: 'batas', title: 'Yang tidak bisa dijanjikan daftar ini', body:
        p('Tiket masih akan ada yang kembali. Daftar hanya bisa memuat hal yang pernah terpikir oleh seseorang. Perbedaannya, tiket yang kembali sekarang membawa kabar yang benar-benar baru, dan kamu bisa memutuskan apakah kabar itu layak menjadi butir berikutnya.',
          'Definisi selesai juga tidak menjawab apakah fiturnya berguna. Pendaftaran ulang bisa memenuhi semua butir dan tetap jarang dipakai karena anggota lebih suka datang. Untuk pertanyaan itu, kamu perlu melihat lagi beberapa waktu setelah rilis.',
          'Namun untuk urusan sehari-hari, manfaatnya langsung terasa: ketika kamu berkata selesai, petugas, penguji, dan kepala bagian mendengar hal yang sama.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w04-26-tujuh-belas-butir-di-papan',
    title: 'Tujuh Belas Butir di Papan, dan Semua Orang Mulai Diam',
    excerpt: 'Rapat syarat selesai mudah berubah menjadi papan penuh harapan. Kenali titik ketika daftarnya kebesaran, lalu pakai sepuluh menit untuk memangkasnya.',
    tags: ['Rapat', 'Definisi selesai'],
    lead: 'Papan tulis hampir penuh. Setiap orang sudah menyumbang, semuanya masuk akal, dan tidak ada yang ingin menjadi orang pertama yang memegang penghapus.',
    sections: [
      { id: 'momen', title: 'Papan yang terlihat hebat', body:
        p('Kamu memimpin rapat untuk aplikasi pemesanan servis di sebuah bengkel motor. Pertanyaannya sederhana: kapan sebuah fitur boleh disebut selesai? Lima belas menit kemudian papan memuat tujuh belas butir, dari “teruji di HP lama” sampai “dokumentasi lengkap” dan “desain konsisten”.',
          'Awalnya suasana ramai. Lalu kecepatannya turun. Penguji melipat tangan dan berkata pelan, “Kalau begini tidak ada yang akan selesai.” Beberapa orang tertawa. Kepala montir melihat jam.',
          'Momen ini penting. Kalau rapat ditutup sekarang, kalian pulang membawa daftar yang disetujui semua orang dan tidak akan dipakai siapa pun.') },
      { id: 'terjadi', title: 'Kenapa daftarnya membengkak', body:
        p('Menambah butir tidak ada biayanya di dalam ruangan. Setiap usul terdengar bertanggung jawab, sedangkan menolak usul terdengar seperti tidak peduli pada mutu. Jadi daftar hanya bergerak ke satu arah.',
          'Di balik butir-butir itu juga ada kejadian. Orang yang mengusulkan “cadangan data diperiksa” mungkin pernah kehilangan catatan servis. Orang yang meminta “warna sesuai panduan” mungkin baru ditegur. Papan itu sebenarnya kumpulan kekhawatiran, dan kekhawatiran tidak semuanya perlu dijaga oleh setiap tiket.') +
        chat('Yang jarang diucapkan', 'Contoh percakapan ketika satu butir ditanyakan asalnya.',
          { who: 'Kamu', text: 'Butir “dokumentasi lengkap” ini, kejadian apa yang bikin kepikiran?', me: true },
          { who: 'Admin bengkel', text: 'Dulu ada tombol baru, saya tidak tahu gunanya.' },
          { who: 'Kamu', text: 'Kalau kamu diberi tahu satu kalimat sebelum rilis, cukup?', me: true },
          { who: 'Admin bengkel', text: 'Cukup banget.' }) },
      { id: 'tanda', title: 'Tanda bahwa saatnya berhenti menambah', body:
        ul('Butir baru mulai mengulang butir lama dengan kata lain.',
          'Ada butir yang hanya dipahami oleh pengusulnya.',
          'Orang mengusulkan sambil berkata “sekalian saja”.',
          'Tidak ada yang bisa menyebut siapa yang akan memeriksa butir itu.',
          'Mereka yang paling dekat dengan pekerjaan justru paling diam.') +
        p('Tanda terakhir perlu ditanggapi segera. Tanyakan langsung kepada montir atau adminnya: “Dari semua ini, mana yang benar-benar mengganggumu kalau tidak ada?” Jawabannya biasanya pendek dan sangat menentukan.') },
      { id: 'sepuluh', title: 'Sepuluh menit dengan penghapus', body:
        p('Kamu tidak perlu berdebat satu per satu. Pakai saringan bertahap, dari yang paling mudah.') +
        halve('Dari tujuh belas ke lima', 'Angkanya contoh. Yang perlu ditiru adalah urutan saringannya.',
          [17, 'Semua usulan di papan'],
          [12, 'Gabungkan yang bermakna sama'],
          [8, 'Keluarkan yang hanya berlaku untuk satu fitur'],
          [6, 'Keluarkan yang sudah dijaga mesin otomatis'],
          [5, 'Keluarkan yang tidak pernah punya kejadian']) +
        p('Saringan kedua paling banyak menolong. “Harga suku cadang sudah diperiksa” memang penting, tetapi tempatnya di tiket tentang harga. Saringan ketiga juga ringan: kalau pemeriksaan format kode sudah berjalan sendiri setiap kali kode dikirim, orang tidak perlu mencentangnya.') },
      { id: 'macet', title: 'Saat satu butir membuat semua orang terdiam', body:
        p('Biasanya ada satu butir yang sulit dihapus dan sulit dipertahankan. Di bengkel itu mungkin “sudah dicoba oleh montir sebelum rilis”. Semua tahu itu baik. Semua juga tahu montir sedang sibuk dengan tangan penuh oli.',
          'Jangan memutuskan karena lelah. Ubah butirnya menjadi versi yang sanggup dijalankan: ' + b('satu montir mencoba selama lima menit, saat jam istirahat, hanya untuk fitur yang ia pakai') + '. Kalau versi ringan pun tidak sanggup, katakan terus terang dan catat risikonya.') +
        quote('“Kita keluarkan dulu butir ini. Kalau ada tiket yang kembali karena hal ini, butirnya langsung masuk lagi tanpa rapat.”') +
        p('Kalimat itu sering memecah kebuntuan. Orang lebih mudah melepas sesuatu ketika tahu jalan pulangnya tersedia.') },
      { id: 'tutup', title: 'Sebelum semua orang berdiri', body:
        p('Baca lima butir yang tersisa keras-keras, lalu coba langsung pada satu tiket nyata. Kalau ada butir yang tidak bisa dijawab dalam beberapa detik, kalimatnya masih kabur.',
          'Foto butir yang dicoret dan simpan. Kekhawatiran orang tidak dibuang, hanya tidak ditagihkan pada setiap tiket. Admin bengkel yang usulnya dicoret akan lebih tenang mengetahui catatannya masih ada.',
          'Ada kalanya daftar panjang memang tepat, misalnya untuk pekerjaan yang mengubah data pembayaran atau menghentikan layanan semalaman. Buat daftar itu khusus untuk pekerjaan tersebut. Papan ini untuk hari-hari biasa.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w04-27-lambat-di-depan',
    title: 'Lambat di Depan, Tenang di Belakang',
    excerpt: 'Syarat selesai membuat tiket tampak lebih lama. Sebagian waktu itu sudah lama ada, hanya tersembunyi setelah rilis. Pelajari cara menjelaskan dan mengukurnya.',
    tags: ['Estimasi', 'Definisi selesai'],
    lead: 'Atasanmu membuka papan tugas dan bertanya, “Kok sekarang lebih lama?” Pertanyaannya adil. Jawaban yang adil butuh melihat apa yang terjadi setelah kata selesai.',
    sections: [
      { id: 'prinsip', title: 'Waktu yang berpindah tempat', body:
        p('Bayangkan sebuah percetakan undangan. Dulu, pesanan langsung dicetak begitu desain jadi. Sekarang pemesan harus memeriksa contoh cetak lebih dulu, dan itu menambah satu hari. Dari meja depan, percetakan ini melambat.',
          'Dari gudang ceritanya lain. Tidak ada lagi tumpukan undangan dengan nama mempelai yang salah eja. Mencetak ulang, membuang kertas, dan meminta maaf menghilang dari jadwal.',
          'Prinsipnya begini: memperbaiki sesuatu cenderung lebih mahal ketika sudah menyebar. Salah eja di layar dibetulkan dengan beberapa ketikan. Salah eja di lima ratus lembar kertas menyeret mesin, kurir, dan perasaan orang.') },
      { id: 'hitung', title: 'Menghitung sampai benar-benar berhenti', body:
        p('Papan tugas mengukur waktu sampai tiket masuk kolom Selesai. Pelanggan merasakan waktu sampai barangnya beres. Selama kedua angka itu tidak dibedakan, tim yang cepat menutup tiket akan selalu terlihat unggul.') +
        range('Dua cara mengerjakan pesanan yang sama', 'Hari contoh. Baris “tertutup” adalah angka yang biasanya tampil di laporan.', 'hari', 8,
          { name: 'Lama: tertutup', from: 0, to: 2, note: 'tampak cepat' },
          { name: 'Lama: berhenti kembali', from: 0, to: 6, note: 'tiga kali perbaikan' },
          { name: 'Baru: tertutup', from: 0, to: 4, note: 'tampak lambat' },
          { name: 'Baru: berhenti kembali', from: 0, to: 4, note: 'tidak kembali' }) +
        p('Baris kedua jarang ada di laporan. Ia tersebar di beberapa tiket kecil dengan judul seperti “perbaikan minor”, dan kadang dikerjakan orang lain. Menyatukannya kembali adalah langkah pertama untuk menjelaskan apa yang terjadi.') },
      { id: 'biaya', title: 'Biaya yang tidak muncul di papan', body:
        p('Selain jam kerja, tiket yang kembali membawa biaya yang sulit dihitung. Kamu sudah pindah ke tugas lain, lalu harus memuat ulang ingatan tentang kode yang kemarin terasa jelas. Tugas yang baru dimulai ikut tertunda.',
          'Orang yang menunggu juga membayar. Bagian penjualan sudah memberi tahu pelanggan, lalu harus menarik ucapannya. Setelah beberapa kali, mereka belajar menambahkan jeda sendiri: “Kata tim teknis Rabu, bilang saja Senin depan.” Pada titik itu kata selesai darimu sudah tidak bernilai penuh.') },
      { id: 'retak', title: 'Kapan prinsip ini tidak berlaku', body:
        p('“Lambat di depan” mudah dipakai untuk membenarkan pemeriksaan tanpa ujung. Ada tiga keadaan ketika bergerak cepat memang lebih baik.') +
        ul(b('Kesalahannya murah dan mudah dibatalkan.') + ' Teks pengumuman di halaman dalam bisa diperbaiki dalam hitungan menit.',
          b('Kamu belum tahu apa yang dibutuhkan.') + ' Versi kasar yang ditunjukkan kepada tiga orang mengajarkan lebih banyak daripada pemeriksaan yang teliti atas dugaan sendiri.',
          b('Menunggu lebih berbahaya.') + ' Ketika pembayaran sedang gagal, perbaikan sementara yang aman harus keluar lebih dulu.') +
        p('Jadi pertanyaan yang tepat adalah seberapa mahal kesalahan ini kalau baru ketahuan nanti. Percetakan perlu contoh cetak untuk undangan. Untuk selembar tanda “buka jam 9” di pintu toko, langsung cetak saja.') },
      { id: 'atasan', title: 'Menjelaskannya sebelum ditanya', body:
        p('Penjelasan ini jauh lebih mudah diterima sebelum angkanya terlihat turun. Bawa satu tiket lama sebagai contoh. Satu riwayat nyata lebih meyakinkan daripada teori tentang mutu.') +
        anatomy('Kalimat untuk pembuka', 'Tiga potongan, dan yang ketiga memberi atasan cara untuk menilai.',
          ['Beberapa tiket akan tampak dua hari lebih lama.', 'Kamu menyebut akibatnya lebih dulu, tanpa dibungkus.'],
          ['Tiket ini dulu “selesai” hari Senin, lalu dikerjakan lagi tiga kali.', 'Bukti dari pekerjaan sendiri, bisa diperiksa di riwayatnya.'],
          ['Sebulan lagi kita lihat berapa yang masih kembali.', 'Ada waktu untuk menilai, dan ada kemungkinan kamu keliru.']) +
        p('Potongan terakhir membuatmu bisa dipercaya. Kamu tidak meminta izin melambat selamanya. Kamu mengajukan percobaan dengan hasil yang bisa dilihat bersama.') },
      { id: 'ukur', title: 'Mengukur tanpa membuat laporan baru', body:
        p('Cukup hitung dua hal selama beberapa minggu: berapa tiket yang keluar lagi dari kolom Selesai, dan berapa hari dari mulai sampai terakhir kali disentuh. Hitung dengan tangan kalau perlu.',
          'Bila jumlah yang kembali turun dan total harinya tidak bertambah, pemeriksaanmu ada di tempat yang tepat. Bila tiket makin lama sementara yang kembali tetap sama banyak, daftarnya memeriksa hal yang keliru. Ganti butirnya, jangan menambah.',
          'Berhati-hatilah menjadikan angka itu target pribadi. Begitu seseorang dinilai dari jumlah tiket yang kembali, orang akan membuka tiket baru dan memberinya judul lain. Angkanya bagus, undangannya tetap salah cetak.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w04-28-daftar-panjang-lebih-aman',
    title: 'Mitos: Makin Panjang Daftarnya, Makin Aman Rilisnya',
    excerpt: 'Daftar panjang menenangkan pembuatnya, lalu dicentang tanpa dibaca. Lihat kenapa butir yang sedikit dan jelas lebih menjaga, dan kapan daftar panjang perlu.',
    tags: ['Definisi selesai', 'Kebiasaan kerja'],
    lead: 'Tiga puluh kotak, semuanya tercentang, waktu pengisian kurang dari satu menit. Lembar itu lengkap sekali, dan tidak memberi tahu apa pun.',
    sections: [
      { id: 'terasa', title: 'Kenapa daftar panjang menenangkan', body:
        p('Setiap butir terasa seperti satu lubang yang ditutup. Kalau lima butir menutup lima lubang, tentu dua puluh butir menutup dua puluh. Logikanya rapi, dan rapat yang menghasilkan dua halaman terasa lebih serius daripada rapat yang menghasilkan lima baris.',
          'Daftar panjang juga melindungi pembuatnya. Jika ada masalah, selalu ada butir yang bisa ditunjuk: “Kan sudah tertulis di nomor delapan belas.” Tanggung jawab berpindah ke orang yang mencentang.',
          'Perhitungan itu melewatkan satu hal: sebuah butir hanya menjaga sesuatu ketika ada orang yang benar-benar berhenti dan memeriksanya.') },
      { id: 'hotel', title: 'Perhatian yang terbagi', body:
        p('Ambil contoh petugas kamar hotel. Ia punya waktu terbatas untuk satu kamar. Kalau lembar pemeriksaannya berisi empat puluh baris, termasuk “ruangan terasa nyaman”, ia akan menyelesaikan kamarnya dulu lalu mencentang semuanya sekaligus di lorong.',
          'Kalau lembarnya berisi lima baris seperti “tidak ada barang tamu lama di laci”, ia akan membuka laci. Pemeriksaannya menjadi gerakan tangan, karena kalimatnya memang menunjuk ke suatu tempat.',
          'Programmer tidak berbeda. Di Jumat sore, dengan tiga puluh kotak menunggu, kamu akan mencari kotak yang sudah pasti benar, mencentangnya, lalu terbawa irama sampai bawah.') +
        dots('Peluang sebuah butir benar-benar diperiksa', 'Gambaran untuk membandingkan, tanpa pengukuran.',
          ['“Sudah dicoba tanpa internet?”', 5, 'Jelas caranya, jelas jawabannya.'],
          ['“Diuji di beberapa perangkat”', 3, 'Beberapa itu berapa?'],
          ['“Kualitasnya baik”', 1, 'Selalu dijawab ya.'],
          ['Butir ke-27 dari 30', 1, 'Tangan sudah bergerak sendiri.']) },
      { id: 'biaya', title: 'Kerugian yang tersembunyi', body:
        p('Daftar yang dicentang tanpa dibaca lebih merugikan daripada tidak punya daftar. Tanpa daftar, semua orang tahu bahwa belum ada yang diperiksa. Dengan daftar penuh centang, orang percaya sesuatu yang tidak terjadi.') +
        table(['Yang tampak', 'Yang terjadi'],
          ['Semua kotak terisi', 'Sebagian besar ditebak'],
          ['Prosesnya ketat', 'Butir penting tenggelam di antara yang sepele'],
          ['Ada bukti untuk audit', 'Buktinya menyesatkan bila dibutuhkan'],
          ['Anggota baru punya panduan', 'Anggota baru belajar bahwa mencentang adalah formalitas']) +
        p('Baris terakhir bertahan paling lama. Setelah orang terbiasa mengisi tanpa memeriksa, daftar pendek yang bagus pun akan diperlakukan dengan cara yang sama pada awalnya.') },
      { id: 'ganti', title: 'Ukuran yang lebih baik daripada panjang', body:
        p('Gantilah pertanyaan “sudah lengkap belum?” dengan ' + b('“apakah butir ini pernah menghentikan sesuatu?”') + ' Sebuah butir layak tinggal bila ia pernah membuat seseorang menemukan masalah, atau bila akibat dari melewatkannya sangat berat.',
          'Untuk menyaring, ajukan tiga pertanyaan pada setiap butir:') +
        ol('Bisakah dua orang memeriksanya dan sampai pada jawaban yang sama?',
          'Apakah ia berlaku untuk sebagian besar tiket?',
          'Apakah mesin bisa memeriksanya? Kalau bisa, serahkan kepada mesin.') +
        p('Kalau masih ragu, coret dulu. Butir yang benar-benar penting akan memperkenalkan dirinya kembali lewat tiket yang pulang. Mencoret terasa berisiko, padahal butir yang tidak dibaca sejak awal memang tidak pernah menjaga apa pun.',
          'Pengecualian untuk saran itu adalah hal yang akibatnya tidak bisa dibatalkan, seperti uang yang salah kirim atau data pribadi yang terbuka. Jangan menunggu kejadian untuk menjaganya.') },
      { id: 'benar', title: 'Kapan daftar panjang memang lebih aman', body:
        p('Ada pekerjaan yang pantas punya banyak langkah tertulis: memindahkan basis data, menutup buku akhir tahun, menyiapkan server baru. Ciri bersamanya adalah jarang dilakukan, urutannya penting, dan satu langkah yang terlewat sulit diperbaiki.',
          'Daftar semacam itu dibaca sambil bekerja, satu langkah demi satu langkah. Fungsinya mirip resep. Definisi selesai dibaca di sela pekerjaan harian dan fungsinya lebih dekat dengan pengingat. Menyamakan keduanya membuat resepnya terpotong atau pengingatnya membengkak.',
          'Aturan hukum atau kontrak juga kadang meminta daftar panjang. Penuhi kewajibannya, lalu tetap sediakan versi lima baris untuk hal yang paling sering luput di timmu.') },
      { id: 'coba', title: 'Uji daftar yang sekarang kamu punya', body:
        p('Buka daftar yang sedang dipakai timmu, lalu tandai setiap butir dengan jujur. Kamu boleh melakukannya sendirian lebih dulu.') +
        checks('Untuk setiap butir, tanyakan',
          'Aku ingat satu kejadian ketika butir ini menemukan masalah.',
          'Jawabannya ya atau tidak, tanpa kata “cukup” atau “baik”.',
          'Aku tahu persis gerakan apa yang harus dilakukan untuk memeriksanya.',
          'Belum ada alat otomatis yang memeriksa hal yang sama.') +
        p('Butir dengan dua kotak kosong atau lebih adalah calon untuk dicoret atau ditulis ulang. Usulkan tiga saja kepada tim, supaya obrolannya pendek. Daftar yang menyusut biasanya disambut baik oleh orang yang setiap hari harus mengisinya.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w04-29-rapat-tiga-puluh-menit',
    title: 'Rapat Tiga Puluh Menit untuk Satu Kata',
    excerpt: 'Susunan rapat dari menit pertama sampai akhir untuk menghasilkan paling banyak lima syarat selesai, lengkap dengan contoh dari aplikasi rapor sekolah.',
    tags: ['Rapat', 'Definisi selesai'],
    lead: 'Rapat ini punya satu hasil: lima pertanyaan ya atau tidak yang disetujui semua yang hadir. Siapkan kertas tempel, penghapus, dan jam yang terlihat semua orang.',
    sections: [
      { id: 'undang', title: 'Siapa yang duduk dan apa yang dibawa', body:
        p('Contoh yang kita pakai adalah aplikasi rapor untuk sekolah menengah. Undang paling banyak enam orang: dua pembuat, satu penguji, satu pemilik keputusan, dan ' + b('satu orang yang melayani pengguna') + '. Di sekolah itu orangnya adalah staf tata usaha yang setiap akhir semester menerima telepon wali murid.',
          'Minta setiap orang datang dengan satu tiket yang pernah menyulitkannya. Tidak perlu presentasi. Tiket itu menjaga obrolan tetap berada di kejadian nyata ketika kata “kualitas” mulai beterbangan.',
          'Kalau staf tata usaha tidak bisa hadir, datangi mejanya sehari sebelumnya dan catat dua hal yang paling merepotkannya. Bacakan catatan itu di awal rapat.') },
      { id: 'susunan', title: 'Susunan tiga puluh menit', body:
        story('Dari diam ke lima baris', 'Pembagian waktu bisa digeser sedikit, asal menit untuk mencoret tidak dikorbankan.',
          { at: 'Menit 0–5', title: 'Tulis sendiri-sendiri', text: '“Fitur selesai kalau...” Satu syarat per kertas, tanpa bicara.' },
          { at: 'Menit 5–15', title: 'Tempel dan gabungkan', text: 'Baca semuanya. Tumpuk yang mirip dan beri satu nama.' },
          { at: 'Menit 15–25', title: 'Coret sampai lima', text: 'Pertahankan yang punya kejadian dan berlaku umum.', tag: 'bagian tersulit', mood: 'down' },
          { at: 'Menit 25–30', title: 'Jadikan pertanyaan', text: 'Ubah setiap syarat menjadi ya atau tidak.', mood: 'up' }) +
        p('Lima menit pertama harus hening. Kalau langsung berdiskusi, orang paling senior akan menentukan arah dan staf tata usaha akan mengangguk. Menulis lebih dulu memberi setiap orang kesempatan yang sama.') },
      { id: 'contoh', title: 'Contoh penuh: dari kertas ke pertanyaan', body:
        p('Misalkan ada tiga belas kertas yang ditempel. Setelah digabung, tersisa delapan kelompok. Beginilah nasib sebagian di antaranya:') +
        table(['Kertas asli', 'Keputusan', 'Hasilnya'],
          ['“Bisa dibuka di HP wali murid”', 'Tinggal', 'Dicoba di HP selain milik pembuatnya?'],
          ['“Nilai tidak boleh salah”', 'Pindah', 'Masuk tiket perhitungan nilai'],
          ['“TU tidak ditelepon terus”', 'Tinggal, diperjelas', 'TU bisa melihat rapor mana yang sudah dibuka?'],
          ['“Kode rapi”', 'Coret', 'Sudah dijaga pemeriksaan otomatis'],
          ['“Kalau gagal jangan diam”', 'Tinggal', 'Pesan gagalnya menyebut langkah berikutnya?']) +
        p('Baris ketiga paling menarik. Kalimat aslinya berupa keluhan, dan tidak ada tombol di dalamnya. Tugas kalian adalah bertanya: keadaan seperti apa yang membuat telepon itu tidak perlu? Jawabannya menjadi syarat yang bisa diperiksa.') },
      { id: 'macet', title: 'Kalimat untuk mengurai kemacetan', body:
        p('Menit kelima belas sampai dua puluh lima akan terasa sempit. Siapkan beberapa kalimat supaya rapat tetap bergerak:') +
        ul('Ketika dua orang mempertahankan butir berbeda: “Tiket mana yang akan tertangkap oleh butir ini?”',
          'Ketika semuanya dianggap penting: “Kalau hanya boleh menyimpan tiga, mana yang tinggal?”',
          'Ketika muncul kata kabur: “Bagaimana caraku memeriksanya sore ini?”',
          'Ketika pembahasan masuk ke satu fitur: “Kita catat di tiketnya. Yang ini untuk semua tiket.”') +
        p('Kalau waktu habis dan masih ada tujuh butir, jangan memperpanjang rapat. Pakai pemungutan suara cepat: setiap orang memberi tiga tanda. Lima teratas dicoba dulu, dua sisanya disimpan.') },
      { id: 'sesudah', title: 'Dua minggu pertama setelah rapat', body:
        p('Hasil rapat ini adalah rancangan. Uji sebelum meresmikannya.') +
        cycle('Merawat daftar', 'Putaran pertama cukup dua minggu. Sesudahnya boleh lebih jarang.', '5 butir',
          ['Coba', 'pada satu tiket nyata hari itu juga.'],
          ['Pasang', 'di templat tiket, supaya tidak perlu dicari.'],
          ['Catat', 'butir yang menemukan masalah dan yang selalu dilewati.'],
          ['Perbaiki', 'dalam sepuluh menit, tanpa mengulang rapat penuh.']) +
        p('Satu orang memegang catatannya. Perannya mengingatkan bahwa daftar ini akan dilihat lagi, sehingga orang berani mencoba walaupun belum sepenuhnya setuju.') },
      { id: 'lembar', title: 'Lembar untuk pemimpin rapat', body:
        checks('Sebelum menutup pintu',
          'Ada satu orang yang melayani pengguna, atau catatannya dibacakan.',
          'Setiap orang menulis sebelum ada yang berbicara.',
          'Butir yang tersisa paling banyak lima.',
          'Setiap butir bisa dijawab ya, tidak, atau tidak berlaku.',
          'Satu tiket nyata sudah dicoba dengan daftar itu.',
          'Tanggal untuk melihatnya lagi sudah ditulis.') +
        p('Rapat ini kurang cocok untuk tim yang sedang menghadapi gangguan besar atau baru saja bertengkar. Bereskan itu dulu. Untuk kamu yang bekerja sendirian, jalankan langkah yang sama selama lima belas menit, lalu kirim hasilnya kepada satu orang yang memakai buatanmu dan tanyakan apa yang belum ada.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w04-30-kesepakatan-yang-masih-hidup',
    title: 'Kesepakatan Mana di Timmu yang Masih Hidup?',
    excerpt: 'Sebagian aturan tim dipakai setiap hari, sebagian hanya tersimpan. Telusuri penyebabnya lewat empat pertanyaan, lalu hidupkan atau lepas satu di antaranya.',
    tags: ['Refleksi', 'Kerja tim'],
    lead: 'Coba sebut tiga kesepakatan timmu tanpa membuka dokumen. Yang langsung teringat kemungkinan besar masih dipakai. Yang harus dicari, barangkali sudah lama pergi.',
    sections: [
      { id: 'daftar', title: 'Mulai dari yang benar-benar terjadi', body:
        p('Tulis dua kolom. Di kiri, kesepakatan yang tertulis: cara memberi nama cabang kode, waktu membalas laporan, syarat sebelum rilis. Di kanan, apa yang dilakukan orang kemarin. Jangan menulis apa yang seharusnya.') +
        table(['Tertulis', 'Kemarin'],
          ['Setiap kode ditinjau dua orang', 'Ditinjau satu orang, disetujui dalam semenit'],
          ['Tidak rilis hari Jumat', 'Rilis hari Jumat, pelan-pelan'],
          ['Siapa merusak, ia mengabari', 'Selalu dikabari di grup']) +
        p('Baris yang kolomnya sama adalah kesepakatan yang hidup. Baris yang berbeda belum tentu buruk. Kadang tim menemukan cara yang lebih baik dan lupa memperbarui tulisannya.') },
      { id: 'hidup', title: 'Pertanyaan 1: apa yang membuatnya bertahan?', body:
        p('Ambil satu kesepakatan yang masih hidup dan cari penopangnya. Bayangkan dapur warung makan: aturan “panci panas diberi kain di gagangnya” tidak pernah ditulis, dan semua orang mematuhinya. Akibatnya langsung terasa di tangan.') +
        ul(b('Kalau jawabanmu “karena pendek”') + ', pertahankan panjangnya ketika ada yang ingin menambah pengecualian.',
          b('Kalau jawabanmu “karena terlihat”') + ', perhatikan letaknya: di templat, di layar, di pintu. Letak itu bagian dari aturannya.',
          b('Kalau jawabanmu “karena ada satu orang yang rajin mengingatkan”') + ', kesepakatan itu bergantung pada kehadirannya. Bayangkan ia cuti sebulan.',
          b('Kalau jawabanmu “karena melanggarnya langsung sakit”') + ', kamu punya penopang paling kuat, dan paling sulit ditiru dengan dokumen.') },
      { id: 'mati', title: 'Pertanyaan 2: kapan yang lain berhenti dipakai?', body:
        p('Pilih satu kesepakatan yang sudah tidak dijalankan. Cobalah mengingat pelanggaran pertamanya. Hampir selalu ada alasan yang masuk akal: tenggat mendesak, orangnya sedang sakit, perubahannya cuma kecil.',
          'Pelanggaran pertama tidak mematikan aturan. Yang mematikannya adalah hening setelah itu. Tidak ada yang bertanya, tidak ada yang mencatat, dan semua orang belajar bahwa aturan itu boleh dilewati.') +
        fig('Cara sebuah kesepakatan menghilang', 'Kotak yang disorot adalah tempat paling mudah untuk menolongnya.',
          row(node('Disepakati', 'semua semangat'), arr(), node('Dilewati sekali', 'alasannya wajar'), arr(), node('Tidak dibahas', 'semua melihat, semua diam', true), arr(), node('Dilupakan', 'tinggal dokumennya'))) +
        p('Tanyakan juga siapa yang paling dirugikan oleh aturan itu. Kesepakatan yang dibuat tanpa mengajak pelaksananya biasanya kalah oleh keseharian mereka.') },
      { id: 'kabar', title: 'Pertanyaan 3: apa yang terjadi kalau dihapus?', body:
        p('Bayangkan kesepakatan yang mati itu kamu hapus sore ini dan kamu umumkan. Reaksi yang kamu bayangkan adalah petunjuk.',
          '“Tidak akan ada yang sadar” berarti ia aman dilepas. “Akan ada yang protes” berarti seseorang masih membutuhkannya, dan orang itu layak diajak bicara. “Semua lega” berarti aturan itu selama ini hanya menambah rasa bersalah.',
          'Aturan yang tertulis tetapi diabaikan punya dampak ke aturan lain. Anggota baru membaca dokumennya, melihat kenyataannya, lalu menyimpulkan bahwa isi dokumen itu boleh dipilih sesuka hati.') },
      { id: 'kamu', title: 'Pertanyaan 4: bagianmu di mana?', body:
        p('Pertanyaan ini sedikit tidak nyaman. Kapan terakhir kali kamu sendiri melewati sebuah kesepakatan, dan apa yang kamu katakan sesudahnya?') +
        ul('Kamu melewatinya dan mengabari alasannya: kebiasaan yang sehat. Kesepakatan boleh punya pengecualian yang terlihat.',
          'Kamu melewatinya diam-diam: mungkin aturannya terlalu berat. Itu bahan obrolan yang bagus, asal kamu yang membukanya.',
          'Kamu melihat orang lain melewatinya dan tidak berkata apa-apa: wajar kalau segan. Coba bertanya, “Aturan ini masih kita pakai?” Kalimat itu membahas aturannya, tanpa menunjuk orang.',
          'Kamu tidak ingat: kemungkinan aturannya memang sudah tidak ada di kepalamu.') },
      { id: 'langkah', title: 'Pilih satu: hidupkan atau lepas', body:
        p('Jangan membuat rapat untuk membahas semua aturan. Ambil satu baris dari daftarmu, lalu putuskan arahnya. Kalau ingin menghidupkannya, pendekkan sampai muat dalam satu kalimat dan pindahkan ke tempat orang bekerja. Kalau ingin melepasnya, hapus dan umumkan, supaya tidak ada yang merasa bersalah lagi.',
          'Kirim pesan sependek ini kepada tim:') +
        quote('“Aturan dua peninjau sudah lama tidak kita jalankan. Usulku: satu peninjau untuk semua, dua untuk yang menyentuh pembayaran. Ada yang keberatan?”') +
        p('Kalau tidak ada tanggapan, tanyakan langsung kepada satu orang yang paling sering terkena dampaknya. Kesepakatan yang hidup butuh paling sedikit dua orang yang ingat, dan kamu sudah menjadi yang pertama.') },
    ],
  },
];
