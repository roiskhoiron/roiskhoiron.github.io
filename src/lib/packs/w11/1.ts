import { p, ul, ol, b, pre, c, quote, table, checks, story, chat, iceberg, anatomy, quad, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w11-01-kolom-catatan-yang-menjadi-kalender',
    title: 'Kolom Catatan yang Diam-Diam Menjadi Kalender',
    excerpt: 'Kalender buatanmu kosong, sementara kolom Catatan di sebelahnya penuh jadwal. Begini cara membaca fitur yang dipakai di luar rencana pembuatnya.',
    tags: ['Riset pengguna', 'Desain produk'],
    lead: 'Fitur yang kamu bangun sebulan bisa sepi, sedangkan kotak yang kamu buat dalam lima menit menjadi pusat pekerjaan orang. Keduanya ada di aplikasi yang sama, dipakai oleh orang yang sama.',
    sections: [
      { id: 'dua-layar', title: 'Dua layar yang bercerita berbeda', body:
        p('Bayangkan aplikasi jadwal untuk guru les. Kalendernya rapi: tiap murid punya warna, ada pengingat, ada tampilan mingguan. Di halaman murid ada satu kotak kecil bernama Catatan, disiapkan untuk hal seperti “alergi kacang”.',
          'Suatu hari seorang guru mengirim tangkapan layar karena tulisannya terpotong. Ia meminta kotak itu dipanjangkan. Kamu membacanya, dan isinya begini:') +
        quote('“Sen 4 Rafi. Rab 4 Rafi ganti Kam 5. Sab libur. Nadin blm bayar 2x. Jum 3 Nadin + adiknya.”') +
        p('Lalu kamu membuka kalendernya. Isinya satu jadwal bernama “coba”, dibuat pada hari pertama ia mendaftar. Guru ini tidak meninggalkan aplikasimu. Ia membukanya setiap hari dan bekerja di dalamnya, hanya saja di tempat yang tidak pernah kamu rancang untuk pekerjaan itu.') },
      { id: 'salah-tempat', title: 'Kata “salah tempat” perlu ditahan dulu', body:
        p('Reaksi pertama biasanya campuran geli dan kesal. Jadwal seharusnya ada di kalender. Kolom catatan seharusnya untuk catatan. Dari kursi pembuat, guru itu memakai bagian yang salah.',
          'Coba lihat dari kursinya. Pekerjaannya selesai, murid datang pada jam yang benar, dan tunggakan tidak terlupa. Satu-satunya hal yang mengganggu adalah kotaknya terlalu pendek. Kalau ukurannya keberhasilan kerja, ia memakai aplikasimu dengan sangat baik.',
          'Nama kolom adalah harapan pembuatnya. Isi kolom adalah kenyataan pemakainya. Saat keduanya berbeda, isi hampir selalu lebih layak dipercaya, karena orang mengisinya berulang kali demi kebutuhannya sendiri, tanpa berniat memberi masukan kepada siapa pun.') },
      { id: 'kenapa-bebas', title: 'Kenapa kotak kosong begitu menarik', body:
        p('Kolom teks bebas punya beberapa sifat yang jarang dimiliki formulir. Bandingkan apa yang diminta oleh keduanya ketika satu jadwal berpindah hari:') +
        table(['Kebutuhan', 'Kalender', 'Kolom Catatan'],
          ['Memindah jadwal', 'Cari, ubah hari, ubah jam, simpan', 'Ketik “ganti Kam 5”'],
          ['Mencatat hal campuran', 'Jadwal saja', 'Jadwal, tunggakan, dan adik yang ikut'],
          ['Data belum lengkap', 'Ditolak kalau jam kosong', 'Diterima apa adanya'],
          ['Mengingatkan', 'Bisa otomatis', 'Tidak bisa']) +
        p('Tiga baris pertama terjadi beberapa kali sehari. Baris terakhir adalah keunggulan yang nyata, tetapi baru terasa setelah tiga baris di atasnya dilewati. Orang memilih alat dari pekerjaan yang paling sering ia ulang, dan di sana kotak kosong menang.') +
        p('Perhatikan pula bahwa keunggulan kotak itu tidak pernah kamu rencanakan. Ia menang karena tidak menuntut apa-apa: tidak ada isian wajib, tidak ada urutan, tidak ada pesan galat. Setiap aturan yang kamu tambahkan ke kalender demi kerapian data ikut menambah alasan orang untuk menulis di sebelahnya.') },
      { id: 'tiga-kabar', title: 'Tiga kabar di dalam satu kotak', body:
        p('Isi kotak tadi bisa dibaca sebagai laporan kebutuhan yang belum pernah diucapkan. Potong per bagian dan perhatikan apa yang diungkapkannya.') +
        anatomy('Membaca satu baris catatan', 'Contoh isian. Setiap potongan menunjuk kebutuhan yang belum terlayani dengan baik oleh kalender.',
          ['Rab 4 Rafi ganti Kam 5.', 'Perubahan mendadak itu biasa. Jejak jadwal lamanya ikut disimpan, mungkin supaya mudah dicek saat orang tua bertanya.'],
          ['Nadin blm bayar 2x.', 'Uang dan jadwal dibicarakan pada saat yang sama, jadi keduanya ditulis berdampingan.'],
          ['Jum 3 Nadin + adiknya.', 'Satu jam bisa berisi dua murid, keadaan yang mungkin tidak pernah masuk rancanganmu.']) +
        p('Tidak satu pun dari ketiganya berbunyi “tolong tambahkan fitur”. Kamu harus menerjemahkannya, dan terjemahan itu masih dugaan sampai kamu menanyakannya langsung.') },
      { id: 'langkah', title: 'Yang bisa kamu lakukan dengan temuan ini', body:
        p('Permintaannya sendiri sederhana. Kalau batas panjangnya memang mengganggu dan tidak merusak apa-apa, longgarkan saja. Orang itu sedang kesulitan hari ini, dan ia tidak perlu menunggu penyelidikanmu selesai.',
          'Setelah itu, perlakukan kotaknya sebagai petunjuk:') +
        ol('Tahan keinginan memindahkan isinya ke kalender atau mengirim petunjuk cara pakai.',
          'Cari tahu apakah akun lain menunjukkan pola serupa, misalnya kalender hampir kosong dan catatan panjang.',
          'Tanyakan kepada pemiliknya apa yang membuat kotak itu terasa enak.',
          'Tulis kebutuhan yang kamu temukan dengan kata kerja: memindah, menagih, menggabungkan.') +
        p('Daftar kata kerja itu lebih berguna daripada daftar fitur. “Memindah jadwal sambil menelepon” memberi arah rancangan yang jelas. “Kalender yang lebih bagus” tidak memberi arah apa-apa.') },
      { id: 'batas', title: 'Jangan semua keanehan dianggap wahyu', body:
        p('Satu orang dengan kebiasaan unik belum tentu mewakili siapa pun. Mungkin ia memang senang menulis bebas, atau ia satu-satunya yang mengajar dua kakak beradik. Catat, lalu cari orang kedua dan ketiga sebelum mengubah arah produk.',
          'Ada juga data yang tidak boleh dibiarkan di kotak bebas, seperti nomor kartu, kata sandi, atau riwayat penyakit yang terbaca oleh terlalu banyak orang. Di sana tugasmu adalah menyediakan tempat yang aman, lalu membantu orang pindah.',
          'Di luar itu, kalender yang kosong dan catatan yang sesak adalah hadiah yang agak pedih. Seseorang sudah menunjukkan cara kerjanya dengan sangat rinci, setiap hari, tanpa kamu minta. Tinggal kamu mau membacanya atau hanya memanjangkan kotaknya.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w11-02-tangkapan-layar-kotak-yang-sesak',
    title: 'Saat Datang Tangkapan Layar Kotak yang Sesak',
    excerpt: 'Seseorang meminta satu kolom dipanjangkan, dan fotonya memperlihatkan isi yang tidak kamu duga. Ini yang bisa dilakukan pada sepuluh menit pertama.',
    tags: ['Riset pengguna', 'Komunikasi'],
    lead: '“Mas, kolom Keterangan bisa dipanjangin? Kepotong terus.” Di bawahnya ada gambar. Tanganmu sudah menuju kode, padahal kabar terpentingnya ada di dalam gambar itu.',
    sections: [
      { id: 'momen', title: 'Lihat gambarnya selama kamu membaca pesannya', body:
        p('Misalkan aplikasimu dipakai beberapa laundry kiloan. Kolom Keterangan ada di setiap nota, disediakan untuk noda atau kancing yang lepas. Tangkapan layar yang datang memperlihatkan ini:') +
        quote('“Kemeja 4 celana 2 sprei 1. Ambil Sab sore sm adiknya. DP 20. Jgn dicampur. Hub dl sblm antar, rmh kosong siang.”') +
        p('Pesan tadi berbicara soal panjang kolom. Gambarnya berbicara soal jumlah barang, waktu ambil, uang muka, cara cuci, dan jam pengantaran. Lima urusan berdesakan di ruang untuk satu urusan, dan pengirimnya sama sekali tidak menganggap itu aneh.') },
      { id: 'terjadi', title: 'Yang sebenarnya sedang terjadi', body:
        p('Penjaga konter itu sudah menemukan cara kerja yang jalan. Ia menulis semua yang perlu diketahui rekannya pada giliran sore. Kolom Keterangan menjadi papan pesan antar giliran, dan satu-satunya keluhan adalah papannya kurang lebar.',
          'Ia menyampaikan kesulitan dengan ukuran karena ukuran itulah yang terlihat olehnya. Ia tidak tahu bahwa di sisi lain ada kolom Uang Muka dan Waktu Ambil yang sepi, dan ia tidak punya alasan untuk memberitahumu.',
          'Jadi pesan ini sampai kepadamu dalam bentuk paling kecilnya. Kalau kamu hanya melihat bentuk itu, tiketnya selesai dalam sepuluh menit dan ceritanya ikut tertutup.') +
        p('Ada satu hal lagi yang mudah luput. Pesan ini datang dari orang yang peduli. Banyak pemakai lain yang tulisannya terpotong akan diam, menyingkat lebih pendek, atau pindah ke buku. Satu tangkapan layar bisa mewakili beberapa orang yang sudah menyerah tanpa kabar, dan itu alasan tambahan untuk membacanya dengan teliti.') },
      { id: 'tanda', title: 'Tanda bahwa kotaknya punya pekerjaan lain', body:
        p('Tidak semua kolom yang penuh menyimpan cerita. Orang yang menulis keluhan panjang tentang noda memang butuh ruang lebih. Yang perlu membuatmu berhenti adalah pola seperti berikut:') +
        ul(b('Ada singkatan yang konsisten.') + ' “Sm”, “hub dl”, dan “DP” berarti orang itu sudah sering menulis hal yang sama.',
          b('Ada angka dan hari.') + ' Jumlah, uang, dan waktu biasanya punya kolom sendiri di rancanganmu.',
          b('Isinya campuran.') + ' Beberapa urusan ditulis berurutan karena terjadi dalam satu percakapan.',
          b('Kolom resminya kosong.') + ' Data yang sama punya rumah, dan rumah itu tidak dihuni.') +
        p('Dua tanda sekaligus sudah cukup untuk bertanya sebelum menutup permintaan.') +
        p('Kalau sempat, bandingkan juga dengan nota dari hari lain. Isi yang bentuknya berulang menunjukkan sebuah kebiasaan, sedangkan isi yang kebetulan ramai sekali saja biasanya hanya cerita tentang satu pelanggan yang repot.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        p('Kamu belum perlu merancang apa pun. Targetnya dua: orang itu merasa ditanggapi, dan petunjuknya tidak hilang.') +
        story('Dari gambar ke satu pertanyaan', 'Pembagian waktunya contoh. Yang dijaga adalah urutannya.',
          { at: 'Menit 0–3', title: 'Baca isinya', text: 'Tandai tiap potongan: barang, waktu, uang, pesan khusus.' },
          { at: 'Menit 3–5', title: 'Cari rumah resminya', text: 'Potongan mana yang sebenarnya punya kolom sendiri?' },
          { at: 'Menit 5–7', title: 'Periksa batasnya', text: 'Apakah kolom bisa dilonggarkan tanpa merusak nota cetak?' },
          { at: 'Menit 7–9', title: 'Balas dan tanya satu hal', text: 'Tanggapi permintaannya, lalu tanyakan kebiasaannya.', mood: 'up' },
          { at: 'Menit 10', title: 'Simpan contohnya', text: 'Tutupi nama dan nomor pelanggan sebelum disimpan.', tag: 'data pribadi', mood: 'up' }) +
        p('Langkah ketiga sering terlewat. Kolom yang panjang di layar bisa meluber di kertas nota selebar 58 milimeter, dan masalah barunya akan muncul di konter saat antrean ramai.') },
      { id: 'balasan', title: 'Balasan yang tidak terasa menginterogasi', body:
        p('Pengirimnya sedang bekerja. Pertanyaan panjang akan ia lewati, dan pertanyaan yang bernada memeriksa akan membuatnya merasa ketahuan berbuat salah. Buat ringan, dan mulai dari hal yang ia minta.') +
        chat('Meminta cerita sambil membantu', 'Permintaannya dijawab lebih dulu. Pertanyaannya hanya satu dan mudah dijawab dengan pesan suara.',
          { who: 'Kamu', text: 'Bisa, kucek dulu supaya tidak kepotong di nota cetak. Besok siang kukabari.', me: true },
          { who: 'Kamu', text: 'Boleh tahu, tulisan ini nanti dibaca siapa dan untuk apa?', me: true },
          { who: 'Laundry', text: 'Yang jaga sore, Mas. Dia lihat situ doang, nggak buka yang lain.' }) +
        p('Satu jawaban itu mengubah pekerjaannya. Penjaga sore hanya melihat satu tempat. Artinya kolom Waktu Ambil sepi karena letaknya jauh dari mata pembacanya, dan memanjangkan kotak hanya menolong sampai kotaknya penuh lagi.') },
      { id: 'jangan', title: 'Tiga hal yang sebaiknya ditahan', body:
        ul('Jangan membalas dengan “seharusnya uang muka diisi di sebelah kiri”. Kalimat itu menutup cerita yang baru mau dibuka.',
          'Jangan memindahkan isi catatan ke kolom resmi tanpa sepengetahuannya. Rekannya akan mencari di tempat biasa dan tidak menemukannya.',
          'Jangan menyebarkan gambarnya ke grup tim apa adanya. Di dalamnya ada kebiasaan pelanggan, termasuk jam rumahnya kosong.') +
        p('Kalau ternyata isinya memang catatan biasa yang kebetulan panjang, tidak ada yang terbuang. Longgarkan batasnya, kabari orangnya, dan lanjutkan harimu. Sepuluh menit tadi hanya memastikan bahwa permintaan kecil itu benar-benar kecil.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w11-03-permintaan-ukuran-dan-cerita-kebutuhan',
    title: 'Yang Diminta Ukuran, yang Diceritakan Kebutuhan',
    excerpt: 'Permintaan memperbesar, memperpanjang, atau menambah batas sering menjadi jejak kebutuhan yang belum punya tempat. Kenali cara kerja dan batas prinsip ini.',
    tags: ['Kebutuhan pengguna', 'Pemecahan masalah'],
    lead: 'Orang yang meminta tas lebih besar kadang memang membawa lebih banyak barang. Kadang ia tidak punya lemari di kantor. Tas yang lebih besar hanya menjawab salah satunya.',
    sections: [
      { id: 'prinsip', title: 'Batas yang tertabrak adalah penanda', body:
        p('Setiap aplikasi penuh dengan batas yang dipilih pembuatnya: panjang teks, jumlah foto, banyaknya kategori, ukuran berkas. Angkanya lahir dari perkiraan tentang pemakaian yang wajar.',
          'Ketika seseorang menabrak batas itu, ada dua kemungkinan. Perkiraanmu terlalu kecil untuk pemakaian yang memang kamu bayangkan, atau orang itu sedang melakukan sesuatu yang tidak pernah kamu bayangkan. Permintaannya terdengar sama persis: tolong diperbesar.',
          'Prinsipnya: ' + b('permintaan tentang ukuran memberi tahu di mana batasnya tertabrak, dan isinya memberi tahu kenapa.') + ' Kamu butuh keduanya untuk memutuskan.') },
      { id: 'contoh', title: 'Satu pola di beberapa aplikasi', body:
        p('Setelah tahu bentuknya, kamu akan menemukannya di banyak tempat. Kolom kanan berisi dugaan yang patut diperiksa, belum kesimpulan.') +
        table(['Yang diminta', 'Yang mungkin diceritakan'],
          ['Aplikasi kos: nama kamar boleh lebih dari 20 huruf', 'Pemilik menulis nama penyewa dan tanggal jatuh tempo di nama kamar'],
          ['Aplikasi perpustakaan: tambah jumlah kategori', 'Petugas memakai kategori untuk menandai buku yang rusak'],
          ['Aplikasi klinik: unggah lebih dari lima foto', 'Hasil lab difoto satu per satu karena berkasnya tidak bisa masuk'],
          ['Aplikasi kasir: harga boleh nol rupiah', 'Barang bonus dicatat supaya stoknya tetap berkurang']) +
        p('Pada baris pertama, menaikkan batas dari 20 ke 60 huruf akan membuat pemiliknya senang selama beberapa minggu. Kebutuhan aslinya, yaitu tahu siapa yang jatuh tempo besok, tetap dikerjakan dengan mata dan ingatan.') },
      { id: 'kenapa', title: 'Kenapa ceritanya tidak ikut disampaikan', body:
        p('Orang melaporkan apa yang menghentikan tangannya. Yang menghentikan tangannya adalah pesan “maksimal 20 huruf”, jadi itulah yang ia sebut. Cara ia sampai di sana terasa terlalu biasa untuk diceritakan.',
          'Ada pula rasa sungkan. Sebagian orang tahu bahwa mereka sedang mengakali sesuatu, lalu memilih meminta hal yang terdengar wajar. Meminta kolom panjang lebih nyaman daripada mengaku bahwa tiga fitur lain tidak pernah dibuka.') +
        iceberg('Permintaan memanjangkan nama kamar', 'Contoh dari aplikasi pengelola kos. Yang di bawah hanya muncul kalau kamu melihat isinya.', '“Nama kamarnya bisa lebih panjang?”',
          'Nama penyewa ditempel di nama kamar', 'Tanggal jatuh tempo ikut di sana', 'Halaman penyewa butuh tiga layar', 'Pemilik mengecek sambil berjalan di lorong') },
      { id: 'domain-lain', title: 'Prinsip yang sama di dapur sekolah', body:
        p('Pengelola kantin meminta kulkas kedua. Permintaannya masuk akal, harganya jelas, dan tokonya buka hari ini. Lalu seseorang membuka kulkas pertama. Separuh rak dipakai menyimpan beras dan tepung, karena gudang keringnya lembap dan karung sering dimakan kutu.',
          'Kulkas kedua akan bekerja. Masalahnya beres selama beberapa bulan, tagihan listrik naik, dan gudang tetap lembap. Rak kedap air di gudang mungkin lebih murah dan mengosongkan kulkas lama sekaligus.',
          'Tidak ada yang bodoh dalam cerita itu. Pengelola kantin meminta ruang karena ruanglah yang habis. Orang yang membuka pintu kulkas menemukan jawaban lain hanya karena ia melihat isinya dulu.') },
      { id: 'uji', title: 'Dua pertanyaan untuk menguji', body:
        p('Sebelum memutuskan, jawab dua hal dari data yang sudah ada. Pertama, apakah isinya sesuai dengan nama tempatnya? Kedua, kalau batasnya dinaikkan dua kali lipat, apakah permintaan yang sama akan kembali?') +
        quad('Memilih tanggapan', 'Pertanyaan kedua dijawab dengan perkiraan. Kalau ragu, lihat contoh isi dari beberapa akun.', ['Tidak kembali', 'Akan kembali'], ['Isi lain', 'Isi sesuai'],
          [['Cari tahu dulu', 'Longgarkan, lalu tanyakan kebiasaannya'], ['Kebutuhan baru', 'Bicara dengan orangnya sebelum merancang'],
            ['Naikkan batas', 'Perkiraan awal terlalu kecil. Selesai.'], ['Tinjau bentuknya', 'Mungkin perlu lampiran atau daftar']], 1) +
        p('Kotak kanan atas adalah tempat kebanyakan fitur berguna bersembunyi. Isinya sudah berubah fungsi, dan batas apa pun yang kamu pilih akan tertabrak lagi karena data yang disimpan terus bertambah.') +
        p('Coba terapkan pada kos tadi. Isinya tidak sesuai nama kolomnya, dan tahun depan akan ada penyewa bernama lebih panjang dengan tambahan nomor kendaraan. Permintaannya pasti kembali. Bandingkan dengan nama jalan yang terpotong pada alamat: sekali dinaikkan ke ukuran yang wajar, urusannya selesai.') },
      { id: 'retak', title: 'Kapan prinsip ini menyesatkan', body:
        p('Ada permintaan ukuran yang memang hanya soal ukuran. Nama orang Indonesia bisa satu kata, bisa juga lima kata, dan kolom nama yang memotongnya adalah cacat yang harus dibetulkan sekarang. Menggelar wawancara untuk itu akan terlihat konyol.',
          'Prinsip ini juga bisa membuatmu terlalu cepat merasa pintar. Melihat pola di kolom orang lain lalu menyimpulkan kebutuhannya tanpa bertanya hanya mengganti satu tebakan dengan tebakan yang lebih menarik.',
          'Terakhir, menemukan cerita di balik permintaan tidak membebaskanmu dari permintaannya. Orang yang teksnya terpotong pagi ini tetap butuh teksnya utuh besok. Longgarkan batas yang bisa dilonggarkan, lalu ikuti ceritanya dengan tenang.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w11-04-dibuka-tiap-hari-belum-tentu-dipakai',
    title: 'Mitos: Aplikasinya Ramai, Berarti Fiturnya Dipakai',
    excerpt: 'Angka pengguna harian yang tinggi bisa menutupi fitur yang tidak pernah disentuh. Pelajari cara membaca pemakaian per fitur tanpa tertipu keramaian.',
    tags: ['Analitik produk', 'Pengukuran'],
    lead: 'Minimarket yang ramai belum tentu menjual banyak buah segar. Bisa jadi semua orang datang untuk mesin ATM di pojoknya.',
    sections: [
      { id: 'enak', title: 'Kenapa angkanya terasa meyakinkan', body:
        p('Grafik pengguna harian aplikasi koperasimu naik terus. Anggota membukanya pagi dan sore. Kamu baru saja merilis simulasi pinjaman, tabungan berjangka, dan laporan bulanan. Wajar kalau kamu menyimpulkan ketiganya disukai.',
          'Kesimpulan itu punya dasar yang masuk akal. Orang yang tidak mendapat manfaat biasanya berhenti datang. Jadi kalau mereka datang, pasti ada manfaat yang mereka ambil.',
          'Bagian itu benar. Yang belum dijawab adalah manfaat yang mana. Bisa saja hampir semua anggota membuka aplikasi untuk satu hal: memeriksa apakah potongan bulan ini sudah masuk. Setelah angkanya terlihat, aplikasi ditutup.') },
      { id: 'rata', title: 'Satu angka mencampur semua alasan', body:
        p('Pengguna harian menghitung kedatangan. Ia menjumlahkan orang yang bekerja setengah jam dengan orang yang salah sentuh lalu keluar. Begitu dijumlahkan, alasannya hilang.') +
        dots('Contoh pemakaian aplikasi koperasi', 'Gambaran karangan dalam titik. Semua fitur ini berada di bawah satu grafik kunjungan yang sama.',
          ['Lihat saldo', 5, 'Dibuka hampir setiap kunjungan.'],
          ['Riwayat potongan', 4, 'Ramai di awal bulan.'],
          ['Simulasi pinjaman', 1, 'Dicoba sekali, jarang diulang.'],
          ['Tabungan berjangka', 1, 'Dilihat, hampir tidak pernah selesai diisi.'],
          ['Laporan bulanan', 0, 'Belum ada yang mengunduh.']) +
        p('Kalau kamu hanya melihat grafik paling atas, kelima baris itu tampak sama sehatnya.') +
        p('Keramaian juga bisa datang dari kesulitan. Anggota yang membuka aplikasi lima kali sehari mungkin sedang gelisah karena setorannya belum tercatat. Di grafik, kegelisahannya terbaca sebagai kesetiaan. Hari dengan kunjungan tertinggi bisa saja adalah hari terburuk bagi pemakainya.') },
      { id: 'ongkos', title: 'Yang kamu bayar karena percaya', body:
        p('Fitur yang disangka laku akan terus diberi makan. Kamu menambah pilihan pada simulasi pinjaman, memperbaiki warnanya, menulis pengujiannya, dan menjaganya tetap jalan setiap kali ada perubahan. Semua itu untuk layar yang nyaris tidak dikunjungi.',
          'Sementara itu, layar saldo dibiarkan karena dianggap sudah beres. Padahal di sanalah orang menunggu tiga detik setiap pagi. Perbaikan kecil di tempat itu dirasakan semua anggota.',
          'Ada ongkos ketiga yang lebih halus. Selama keramaian dianggap sebagai pujian, kamu kehilangan alasan untuk bertanya. Tidak ada yang menyelidiki toko yang antreannya panjang.') },
      { id: 'pengganti', title: 'Hitung per fitur, lalu lihat hasilnya', body:
        p('Pegangan yang lebih berguna terdiri dari tiga pertanyaan untuk setiap fitur, dan jawabannya jauh lebih berbicara kalau dibaca bersama:') +
        ol(b('Siapa yang membukanya dalam sebulan terakhir?') + ' Bandingkan dengan orang yang memang membutuhkannya. Simulasi pinjaman wajar hanya dibuka calon peminjam.',
          b('Siapa yang menyelesaikannya?') + ' Membuka formulir lalu pergi berbeda dengan mengirimnya.',
          b('Siapa yang kembali memakainya?') + ' Orang mencoba hal baru karena penasaran. Ia mengulanginya karena berguna.') +
        table(['Dibuka', 'Selesai', 'Diulang', 'Dugaan awal'],
          ['Banyak', 'Banyak', 'Ya', 'Fitur ini bekerja. Jaga kecepatannya.'],
          ['Banyak', 'Sedikit', 'Tidak', 'Ada yang menghalangi di tengah jalan'],
          ['Sedikit', 'Banyak', 'Ya', 'Berguna, mungkin sulit ditemukan'],
          ['Sedikit', 'Sedikit', 'Tidak', 'Kebutuhannya mungkin dilayani di tempat lain']) +
        p('Baris terakhir paling menarik. Kebutuhan yang tidak tampak di fiturmu sering sedang dikerjakan di kolom lain, di grup obrolan, atau di selembar kertas.') },
      { id: 'hasil', title: 'Angka tetap butuh pasangan', body:
        p('Hitungan per fitur memberi tahu di mana keheningannya. Alasannya tidak ikut terhitung. Tabungan berjangka yang tidak selesai diisi bisa berarti formulirnya membingungkan, bunganya kurang menarik, atau anggota lebih percaya mengurusnya di loket.',
          'Tiga alasan itu membutuhkan tiga tindakan berbeda. Karena itu, pakai angka untuk memilih siapa yang perlu diajak bicara, lalu biarkan percakapannya menjelaskan angkanya.',
          'Perhatikan juga cara menghitungnya. Catat kejadian, seperti “formulir terkirim”, tanpa menyalin isi pribadi ke dalam catatan analitik. Kamu ingin tahu bahwa seseorang selesai mengisi. Kamu tidak perlu menyimpan berapa pinjamannya di sana.') +
        p('Mulailah dari pertanyaan yang jawabannya akan mengubah keputusanmu. Kalau simulasi pinjaman ternyata hanya diselesaikan segelintir orang, apa yang akan kamu lakukan? Tanpa rencana itu, hitungan per fitur hanya menjadi grafik tambahan yang dilihat sebentar lalu dilupakan.') },
      { id: 'benar', title: 'Kapan mitos ini ada benarnya', body:
        p('Kalau aplikasimu hanya punya satu pekerjaan, kunjungan dan pemakaian hampir sama. Orang yang membuka aplikasi senter ingin menyalakan senter. Di sana satu angka sudah cukup jujur.',
          'Jumlah kunjungan juga berguna sebagai alarm. Kalau ia turun tajam pada hari biasa, sesuatu mungkin rusak, dan kamu ingin tahu secepatnya.',
          'Sebaliknya, fitur yang jarang dibuka belum tentu gagal. Tombol blokir kartu di aplikasi bank semestinya jarang dipakai, dan sangat berharga pada satu hari yang buruk. Tolok ukurnya kembali ke kebutuhan: ketika orang membutuhkannya, apakah mereka menemukannya dan selesai?',
          'Untuk aplikasi dengan banyak ruangan, jangan puas menghitung orang di pintu depan. Berkelilinglah sebentar dan lihat lampu ruangan mana yang tidak pernah dinyalakan.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w11-05-memeriksa-kolom-paling-bebas',
    title: 'Memeriksa Kolom Paling Bebas di Aplikasimu',
    excerpt: 'Kolom catatan dan keterangan menyimpan kebutuhan yang belum punya fitur. Ini cara memeriksanya langkah demi langkah tanpa mengintip data pribadi orang.',
    tags: ['Riset pengguna', 'Privasi data'],
    lead: 'Kamu bisa menemukan calon fitur berikutnya tanpa rapat curah gagasan. Sebagian besar sudah ditulis orang, dengan singkatan mereka sendiri, di kolom bernama “lain-lain”.',
    sections: [
      { id: 'siapkan', title: 'Apa yang kamu cari', body:
        p('Kolom teks bebas adalah satu-satunya tempat di aplikasi yang tidak memaksa bentuk. Karena itu, kebutuhan yang belum kamu sediakan akan mengalir ke sana. Metode ini mencari kolom mana yang sudah menampung pekerjaan lain, lalu mengelompokkan isinya.',
          'Agar jelas, seluruh langkah dikerjakan pada satu contoh: aplikasi untuk klinik hewan, dengan data pemilik, hewan, kunjungan, dan tagihan. Semua angkanya karangan.') +
        p('Waktunya kira-kira setengah hari untuk mendaftar dan menghitung, lalu beberapa percakapan pendek pada hari berikutnya. Kalau kamu bukan orang yang memegang basis data, ajak rekan yang mengurusnya sejak awal, dan jelaskan bahwa yang kamu minta hanya hitungan.') },
      { id: 'daftar', title: 'Langkah 1: daftar semua kolom bebas', body:
        p('Buka struktur basis data atau telusuri setiap formulir. Cari kolom yang menerima teks apa saja. Di klinik hewan ini ada empat: ' + c('catatan') + ' pada hewan, ' + c('keterangan') + ' pada kunjungan, ' + c('alamat') + ' pada pemilik, dan ' + c('lain_lain') + ' pada tagihan.',
          'Jangan lupa kolom yang resminya terstruktur tetapi tetap menerima teks bebas, seperti nama. Orang sering menyisipkan penanda di sana, misalnya “Milo (galak)”.') },
      { id: 'hitung', title: 'Langkah 2: hitung tanpa membaca', body:
        p('Pada tahap ini kamu hanya butuh ukuran. Hitung berapa yang terisi, berapa klinik yang mengisi, dan sepanjang apa. Contohnya di PostgreSQL:') +
        pre("SELECT count(*) AS semua,\n       count(*) FILTER (WHERE trim(catatan) <> '') AS terisi,\n       count(DISTINCT klinik_id)\n         FILTER (WHERE trim(catatan) <> '') AS klinik,\n       round(avg(length(catatan))\n         FILTER (WHERE trim(catatan) <> '')) AS rata_huruf\nFROM hewan;") +
        p('Perintah itu tidak menampilkan satu pun isi catatan. Jalankan untuk setiap kolom, sebaiknya di salinan khusus laporan supaya basis data yang sedang dipakai tidak terbebani.') +
        table(['Kolom', 'Terisi', 'Klinik', 'Rata-rata'],
          ['Catatan hewan', '1.900 dari 2.400', '18 dari 20', '140 huruf'],
          ['Keterangan kunjungan', '700 dari 5.000', '15 dari 20', '35 huruf'],
          ['Lain-lain tagihan', '60 dari 5.000', '2 dari 20', '20 huruf']) +
        p('Catatan hewan langsung menonjol: hampir semua klinik memakainya, dan isinya panjang untuk kolom yang dibuat bagi “takut suara keras”. Lain-lain pada tagihan ramai di dua klinik saja, jadi cukup dicatat dulu.') },
      { id: 'izin', title: 'Langkah 3: minta izin melihat contoh', body:
        p('Punya akses ke basis data tidak sama dengan punya izin membaca. Catatan bisa berisi nomor telepon, masalah keluarga, atau tunggakan. Pilih tiga sampai lima klinik dan mintalah dengan terang.') +
        quote('“Halo [nama], kami ingin memperbaiki kolom Catatan hewan. Boleh kami melihat sekitar sepuluh contoh isinya bersama Ibu/Bapak? Nama dan nomor pelanggan bisa ditutup dulu. Kalau keberatan, tidak apa-apa, layanannya tetap sama.”') +
        p('Cara paling nyaman adalah meminta mereka membagikan layarnya sendiri, sehingga merekalah yang memilih apa yang terlihat. Kalau aplikasimu punya kebijakan privasi, pastikan kegiatan ini memang diperbolehkan di sana.') },
      { id: 'kelompok', title: 'Langkah 4: kelompokkan dan baca hasilnya', body:
        p('Pecah setiap catatan menjadi potongan, lalu beri label sederhana: tanggal, uang, kontak, sifat hewan, atau hal lain. Satu catatan boleh menghasilkan beberapa label. Dari sekitar lima puluh contoh, misalkan hasilnya seperti ini:') +
        table(['Kelompok', 'Contoh tulisan', 'Muncul di'],
          ['Jadwal kontrol', '“vaksin lg bln 6”', '5 dari 5 klinik'],
          ['Kontak kedua', '“kalau sore tlp suaminya”', '4 dari 5 klinik'],
          ['Sifat hewan', '“gigit kalau dipegang kaki”', '4 dari 5 klinik'],
          ['Uang', '“kurang 50”', '1 dari 5 klinik']) +
        p('Sifat hewan adalah isi yang memang kamu harapkan. Jadwal kontrol adalah pendatang, dan ia hadir di semua klinik. Itulah calon terkuat untuk diperiksa lebih jauh.',
          'Tahan diri sebelum membuat fitur Jadwal Kontrol. Bisa jadi fiturnya sudah ada dan terlalu jauh letaknya. Tanyakan dulu kapan mereka menulisnya, dan siapa yang membacanya kembali.') +
        p('Bentuk pertanyaannya bisa seperti ini: “Waktu menulis vaksin lagi bulan enam, siapa yang nanti membacanya?” Kalau jawabannya petugas yang menelepon pemilik hewan setiap awal bulan, kamu baru menemukan pekerjaan utuh dengan pelaku, waktu, dan hasil. Kalau jawabannya “tidak ada, cuma biar ingat”, kebutuhannya jauh lebih ringan daripada yang tampak di tabel, dan mungkin cukup dilayani dengan membiarkan catatannya tetap seperti sekarang.') },
      { id: 'daftar-periksa', title: 'Sebelum kamu menyimpulkan', body:
        checks('Pemeriksaan kolom bebas',
          'Semua kolom teks bebas sudah terdaftar, termasuk nama dan alamat.',
          'Hitungan awal dibuat tanpa menampilkan isinya.',
          'Contoh dilihat dengan izin, dan data pribadinya ditutup.',
          'Kelompok dihitung per akun, supaya satu akun yang rajin tidak mendominasi.',
          'Kelompok terbesar sudah dicek terhadap fitur yang telah ada.',
          'Salinan contoh dihapus setelah selesai.') +
        p('Hati-hati dengan aplikasi yang pemakainya sedikit. Dari tiga akun, pola apa pun terlihat kuat. Dalam keadaan itu, lewati hitungannya dan langsung ajak ketiganya bicara. Kamu akan mendapat cerita yang lebih utuh dengan tenaga yang lebih sedikit.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w11-06-buatanmu-dipakai-untuk-hal-lain',
    title: 'Buatanmu Pernah Dipakai untuk Hal Lain?',
    excerpt: 'Tinjau fitur yang berubah fungsi di tangan pemakainya, juga cara kamu sendiri mengakali aplikasi orang. Lima pertanyaan dan satu langkah lanjutan.',
    tags: ['Refleksi', 'Desain produk'],
    lead: 'Kaleng biskuit di banyak rumah berisi benang dan jarum. Pabriknya tidak pernah merancang kotak jahit, dan tidak ada penghuni rumah yang merasa salah pakai.',
    sections: [
      { id: 'mulai', title: 'Mulai dari caramu sendiri', body:
        p('Sebelum menilai pengguna, ingat dulu bagaimana kamu memakai buatan orang lain. Mungkin kamu mengirim pesan kepada dirimu sendiri supaya punya tempat menyimpan tautan. Mungkin alarm ponselmu bernama “bayar listrik”, atau keranjang belanjamu berisi barang yang hanya ingin kamu ingat.',
          b('Pertanyaan pertama: aplikasi apa yang kamu pakai dengan cara yang tidak direncanakan pembuatnya, dan kenapa kamu bertahan?')) +
        p('Kalau jawabanmu “karena cepat”, kamu baru saja menjelaskan sebagian besar perilaku aneh penggunamu. Kalau jawabanmu “karena sudah telanjur di situ”, kamu melihat kekuatan kebiasaan. Kalau kamu tidak menemukan contoh, minta orang terdekat memperhatikanmu sehari. Cara mengakali sesuatu biasanya sudah terasa normal bagi pelakunya.') },
      { id: 'temuan', title: 'Ingat satu fitur yang berubah fungsi', body:
        p(b('Pertanyaan kedua: fitur mana buatanmu yang isinya paling jauh dari namanya?') + ' Pakai daftar ini untuk memancing ingatan, dan jangan khawatir kalau contohnya terlihat remeh.') +
        table(['Tempat', 'Fungsi baru yang mungkin muncul'],
          ['Nama produk', 'Penanda stok: “Kopi susu (HABIS)”'],
          ['Akun pengguna', 'Akun bersama untuk satu keluarga atau satu loket'],
          ['Status pesanan', 'Status Batal dipakai untuk pesanan yang ditunda'],
          ['Foto profil', 'Foto kartu antrean atau nomor rekening'],
          ['Tanggal lahir', '1 Januari, karena kolomnya wajib dan datanya tidak ada']) +
        p('Baris terakhir pantas direnungkan. Data yang tampak rapi di laporan bisa berasal dari orang yang hanya ingin melewati kolom wajib. Kalau banyak penggunamu lahir pada tanggal yang sama, formulirmu yang sedang berbicara.') +
        p('Kalau tidak ada satu contoh pun yang terpikir, jangan langsung merasa aman. Bisa jadi fiturmu memang jelas, bisa juga kamu belum pernah melihat isinya. Tanyakan kepada orang yang menjawab keluhan pengguna. Ia biasanya punya dua atau tiga cerita yang selama ini hanya beredar sebagai lelucon di meja makan siang, dan salah satunya mungkin layak dibawa ke pembicaraan berikutnya.') },
      { id: 'reaksi', title: 'Perhatikan reaksi pertamamu', body:
        p(b('Pertanyaan ketiga: apa yang kamu rasakan ketika mengetahuinya?') + ' Jawab dengan kata pertama yang muncul, sebelum sempat dirapikan.') +
        ul(b('Kesal.') + ' Mungkin kamu merasa kerja kerasmu diabaikan. Periksa apakah kamu sedang membela rancangan atau membela pekerjaan pengguna.',
          b('Geli.') + ' Wajar, tetapi lelucon sering menjadi akhir dari pembicaraan. Apakah setelah tertawa ada yang menindaklanjuti?',
          b('Panik.') + ' Barangkali cara itu merusak data atau membuka celah. Rasa ini perlu didengar, dan bahayanya perlu diperiksa hari itu juga.',
          b('Penasaran.') + ' Kamu sudah dekat dengan pertanyaan yang tepat. Tinggal mencari orang untuk ditanya.') +
        p('Tidak ada reaksi yang salah. Yang membedakan hasilnya adalah apa yang kamu lakukan satu jam kemudian.') },
      { id: 'ditindak', title: 'Lalu apa yang terjadi sesudahnya?', body:
        p(b('Pertanyaan keempat: apa tanggapanmu waktu itu, dan apa akibatnya?') + ' Bandingkan ingatanmu dengan beberapa jalur yang umum.') +
        story('Status Batal yang dipakai untuk menunda', 'Contoh dari aplikasi pesanan katering. Kejadian yang sama bisa dibelokkan ke arah berbeda.',
          { at: 'Temuan', title: 'Banyak pesanan batal hidup lagi', text: 'Admin membatalkan, lalu membuat pesanan baru dua hari kemudian.' },
          { at: 'Jalur A', title: 'Tombol Batal dikunci', text: 'Admin beralih menulis di kertas, dan kamu kehilangan jejaknya.', mood: 'down' },
          { at: 'Jalur B', title: 'Dibiarkan saja', text: 'Laporan pembatalan membengkak dan keputusan diambil dari angka keliru.', mood: 'down' },
          { at: 'Jalur C', title: 'Ditanya alasannya', text: 'Pelanggan sering mengundur tanggal, dan status Tunda belum ada.', mood: 'up' }) +
        p('Jalur B adalah yang paling mudah terlupakan karena tidak ada kejadian. Kalau kamu tidak ingat pernah melakukan apa pun, kemungkinan besar itulah jalurnya, dan mungkin fitur itu masih dipakai dengan cara yang sama sampai sekarang.') },
      { id: 'layani', title: 'Kebutuhan yang masih menumpang', body:
        p(b('Pertanyaan kelima: kebutuhan siapa yang hari ini masih menumpang di tempat yang salah?') + ' Lengkapi kalimat berikut untuk satu contoh saja:') +
        quote('“[Siapa] memakai [bagian aplikasi] untuk [pekerjaan sebenarnya], karena [hal yang membuatnya lebih mudah].”') +
        p('Bagian “karena” hampir pasti sulit diisi. Kalau kamu bisa mengisinya dengan kata-kata pengguna, kamu pernah bertanya. Kalau kamu mengisinya dengan “mungkin”, kamu baru punya dugaan, dan itu sudah cukup sebagai titik berangkat.',
          'Ada kemungkinan juga jawabannya tidak perlu ditindaklanjuti. Kaleng biskuit tidak harus dirancang ulang menjadi kotak jahit. Kalau pemakaian itu aman, jarang, dan tidak mengganggu siapa pun, biarkan orang menikmati akalnya sendiri.') },
      { id: 'lanjut', title: 'Satu langkah dari sini', body:
        p('Ambil kalimat yang bagian “karena”-nya masih kosong atau penuh kata “mungkin”. Kirim satu pesan kepada satu orang yang memakainya dengan cara itu. Cukup tanyakan kapan terakhir kali ia melakukannya, dan biarkan ia bercerita.',
          'Jangan menawarkan perbaikan di pesan yang sama. Begitu kamu menyebut solusi, percakapan bergeser menjadi menilai idemu. Untuk kali ini, kamu hanya perlu mengisi satu ruang kosong dalam satu kalimat.') },
    ],
  },
];
