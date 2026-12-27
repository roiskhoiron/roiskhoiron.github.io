import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, dots, fig, node, ask, arr, row, receipt, range, iceberg } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w36-25-tiga-nasib-pustaka-mati',
    title: 'Tiga Pustaka, Tiga Nasib: Buang, Rawat, atau Ganti',
    excerpt: 'Pustaka tanpa perawat tidak harus selalu diganti. Sebagian cukup dibuang, sebagian layak diadopsi, dan sisanya diganti lewat satu lapisan tipis.',
    tags: ['Dependensi', 'Refactoring'],
    lead: 'Setelah tahu pustaka mana yang tidak punya perawat, orang cenderung mencari pengganti untuk semuanya. Itu jalan termahal, dan sering kali hanya satu dari tiga yang memerlukannya.',
    sections: [
      { id: 'meja', title: 'Tiga nama di atas meja', body:
        p('Kita pakai aplikasi sebuah museum daerah. Pengunjung memesan tiket, membaca keterangan koleksi, dan mengunduh peta ruangan. Dari pendataan, tiga pustakanya ternyata tidak lagi dirawat: pengacak urutan koleksi di halaman depan, pembaca aksara daerah untuk keterangan benda, dan pembuat PDF peta.',
          'Ketiganya sama-sama ditinggalkan, tetapi keadaannya sangat berbeda. Memperlakukan ketiganya dengan satu cara akan membuatmu membayar terlalu mahal di satu tempat dan terlalu murah di tempat lain.') +
        table(['Pustaka', 'Seberapa besar', 'Ada pengganti?', 'Nasib'],
          ['Pengacak koleksi', 'Sangat kecil', 'Tidak perlu', 'Buang'],
          ['Pembaca aksara', 'Kecil, khusus', 'Tidak ada', 'Rawat sendiri'],
          ['Pembuat PDF', 'Besar', 'Ada, dirawat', 'Ganti']) },
      { id: 'buang', title: 'Yang pertama dibuang', body:
        p('Tugasnya hanya mengacak daftar koleksi supaya halaman depan terasa segar. Bahasa pemrograman yang dipakai sudah menyediakan hampir semua bahannya. Kamu menulis sekitar sepuluh baris, menambah satu tes yang memastikan tidak ada koleksi yang hilang atau muncul dua kali, lalu mencabut pustakanya. Selesai sebelum makan siang.',
          'Pilihan membuang sering terlewat karena kita bertanya “gantinya apa?” terlalu cepat. Tanyakan dulu apakah pekerjaannya masih ada. Ada pustaka yang melayani fitur yang sudah dihapus dua tahun lalu, dan mencabutnya tidak mengubah satu piksel pun.') },
      { id: 'rawat', title: 'Yang kedua diadopsi', body:
        p('Pembaca aksara daerah lebih rumit. Tidak ada pustaka lain yang mengerjakannya. Kodenya beberapa ratus baris, tidak menyentuh jaringan maupun unggahan, dan lisensinya mengizinkan penyalinan serta perubahan.',
          'Maka kodenya disalin ke dalam proyek. Asal-usulnya dicatat, berkas lisensinya ikut dibawa, dan satu orang di tim ditunjuk sebagai pemegang. Sejak hari itu, setiap keanehan pada aksara menjadi urusan tim museum, dan mereka mengatakannya terang-terangan.',
          'Merawat sendiri masuk akal di sini karena tiga hal hadir bersamaan: kodenya cukup kecil untuk dipahami, tidak ada pilihan lain, dan ada orang yang bersedia namanya ditulis. Kalau salah satunya hilang, kamu hanya memindahkan pustaka terlantar dari halaman orang lain ke halamanmu.') +
        p('Pada contoh museum, pemegangnya adalah orang yang dulu menambahkan keterangan aksara. Ia tidak perlu menjadi ahli. Ia perlu bisa menjalankan tesnya, menjelaskan alurnya, dan tahu kepada siapa bertanya tentang bentuk hurufnya. Satu cadangan ikut dicatat, supaya kepergian satu orang tidak mengulang cerita yang sama di dalam kantor sendiri.') },
      { id: 'ganti', title: 'Yang ketiga diganti, dan ini yang mahal', body:
        p('Pembuat PDF dipanggil langsung dari belasan layar: peta, tiket, brosur, laporan pengunjung. Menukarnya sekaligus berarti belasan tempat berubah bersamaan, dan kalau hasilnya salah kamu tidak tahu mana penyebabnya.',
          `Jadi pekerjaannya dibagi. Mula-mula buat satu fungsi milik sendiri, misalnya ${c('buatPdf()')}. Semua layar dipindahkan untuk memanggil fungsi itu, sementara isinya masih pustaka lama. Hasilnya harus tetap sama persis. Setelah itu barulah isinya ditukar.`) +
        fig('Lapisan tipis di tengah', 'Hanya satu kotak yang mengenal pustakanya, sehingga hanya satu kotak yang berubah saat pustakanya diganti.',
          row(node('Layar', 'peta, tiket, brosur'), arr('memanggil'), node('buatPdf()', 'milik tim', true), arr('memakai'), node('Pustaka', 'lama, lalu baru'))) +
        receipt('Harga penggantian', 'Contoh hitungan untuk aplikasi museum. Baris terbesar adalah membandingkan hasil.', 'sembilan hari kerja',
          ['Memindahkan panggilan ke satu fungsi', '2 hari'],
          ['Memasang pustaka baru', '1 hari'],
          ['Mencetak dan membandingkan semua templat', '4 hari'],
          ['Membetulkan yang bergeser', '2 hari']) +
        p('Baris membandingkan memang yang paling mudah diremehkan. Pustaka baru mungkin memotong baris panjang dengan cara lain, atau memberi jarak yang sedikit berbeda. Tidak ada galat untuk hal seperti itu. Cetak semua jenis dokumen dari kedua versi, jajarkan, lalu lihat dengan mata. Untuk museum, brosur berbahasa daerah dan peta ruangan terbesar layak diperiksa paling awal.') },
      { id: 'dapat', title: 'Yang didapat sebagai gantinya', body:
        p('Sembilan hari terdengar berat untuk hasil yang idealnya tidak terlihat oleh pengunjung. Karena itu sebutkan juga keuntungannya dengan jelas ketika meminta waktu.') +
        ul('Akalan lama yang menutupi kesalahan pustaka bisa dihapus.',
          'Permintaan seperti mengubah ukuran kertas kembali menjadi pekerjaan kecil.',
          'Celah berikutnya punya orang yang menambalnya.',
          'Kalau pustaka baru kelak ditinggalkan juga, penggantian berikutnya hanya menyentuh satu berkas.') +
        p('Butir terakhir adalah alasan lapisan tipis itu tetap berguna setelah proyek selesai. Kamu membayar pemindahan panggilan satu kali saja.') },
      { id: 'batas', title: 'Kalau belum sanggup memilih', body:
        p('Kadang tidak satu pun dari tiga pilihan bisa dikerjakan bulan ini. Itu keadaan yang umum. Lakukan yang paling murah dan paling melindungi: tutup pintu yang berbahaya, buat lapisan tipisnya, lalu berhenti di sana. Aplikasimu belum berpindah, tetapi jalan pindahnya sudah pendek.',
          'Berhati-hatilah dengan keinginan mengerjakan ketiganya dalam satu perubahan besar. Kirim yang pertama, tunggu, kirim yang kedua. Tiga pustaka itu tidak saling mengenal, dan kamu tidak perlu mempertemukan masalah mereka di hari yang sama.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w36-26-penggaris-setelah-tes-lulus',
    title: 'Semua Tes Lulus, dan Kamu Masih Butuh Penggaris',
    excerpt: 'Pustakanya sudah diganti dan mesin berkata aman. Ada satu jenis perubahan yang hanya terlihat ketika hasil lama dan baru dijajarkan di atas meja.',
    tags: ['Pengujian', 'Refactoring'],
    lead: 'Layar menampilkan deretan centang hijau. Pustaka barunya terpasang, yang lama sudah dicabut, dan jarimu tinggal menekan tombol rilis. Lalu kamu mencetak satu contoh, sekadar iseng.',
    sections: [
      { id: 'meja', title: 'Di atas meja', body:
        p('Kamu merawat aplikasi yang mencetak label harga untuk jaringan apotek. Setelah mengganti pustaka pencetaknya, kamu menjajarkan label lama di kiri dan label baru di kanan. Beberapa puluh pertama sama persis, dan kamu mulai merasa berlebihan.',
          'Lalu satu label membuatmu berhenti. Nama obatnya panjang. Di versi lama ia turun ke baris kedua. Di versi baru ia tetap satu baris, dan huruf terakhirnya menyentuh garis tepi. Kamu mengambil penggaris: selisihnya satu setengah milimeter.',
          'Tidak ada tes yang gagal, karena tidak ada tes yang bertanya soal itu. Berkasnya terbentuk, teksnya lengkap, ukurannya benar.') },
      { id: 'terjadi', title: 'Kenapa mesin tidak melihatnya', body:
        p('Tes memeriksa hal yang pernah terpikir untuk diperiksa. Ketika ditulis dulu, tidak seorang pun membayangkan jarak antarhuruf akan berubah. Pustaka lama selalu menghasilkan jarak yang sama, sehingga kebiasaan itu menjadi janji yang tidak pernah tertulis.') +
        iceberg('Yang dijanjikan pustaka lama', 'Mengganti pustaka berarti menguji juga bagian yang tidak pernah kamu tulis.', 'Fungsi, masukan, dan keluaran yang didokumentasikan',
          'Cara memotong baris yang panjang', 'Jarak huruf untuk jenis huruf tertentu', 'Pembulatan ukuran', 'Perilaku ketika gambarnya kosong') +
        p('Label dengan nama pendek tidak terpengaruh, dan data uji hampir selalu berisi nama pendek. Itulah sebabnya puluhan contoh pertama terlihat sempurna.') +
        p('Hal seperti ini juga menjelaskan mengapa menulis lebih banyak tes sebelum mengganti pustaka hanya menolong sebagian. Kamu bisa menguji setiap kebiasaan yang kamu tahu. Yang mengejutkan justru kebiasaan yang belum kamu ketahui, dan cara termurah menemukannya adalah menaruh dua hasil berdampingan lalu mencari perbedaannya.') },
      { id: 'tanda', title: 'Tanda bahwa pekerjaanmu butuh meja', body:
        ul('Hasil akhirnya dilihat manusia: dokumen, gambar, label, surel, suara.',
          'Data sungguhan lebih beragam daripada data uji, terutama panjang teksnya.',
          'Ada pihak lain yang mengolah hasilnya, misalnya mesin potong atau alat pemindai.',
          'Pernah ada akalan di sekitar pustaka lama. Akalan yang ikut terbawa akan menggeser hasil yang sekarang sudah benar.') +
        p('Butir terakhir cukup sering terjadi. Kode yang dulu menambah dua milimeter untuk menutupi kesalahan kini menambah dua milimeter pada hasil yang tidak lagi salah.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah menemukan satu selisih', body:
        story('Jangan langsung membetulkan', 'Waktu contoh. Tahan dulu tangan yang ingin mengubah angka.',
          { at: 'Menit 0–1', title: 'Tahan rilisnya', text: 'Beri tahu siapa pun yang menunggu tombol itu.' },
          { at: 'Menit 1–3', title: 'Sisihkan contohnya', text: 'Simpan pasangan lama dan baru dengan nama yang jelas.' },
          { at: 'Menit 3–6', title: 'Cari ciri yang sama', text: 'Apa yang dimiliki label ini dan tidak dimiliki puluhan lainnya?', tag: 'kunci' },
          { at: 'Menit 6–9', title: 'Pilih contoh dengan ciri itu', text: 'Ambil sepuluh nama obat terpanjang, jajarkan lagi.', mood: 'up' },
          { at: 'Menit 10', title: 'Tulis dugaan', text: 'Satu kalimat, sebelum menyentuh kode.' }) +
        p('Begitu cirinya ditemukan, kamu bisa memperkirakan luasnya. Mungkin ada enam label yang terpengaruh, semuanya bernama panjang. Masalah yang tadinya “entah berapa” sekarang punya jumlah.') +
        p('Menunda pembetulan selama sepuluh menit terasa berat karena jawabannya tampak jelas: kecilkan hurufnya sedikit. Kalau kamu melakukannya sekarang, label dengan nama pendek ikut mengecil, dan kamu harus membandingkan semuanya dari awal. Memahami cirinya dulu membuat pembetulannya hanya menyentuh label yang memang bermasalah, dan hasil pemeriksaan sebelumnya tetap berlaku.') },
      { id: 'putus', title: 'Kembalikan persis, atau terima yang baru?', body:
        p('Tidak setiap selisih harus dihilangkan. Kadang pustaka barulah yang benar, dan bentuk lama hanya terasa benar karena sudah biasa.') +
        table(['Selisihnya', 'Keputusan yang wajar'],
          ['Teks terpotong atau keluar tepi', 'Betulkan sebelum rilis'],
          ['Alat lain gagal membacanya', 'Betulkan sebelum rilis'],
          ['Bergeser tipis, tetap terbaca', 'Terima, kabari pemakainya'],
          ['Lebih rapi daripada yang lama', 'Terima dan catat'],
          ['Tidak yakin', 'Tunjukkan kepada orang yang memakainya']) +
        chat('Bertanya kepada pemakainya', 'Orang apotek tahu hal yang tidak ada di dokumen mana pun.',
          { who: 'Kamu', text: 'Label baru di kanan, hurufnya sedikit lebih rapat. Mengganggu tidak?', me: true },
          { who: 'Petugas apotek', text: 'Aman. Tapi kode batangnya jangan mepet bawah, alat kami suka gagal baca.' }) +
        p('Jawaban kedua itu hadiah. Kamu mendapat satu syarat baru yang selama ini tidak tertulis di mana pun.') },
      { id: 'lain-kali', title: 'Supaya lain kali mejanya lebih kecil', body:
        p('Contoh yang bermasalah layak disimpan sebagai tes. Buat gambar dari hasilnya, lalu bandingkan otomatis dengan gambar rujukan dengan toleransi kecil. Tambahkan nama terpanjang, nama kosong, dan huruf yang jarang dipakai ke data uji.',
          'Pemeriksaan dengan mata tetap berguna untuk penggantian sebesar ini, tetapi tidak perlu dilakukan setiap hari. Untuk perubahan kecil, lihat beberapa contoh yang memang sulit. Rapi di puluhan label mudah tidak banyak membuktikan apa-apa. Tiga label tersulit sudah bercerita banyak.') +
        p('Yang sulit itulah yang pantas mendapat tempat di meja lebih dulu.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w36-27-bungkus-dulu-baru-tukar',
    title: 'Bungkus Dulu, Baru Tukar Isinya',
    excerpt: 'Mengganti pustaka terasa menakutkan ketika ia dipanggil dari mana-mana. Satu fungsi milik sendiri mengubahnya menjadi dua langkah kecil yang bisa diperiksa.',
    tags: ['Refactoring', 'Arsitektur'],
    lead: 'Orang yang pindah rumah tidak mengangkat isi lemari satu per satu ke seberang kota. Barangnya dimasukkan ke kardus dulu. Baru sesudah itu semuanya bisa dibawa sekaligus.',
    sections: [
      { id: 'prinsip', title: 'Dua perubahan yang tercampur', body:
        p('Ketika pustaka dipanggil langsung dari tiga puluh berkas, menggantinya memuat dua pekerjaan sekaligus: mengubah tempat pemanggilannya, dan mengubah perilakunya. Kalau hasilnya salah, kamu tidak tahu pekerjaan mana yang menyebabkannya.',
          `Prinsipnya: ${b('ubah bentuk tanpa mengubah perilaku, lalu ubah perilaku tanpa mengubah bentuk.')} Dua langkah itu dirilis terpisah, dan masing-masing punya pertanyaan yang mudah diperiksa.`) +
        table(['', 'Langkah bungkus', 'Langkah tukar'],
          ['Yang berubah', 'Tiga puluh berkas', 'Satu berkas'],
          ['Perilaku', 'Harus sama persis', 'Boleh berbeda, diperiksa'],
          ['Pertanyaannya', 'Apakah semuanya sudah pindah?', 'Apakah hasilnya bisa diterima?'],
          ['Kalau gagal', 'Ada panggilan yang keliru', 'Pustaka baru berbeda']) },
      { id: 'contoh', title: 'Contohnya dalam kode', body:
        p('Sebuah aplikasi radio komunitas mengirim surel pengingat jadwal siaran. Pustaka pengirimnya dipanggil langsung di banyak tempat, dengan bentuk yang ditentukan pustaka itu:') +
        pre(`// sebelum: tersebar di 30 berkas
const s = new SuratLama({ mode: 'html', enc: 7 })
s.setTo([alamat]); s.setBody(isi); s.go()

// sesudah: satu berkas yang mengenal SuratLama
export async function kirimSurel({ kepada, judul, isi }) {
  const s = new SuratLama({ mode: 'html', enc: 7 })
  s.setTo([kepada]); s.setSubject(judul); s.setBody(isi)
  await s.go()
}`) +
        p('Perhatikan nama dan bentuk masukannya. Ia memakai bahasa aplikasimu: kepada, judul, isi. Pengaturan aneh milik pustaka tidak ikut keluar. Kalau pembungkusmu masih meminta “enc: 7” dari pemanggilnya, pustakanya masih bocor ke seluruh aplikasi dengan nama baru.') +
        p('Pada langkah tukar, hanya isi fungsi itu yang diganti. Pemanggilnya tidak tahu apa-apa. Kamu bahkan bisa menyediakan dua isi untuk sementara dan memilihnya lewat pengaturan: pengingat untuk pengurus radio memakai pustaka baru lebih dulu, pendengar lain menyusul seminggu kemudian. Kalau ada surel yang rusak, pengaturannya dikembalikan tanpa membongkar tiga puluh berkas.') },
      { id: 'kenapa', title: 'Kenapa dua lompatan pendek menang', body:
        p('Langkah pertama terlihat seperti pekerjaan sia-sia. Seminggu bekerja, tidak ada yang berubah bagi siapa pun. Justru itu kekuatannya: karena tidak boleh ada yang berubah, setiap perbedaan pasti kesalahan. Kamu tidak perlu berdebat apakah hasil baru “lebih baik”.',
          'Langkah pertama juga bisa dicicil. Pindahkan lima berkas hari ini, lima besok, dan rilis di antaranya. Aplikasi tetap berjalan karena jalan lama dan pembungkus berakhir di pustaka yang sama.',
          'Kalau di tengah jalan ada pekerjaan mendesak, kamu bisa berhenti tanpa meninggalkan aplikasi dalam keadaan setengah pindah. Bandingkan dengan penggantian sekaligus, yang baru berguna setelah berkas terakhir selesai.') +
        range('Berkas yang berubah bersamaan', 'Angka contoh. Yang membuat orang takut adalah jumlah yang harus benar pada saat yang sama.', 'berkas', 30,
          { name: 'Tukar sekaligus', from: 30, to: 30 },
          { name: 'Bungkus, dicicil', from: 3, to: 6, note: 'per rilis' },
          { name: 'Tukar isinya', from: 1, to: 1 }) },
      { id: 'lain', title: 'Stopkontak dan kabel listrik', body:
        p('Kipas angin di rumahmu tidak tersambung langsung ke kabel jalan. Ada stopkontak di antaranya. Karena bentuk stopkontak tetap, perusahaan listrik bisa mengganti trafo dan kabel tanpa mengetuk pintumu, dan kamu bisa mengganti kipas tanpa menelepon mereka.',
          'Pembungkus adalah stopkontak untuk pustaka. Ia tidak menambah tenaga apa pun. Gunanya baru terasa pada hari sesuatu di belakangnya perlu diganti.') +
        p('Bentuk stopkontak juga sengaja sederhana. Ia tidak menanyakan merek trafo atau tebal kabel. Semakin sedikit yang diketahui pemakainya, semakin bebas bagian di belakangnya berubah. Saat merancang pembungkus, tahan keinginan menyediakan semua kemampuan pustaka. Buka hanya yang dipakai hari ini.') },
      { id: 'retak', title: 'Di mana pembungkus tidak menolong', body:
        ul(`${b('Pustaka yang membentuk seluruh aplikasi.')} Kerangka tampilan mengatur cara kamu menulis setiap layar. Membungkusnya berarti menulis kerangka baru, yang nanti juga harus kamu rawat.`,
          `${b('Pustaka yang dipakai di satu tempat.')} Ia sudah terbungkus secara alami oleh berkas itu. Tidak perlu lapisan tambahan.`,
          `${b('Dua pustaka dengan cara berpikir berbeda.')} Kalau yang lama bekerja langsung dan yang baru harus ditunggu, bentuk pembungkusnya akan ikut berubah. Karena itu intip calon penggantinya sebelum menentukan bentuk.`) +
        p('Jangan pula membungkus semua pustaka untuk berjaga-jaga. Setiap lapisan menambah satu tempat yang harus dibaca orang baru. Simpan untuk pustaka yang rapuh, yang menyentuh banyak tempat, atau yang sudah kamu tahu akan pergi.') },
      { id: 'jaga', title: 'Menjaga supaya tidak bocor lagi', body:
        p('Setelah semua panggilan pindah, tutup jalan lamanya. Banyak alat pemeriksa kode bisa melarang impor pustaka tertentu di luar satu berkas. Tanpa penjagaan itu, bulan depan seseorang akan menyalin contoh dari dokumentasi pustaka dan memanggilnya langsung, dengan niat yang sepenuhnya baik.') +
        quote('Aturan kecil untuk ditulis di dekat pembungkus: “Hanya berkas ini yang boleh mengimpor SuratLama. Butuh kemampuan lain? Tambahkan di sini dengan bahasa aplikasi kita.”') +
        p('Dengan aturan itu, langkah menukar tinggal menunggu hari yang cocok. Kamu bisa mengerjakannya pada Selasa pagi yang tenang, mengubah satu berkas, dan mengembalikannya dalam hitungan menit kalau ternyata ada yang keliru.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w36-28-salin-saja-kodenya',
    title: '“Salin Saja Kodenya ke Proyek Kita, Beres”',
    excerpt: 'Menyalin pustaka yang ditinggalkan terasa seperti penyelesaian. Sebenarnya itu serah terima: bug, celah, dan lisensinya kini memakai nama timmu.',
    tags: ['Lisensi', 'Dependensi'],
    lead: 'Satu perintah salin, satu folder baru, dan daftar pustaka berkurang satu baris. Peringatannya hilang dari layar. Rasanya seperti menyelesaikan masalah, padahal kamu baru saja mengadopsinya.',
    sections: [
      { id: 'terasa', title: 'Kenapa terasa seperti selesai', body:
        p('Ada beberapa hal yang memang membaik seketika. Kamu tidak lagi bergantung pada registri. Tidak ada yang bisa mencabut pustakanya. Kamu bebas membetulkan bug yang selama ini kamu akali dari luar. Kendalinya pindah ke tanganmu.',
          'Tanda bahayanya juga ikut lenyap, dan ini yang menipu. Pemindai kerentanan biasanya bekerja dari daftar pustaka. Begitu kodenya menjadi folder biasa di proyekmu, namanya tidak lagi ada di daftar itu. Peringatan tentang celahnya berhenti, sementara celahnya masih di sana.') },
      { id: 'serah', title: 'Yang ikut berpindah', body:
        vs('Hari sebelum dan sesudah menyalin', 'Milik orang lain', 'Milik timmu',
          ['Bug dilaporkan', 'Bug diperbaiki'],
          ['Celah diumumkan ke pemakai', 'Celah harus kamu cari sendiri'],
          ['Penyesuaian versi ditunggu', 'Penyesuaian versi dikerjakan'],
          ['Pertanyaan dibaca di halamannya', 'Pertanyaan dijawab oleh kalian']) +
        p('Tidak satu pun dari pekerjaan itu datang pada hari menyalin. Mereka datang satu per satu selama bertahun-tahun, sering setelah orang yang menyalinnya pindah tim.') +
        p('Dalam keseharian, perpindahan itu tampak dari pertanyaan yang diterima. Dulu ketika tabel lomba salah terbaca, jawabannya “itu dari pustakanya”. Sekarang jawaban itu tidak tersedia lagi. Panitia yang bertanya sedang berbicara langsung dengan perawatnya, walaupun orang yang ditanya belum pernah membaca kodenya.') },
      { id: 'harga', title: 'Harga yang muncul belakangan', body:
        p('Sebuah aplikasi pendaftaran lomba lari menyalin pustaka pembaca tabel karena perbaikannya tidak kunjung dirilis. Foldernya diberi nama “lib”. Tidak ada catatan dari mana asalnya, versi berapa, dan apa saja yang sudah diubah.',
          'Setahun kemudian ada celah yang diumumkan pada pustaka aslinya. Tim membaca beritanya dan merasa aman, karena mereka tidak menemukan nama itu di daftar pustaka. Baru saat seseorang membuka folder “lib” untuk urusan lain, mereka mengenali potongan kodenya.',
          'Menyesuaikannya pun sulit. Tanpa catatan versi asal, mereka tidak tahu mana baris yang milik pembuatnya dan mana yang ditambahkan sendiri.') +
        p('Yang mahal dari kejadian itu adalah rasa yakinnya. Tim yang tahu dirinya terdampak akan bertindak hari itu juga. Tim yang yakin tidak terdampak akan melanjutkan pekerjaannya, dan pendaftaran peserta tetap menerima berkas dari luar seperti biasa. Satu baris catatan asal di dalam foldernya, ditulis dalam dua menit, akan muncul saat nama pustaka itu dicari.') },
      { id: 'lisensi', title: 'Soal lisensi yang sering dilewati', body:
        p('Kode yang bisa dibaca umum belum tentu boleh disalin. Lisensinya yang menentukan syaratnya, dan proyek tanpa lisensi pada dasarnya tidak memberi izin itu.') +
        table(['Yang kamu temukan', 'Gambaran umumnya'],
          ['MIT, BSD, Apache', 'Boleh disalin dan diubah; pemberitahuan hak cipta dan lisensinya tetap disertakan'],
          ['GPL dan sejenisnya', 'Ada kewajiban membuka kode saat karyamu dibagikan; baca dulu dengan teliti'],
          ['Tidak ada lisensi', 'Jangan disalin; tanyakan izin pembuatnya'],
          ['Lisensi buatan sendiri', 'Minta orang yang paham membacanya']) +
        p('Tabel ini ringkasan untuk mengarahkan perhatian, dan tidak menggantikan nasihat hukum. Kalau aplikasimu dijual atau dipasang di tempat pelanggan, bertanyalah kepada orang yang tepat sebelum menyalin.') },
      { id: 'ganti', title: 'Salin sebagai serah terima resmi', body:
        p(`Keyakinan penggantinya: ${b('menyalin kode berarti menjadi perawatnya.')} Kalau itu yang kamu pilih, lakukan seperti serah terima sungguhan. Taruh satu berkas catatan di dalam foldernya:`) +
        pre(`Asal     : pembaca-tabel, versi 3.2.0
Alamat   : [alamat repositori asal]
Lisensi  : MIT (lihat berkas LICENSE di folder ini)
Disalin  : 12 Maret, karena perawatnya tidak ada
Diubah   : kolom kosong tidak lagi menggeser baris
Pemegang : [nama], cadangan [nama]
Tengok   : setiap enam bulan`) +
        ul('Simpan salinan pertama sebagai satu perubahan tersendiri, sebelum kamu mengubah apa pun. Dengan begitu perbedaannya selalu bisa dilihat.',
          'Bawa juga tesnya kalau ada. Kamu akan membutuhkannya lebih daripada kodenya.',
          'Ikuti halaman aslinya. Laporan baru di sana tetap berlaku untuk salinanmu.',
          'Buang bagian yang tidak kamu pakai. Kode yang tidak ada tidak perlu dirawat.') +
        p('Isi catatan itu saat ingatanmu masih segar, sebelum menutup pekerjaan hari itu.') },
      { id: 'benar', title: 'Kapan menyalin memang jawaban yang tepat', body:
        dots('Seberapa cocok untuk disalin', 'Gambaran untuk membandingkan, tanpa pengukuran.',
          ['Kecil dan bisa kamu jelaskan', 5, 'Kamu sudah siap menjadi perawatnya.'],
          ['Khusus, tidak ada pengganti', 4, 'Layak, dengan pemegang yang jelas.'],
          ['Besar, tetapi hanya butuh satu bagian', 3, 'Ambil bagian itu kalau bisa dipisah.'],
          ['Mengurai berkas dari orang luar', 1, 'Celahnya akan menjadi celahmu.'],
          ['Enkripsi', 0, 'Pakai yang dirawat para ahli.']) +
        p('Untuk dua baris teratas, menyalin bisa menjadi pilihan paling masuk akal. Beberapa ratus baris yang dipahami tim lebih aman daripada paket yang tidak dijawab siapa pun.',
          'Pastikan saja kalimat yang diucapkan setelah menyalin sudah benar. “Beres” menutup percakapan. “Sekarang ini punya kita, dan yang memegang aku” membukanya dengan jujur.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w36-29-empat-pertanyaan-buang-rawat-ganti',
    title: 'Empat Pertanyaan Berurutan untuk Pustaka yang Mati',
    excerpt: 'Masih dipakai? Bisa ditulis sehari? Ada pengganti? Sanggup dirawat? Tanyakan berurutan, dan berhenti pada jawaban pertama yang cocok. Lengkap dengan contoh.',
    tags: ['Pengambilan keputusan', 'Dependensi'],
    lead: 'Rapat tentang pustaka mati mudah berputar-putar karena semua pilihan dibahas bersamaan. Susun pertanyaannya dari yang termurah, dan sebagian besar rapat itu tidak perlu terjadi.',
    sections: [
      { id: 'urutan', title: 'Kenapa harus berurutan', body:
        p('Empat pertanyaan di bawah disusun dari jawaban paling murah ke paling mahal. Membuang lebih murah daripada menulis sendiri. Menulis sedikit lebih murah daripada mengganti. Merawat kode orang lain tanpa batas waktu adalah yang paling panjang tagihannya.') +
        fig('Turun satu per satu', 'Berhentilah pada “ya” pertama. Pertanyaan berikutnya hanya untuk yang belum terjawab.',
          row(ask('1. Fiturnya tidak lagi dipakai?'), arr('ya'), node('Buang')),
          row(ask('2. Bagian yang dipakai bisa ditulis sehari?'), arr('ya'), node('Tulis, lalu buang')),
          row(ask('3. Ada pengganti yang dirawat?'), arr('ya'), node('Bungkus, lalu ganti', '', true)),
          row(ask('4. Lisensi boleh dan kodenya kalian pahami?'), arr('ya'), node('Rawat sendiri', 'dengan nama pemegang'))) +
        p('Kesalahan yang umum adalah memulai dari nomor tiga. Orang membandingkan lima calon pengganti selama dua hari untuk fitur yang ternyata dibuka tiga orang dalam sebulan.') },
      { id: 'contoh', title: 'Contoh: aplikasi perpustakaan desa', body:
        p('Pendataan menemukan empat pustaka tanpa perawat di aplikasi peminjaman buku. Kita jalankan pertanyaannya pada masing-masing.') +
        table(['Pustaka', 'Berhenti di', 'Alasannya', 'Keputusan'],
          ['Efek halaman terbalik', 'Nomor 1', 'Layar katalog lama sudah dihapus', 'Buang'],
          ['Pemotong judul panjang', 'Nomor 2', 'Hanya satu fungsi yang dipakai', 'Tulis sendiri'],
          ['Pembaca kode batang buku', 'Nomor 3', 'Ada pustaka lain dengan perawat aktif', 'Ganti'],
          ['Sambungan ke printer kartu lama', 'Nomor 4', 'Tidak ada yang mendukung printer itu', 'Rawat sendiri']) +
        p('Dua dari empat selesai tanpa mencari pengganti. Untuk yang ketiga, tim cukup menilai satu calon dengan serius. Yang keempat menunjuk pemegang, dan muncul pertanyaan susulan yang berguna: lebih murah merawat kode printer tua, atau membeli printer baru?') },
      { id: 'satu-dua', title: 'Menjawab nomor 1 dan 2 dengan jujur', body:
        p(`${b('Nomor 1.')} Jangan bertanya kepada pembuat fiturnya, karena jawabannya hampir selalu “masih”. Lihat catatan pemakaian. Kalau belum ada, pasang penghitung sederhana selama dua minggu. Kalau pemakainya sedikit, tanyakan kepada mereka apa yang terjadi bila fiturnya hilang.`,
          `${b('Nomor 2.')} Kata kuncinya “bagian yang dipakai”. Pustaka dengan enam puluh fungsi mungkin hanya kamu panggil satu. Cari semua panggilannya, tulis daftarnya, lalu taksir hanya yang ada di daftar.`,
          'Batas satu hari sengaja ketat. Kalau taksiranmu tiga hari, kemungkinan ada keadaan rumit yang sudah ditangani pustaka itu dan belum kamu lihat. Ada bidang yang sebaiknya langsung dijawab “tidak”: enkripsi, zona waktu, dan pengurai format berkas dari luar.') +
        p('Untuk pemotong judul, daftarnya hanya berisi satu panggilan: potong teks sepanjang enam puluh huruf tanpa memutus kata. Kamu bisa menulisnya beserta tes untuk judul pendek, judul tepat enam puluh huruf, dan satu kata yang sangat panjang. Kalau tiga keadaan itu sudah terjawab, pustakanya boleh pergi.') },
      { id: 'tiga-empat', title: 'Menjawab nomor 3 dan 4 dengan hati-hati', body:
        p(`${b('Nomor 3.')} Pengganti harus lebih sehat daripada yang lama. Periksa siapa perawatnya dan kapan mereka terakhir menjawab laporan, supaya kamu tidak mengulang pekerjaan ini tahun depan. Coba juga dengan data tersulitmu sebelum memutuskan. Untuk perpustakaan desa, itu berarti buku tahun delapan puluhan dengan label yang sudah pudar.`,
          `${b('Nomor 4.')} Dua syaratnya harus terpenuhi bersama. Lisensi yang mengizinkan tanpa orang yang paham kodenya hanya menghasilkan folder yang ditakuti semua orang. Mintalah calon pemegangnya menjelaskan alur kode itu dalam lima menit. Kalau belum bisa, jawabannya belum “ya”.`) +
        quote('Bagaimana kalau keempatnya “tidak”? Berarti pertanyaannya naik ke tingkat produk: apakah fitur ini cukup berharga untuk dibiayai dengan cara lain, misalnya membeli layanan, membayar pembuat aslinya, atau menghentikannya dengan pemberitahuan?') +
        p('Untuk pertanyaan keempat, tambahkan taksiran tahunan. Printer kartu yang tua mungkin membutuhkan beberapa hari kerja setiap kali sistem operasinya naik versi. Taruh angka itu di samping harga printer baru. Perbandingan seperti ini sering menyelesaikan perdebatan yang tidak bisa diselesaikan lewat selera teknis.') },
      { id: 'catat', title: 'Catat keputusannya', body:
        p('Keputusan tanpa catatan akan dibahas ulang oleh orang yang tidak hadir. Tiga baris cukup:') +
        ol('Pustaka apa, dan berhenti di pertanyaan nomor berapa.',
          'Bukti yang dipakai, misalnya “dibuka 3 kali dalam 30 hari”.',
          'Siapa mengerjakan, dan kapan selesai.') +
        checks('Sebelum mengetuk palu',
          'Pemakaian fiturnya dilihat dari catatan, bukan ingatan.',
          'Daftar fungsi yang benar-benar dipanggil sudah ada.',
          'Calon pengganti diperiksa perawatnya dan dicoba dengan data tersulit.',
          'Lisensi dibaca sebelum ada kode yang disalin.',
          'Pustaka yang dirawat sendiri punya satu nama pemegang.',
          'Pintu berbahaya sudah ditutup selama keputusan dikerjakan.') },
      { id: 'batas', title: 'Batas urutan ini', body:
        p('Urutan ini menganggap tidak ada keadaan darurat. Kalau pustakanya punya celah yang bisa dijangkau dari luar, tutup jalannya lebih dulu, baru duduk dan bertanya.',
          'Ia juga menilai satu pustaka pada satu waktu. Kadang empat pustaka yang mati mengarah ke sebab yang sama, misalnya semuanya dibuat untuk kerangka lama yang sudah ditinggalkan. Kalau polanya begitu, percakapanmu yang sebenarnya adalah tentang kerangkanya.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w36-30-pustaka-yang-sulit-dilepas',
    title: 'Pustaka Mana yang Paling Sulit Kamu Lepaskan?',
    excerpt: 'Semua orang tahu ia harus diganti, tidak ada yang memulai. Pertanyaan untuk menemukan apa yang sebenarnya menahan, dan satu langkah yang cukup kecil.',
    tags: ['Refleksi', 'Refactoring'],
    lead: 'Setiap tim punya satu. Namanya disebut dengan helaan napas, tiket penggantiannya sudah berkali-kali dipindah ke kuartal berikutnya, dan setiap orang baru bertanya kenapa belum diganti juga.',
    sections: [
      { id: 'sebut', title: 'Sebut namanya', body:
        p('Tulis nama satu pustaka. Lalu tulis kalimat yang biasa diucapkan orang ketika topik itu muncul: “nanti kalau sempat”, “itu dipakai di mana-mana”, “jangan sekarang, mau rilis”.',
          'Kalimat itu akan kita periksa. Alasan yang diulang bertahun-tahun biasanya pernah benar pada suatu hari, lalu dipakai terus tanpa dilihat lagi.') },
      { id: 'tahan', title: 'Apa yang sebenarnya menahan?', body:
        table(['Yang diucapkan', 'Yang mungkin menahan', 'Pertanyaan untuk membukanya'],
          ['“Dipakai di mana-mana”', 'Tidak ada yang tahu jumlahnya', 'Berapa berkas, persisnya?'],
          ['“Terlalu lama”', 'Belum pernah ditaksir per bagian', 'Berapa lama untuk satu layar saja?'],
          ['“Bisa merusak yang lain”', 'Tesnya tidak bisa dipercaya', 'Kerusakan apa yang tidak akan ketahuan?'],
          ['“Belum ada penggantinya”', 'Terakhir dicari dua tahun lalu', 'Kapan terakhir kita mencari?'],
          ['“Bukan prioritas”', 'Biayanya tidak terlihat orang lain', 'Berapa kali kita mengakalinya tahun ini?']) +
        p('Kolom tengah lebih jujur daripada kolom kiri, dan lebih mudah dikerjakan. “Dipakai di mana-mana” terdengar seperti hukum alam. “Tidak ada yang tahu jumlahnya” bisa diselesaikan sebelum makan siang dengan satu pencarian.') +
        p('Tanyakan juga kepada orang yang paling sering mengucapkan kalimat itu. Dengarkan sampai selesai, karena ia mungkin pernah mencoba dan gagal. Alasan kegagalannya adalah bagian peta yang paling mahal. Percobaan lama yang berhenti di layar laporan keuangan, misalnya, memberi tahu bahwa layar itulah yang harus dipahami lebih dulu, atau justru disimpan untuk paling akhir.') },
      { id: 'pernah', title: 'Kalau kamu pernah menggantinya', body:
        p('Mungkin kamu sudah pernah melalui penggantian besar, di sini atau di tempat lain. Ingat kembali dengan empat pertanyaan:') +
        ol('Berapa lama perkiraanmu di awal, dan berapa lama jadinya?',
          'Bagian mana yang paling tidak kamu duga?',
          'Apa yang membuatmu hampir menyerah?',
          'Setelah selesai, apakah ada yang berkata “kenapa tidak dari dulu”?') +
        story('Pola yang sering muncul', 'Garis besar umum. Bandingkan dengan ingatanmu sendiri.',
          { at: 'Awal', title: 'Pustaka baru terpasang', text: 'Cepat dan menyenangkan. Rasanya hampir selesai.', mood: 'up' },
          { at: 'Tengah', title: 'Kebiasaan lama ketahuan', text: 'Bagian lain ternyata bergantung pada keanehan pustaka lama.', tag: 'paling lama', mood: 'down' },
          { at: 'Akhir', title: 'Sisa sepuluh persen', text: 'Layar yang jarang dibuka dan tidak ada yang tahu cara mengujinya.' },
          { at: 'Sesudah', title: 'Akalan lama dihapus', text: 'Kodenya lebih pendek, dan orang berhenti menghela napas.', mood: 'up' }) +
        p('Kalau bagian tengah dan akhir yang paling kamu ingat, simpan untuk taksiran berikutnya. Memasang pustaka baru hampir tidak pernah menjadi bagian yang lama. Waktunya habis untuk menemukan kebiasaan yang tidak pernah ditulis.') },
      { id: 'arti', title: 'Membaca jawabanmu', body:
        ul(`${b('Kamu tidak tahu jumlah pemakaiannya.')} Ketakutannya mungkin lebih besar daripada pekerjaannya. Hitung dulu.`,
          `${b('Kamu tahu jumlahnya, dan memang besar.')} Penggantian sekaligus tidak akan pernah mendapat jadwal. Yang mungkin adalah lapisan tipis, dicicil bersama pekerjaan lain.`,
          `${b('Kamu takut merusak.')} Mulailah dengan tes untuk hasil yang paling penting. Tes itu berguna walaupun pustakanya tidak jadi diganti.`,
          `${b('Tidak ada yang mendukung.')} Orang di luar tim belum melihat biayanya. Kumpulkan tiga kejadian nyata sebelum meminta waktu lagi.`,
          `${b('Sebenarnya tidak ada masalah.')} Mungkin pustaka ini hanya tidak disukai. Selera boleh kalah oleh pekerjaan lain, dan tiketnya boleh ditutup.`) +
        p('Butir terakhir memberi kelegaan yang jarang diizinkan. Tidak semua pustaka tua harus pergi. Kalau perawatnya ada, datanya aman, dan akalannya nol, tiket yang terus dipindah itu hanya beban pikiran.') },
      { id: 'tebusan', title: 'Bayangkan sudah pergi', body:
        p('Coba balik arahnya. Seandainya pustaka itu sudah diganti kemarin malam oleh peri baik hati, apa yang berbeda besok pagi? Tulis tiga hal yang konkret. Mungkin fitur ekspor tidak lagi gagal untuk tabel panjang. Mungkin orang baru tidak perlu mendengar cerita yang sama. Mungkin kamu akhirnya bisa menaikkan versi bahasanya.') +
        vs('Alasan yang menggerakkan', 'Terdengar kabur', 'Bisa diperjuangkan',
          ['Kodenya jelek', 'Setiap kuartal kita kehilangan dua hari di sana'],
          ['Sudah kuno', 'Menahan kita di versi bahasa yang segera tidak didukung'],
          ['Semua orang benci', 'Tiga permintaan pelanggan mentok di pustaka ini']) +
        p('Kalau ketiga hal itu sulit ditemukan, penggantiannya memang belum layak. Kalau mudah, kamu baru saja menulis isi permintaannya.') },
      { id: 'langkah', title: 'Satu langkah yang tidak menakutkan', body:
        p('Jangan memulai penggantiannya hari ini. Lakukan satu hal yang selesai dalam satu jam: hitung berapa berkas yang memanggil pustaka itu, dan tulis angkanya di tiket yang selama ini hanya dipindah-pindah.',
          'Angka itu mengubah percakapan. Mungkin ternyata sebelas, padahal semua orang membayangkan ratusan. Mungkin memang ratusan, dan kalian bisa berhenti berpura-pura bahwa ini akan selesai di sela-sela pekerjaan lain.',
          'Setelah angkanya ada, tanyakan kepada satu rekan: “Kalau kita pindahkan satu layar saja, layar mana yang paling aman?” Pustaka yang paling sulit dilepaskan biasanya akhirnya pergi dengan cara yang membosankan, satu layar demi satu layar.') },
    ],
  },
];
