import { p, ul, ol, b, quote, table, fig, node, arr, row, vs, checks, story, chat, receipt } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w07-prolog-tiga-pekan-di-kolom-yang-sama',
    title: 'Tiga Pekan di Kolom yang Sama',
    excerpt: 'Satu tiket koperasi yang tidak pernah bergerak, satu orang yang ingin mencoba, dan jalan keluar yang nyaris membosankan. Prolog tentang memecah tugas.',
    tags: ['Pemecahan tugas', 'Cara kerja'],
    lead: 'Tiketnya bernama “Modul Pinjaman”. Kamu mengerjakannya setiap hari, lebih lama daripada siapa pun di ruangan. Di papan, ia tidak bergeser satu sentimeter pun.',
    sections: [
      { id: 'jumat', title: 'Jumat sore, seseorang ingin mencoba', body:
        p('Bayangkan kamu membuat sistem untuk sebuah koperasi. Isinya sudah dibicarakan panjang: anggota mengajukan pinjaman, pengurus menyetujui, angsuran dihitung otomatis, tunggakan ditandai, laporan bulanan dicetak. Semua itu tinggal di satu tiket atas namamu.',
          'Setiap pagi kamu melaporkan angka. Tujuh puluh persen. Delapan puluh. Delapan puluh lima. Lalu manajer koperasi mampir ke mejamu.') +
        chat('Permintaan yang sangat wajar', 'Pekerjaan yang hampir selesai semestinya bisa dilihat bentuknya.',
          { who: 'Manajer', text: 'Saya boleh coba yang pinjaman? Sebentar saja.' },
          { who: 'Kamu', text: 'Hmm. Senin depan ya, Bu.', me: true },
          { who: 'Manajer', text: 'Oh. Jumat lalu juga bilangnya begitu.' }) +
        p('Kamu mencari satu bagian yang bisa ditunjukkan. Ada layar yang belum punya tombol, ada tombol yang belum punya fungsi. Kamu tidak malas dan tidak berbohong. Tetapi setelah tiga pekan, tidak ada satu hal pun yang bisa ia sentuh.',
          'Tulisan ini mengikuti tiket itu sampai akhirnya bergerak. Ada enam gagasan di sepanjang jalan, dan masing-masing punya artikel lanjutan.') +
        story('Peta perjalanan', 'Enam gagasan dalam satu tiket. Baca prolog ini dulu, lalu masuk ke bagian yang paling mirip dengan papanmu.',
          { at: '1', title: 'Tiket yang diam', text: 'Kemajuan dan masalah sama-sama tidak terlihat.', mood: 'down' },
          { at: '2', title: '“Sekaligus saja”', text: 'Alasan yang kuat, sampai satu dugaan keliru.' },
          { at: '3', title: 'Semua hampir jadi', text: 'Rata-ratanya tinggi, yang bisa dipakai nol.', tag: 'titik terendah', mood: 'down' },
          { at: '4', title: 'Potongan pertama', text: 'Satu layar kecil memancing pertanyaan penting.', tag: 'titik balik', mood: 'up' },
          { at: '5', title: 'Potong menurut hasil', text: 'Siapa bisa melakukan apa?', mood: 'up' },
          { at: '6', title: 'Seukuran satu hari', text: 'Tiga pertanyaan sebelum mulai.', mood: 'up' }) },
      { id: 'diam', title: 'Tiket yang diam menutupi banyak hal', body:
        p('Dari luar, tiket yang tidak bergerak terlihat seperti orang yang tidak bekerja. Dari dalam, kamu tahu itu tidak benar. Keduanya melihat kartu yang sama, dan kartu itu tidak sanggup menceritakan apa pun selain “dikerjakan”.',
          'Persentase tampak seperti jalan keluar. Masalahnya, delapan puluh lima persen dari apa? Pekerjaan yang belum kamu ketahui tidak ikut dihitung, dan justru itulah yang biasanya memakan waktu di ujung.',
          'Diamnya kartu juga membuat orang enggan bertanya. Manajer koperasi tidak tahu apakah ia mengganggu, dan kamu tidak tahu ada hal yang ingin ia sampaikan. Setiap hari tanpa percakapan adalah hari tambahan bagi dugaan yang keliru untuk bertahan.',
          'Pertanyaan yang lebih jujur berbunyi: ' + b('bagian mana yang sudah bisa dicoba?') + ' Jawabannya tidak bisa dibulatkan ke atas.') },
      { id: 'sekaligus', title: 'Mengapa kamu mengerjakannya sekaligus', body:
        p('Kamu pernah disarankan memecah tiket ini, dan kamu punya alasan menolak. Angsuran butuh data pinjaman. Laporan butuh data angsuran. Kalau dipecah, kamu akan membuka berkas yang sama berkali-kali. Rasanya seperti mengecat rumah: sekali kuas basah, selesaikan semua dinding.',
          'Maka kamu mengerjakannya per lapisan. Pekan pertama semua tabel, pekan kedua semua fungsi server, pekan ketiga semua layar. Penghematannya nyata, dengan satu syarat: semua dugaanmu harus benar sejak hari pertama.',
          'Ada alasan lain yang lebih pelan. Tiket besar terdengar penting. Dan selama semuanya masih “dalam proses”, belum ada yang bisa menunjuk bagian mana yang salah. Perlindungan itu nyaman, dan harganya baru ditagih belakangan.') },
      { id: 'nol', title: 'Malam ketika jumlahnya nol', body:
        p('Malam itu kamu menulis daftar keadaan yang sebenarnya. Tabel selesai semua. Fungsi server sembilan dari sebelas. Layar empat dari enam. Lalu kamu menambahkan satu baris lagi: yang sudah bisa dipakai petugas koperasi. Nol.',
          'Kamu membuka catatan rapat untuk memastikan, dan menemukan kalimat yang dulu terlewat. Anggota boleh membayar angsuran lebih dari sekali dalam sebulan. Tabel buatanmu hanya menyediakan satu baris per bulan.') +
        receipt('Tagihan satu kalimat yang terlewat', 'Kesalahannya satu. Yang mahal adalah jumlah bagian yang sudah mempercayainya.', 'Dibongkar bersama-sama',
          ['Tabel angsuran', 'dirancang ulang'], ['Enam fungsi server', 'diperiksa lagi'], ['Dua layar', 'diubah'], ['Laporan', 'dihitung dari awal']) +
        p('Satu pembayaran yang dicoba pada pekan pertama akan membuka masalah ini dalam beberapa menit. Karena semua dikerjakan sekaligus, kesalahannya pun ikut dikerjakan sekaligus.',
          'Bandingkan dengan keadaan sebaliknya: satu bagian selesai penuh, lima bagian belum disentuh. Rata-ratanya jauh lebih rendah, dan manajer koperasi sudah punya sesuatu untuk dipakai dan dibantah.') },
      { id: 'pertama', title: 'Satu layar, satu angka', body:
        p('Keesokan harinya kamu mengganti pertanyaan. Kalau manajer koperasi datang lagi besok pagi, satu hal apa yang paling ingin ia lihat? Jawabannya cepat: sisa pinjaman seorang anggota. Itu yang paling sering ditanyakan di loket.',
          'Kamu membuatnya sebelum makan siang. Ketik nama, muncul angka. Data pinjamannya kamu masukkan sendiri. Tidak ada pengajuan, tidak ada persetujuan, tidak ada laporan. Terus terang, kamu agak malu menunjukkannya.',
          'Ia mengetik nama anggota yang ia kenal, dan angkanya muncul: pinjaman Rp1.200.000, sudah dibayar Rp300.000, sisa Rp900.000. Ia mengangguk, lalu keningnya berkerut. “Beliau bayarnya dua kali bulan lalu. Yang mana yang kelihatan?”',
          'Pertanyaan yang tiga pekan tidak pernah sampai kepadamu muncul pada menit kedua. Orang sulit mengomentari rencana yang harus dibayangkan. Beri mereka satu layar berisi hal yang dikenal, dan ingatannya langsung bekerja.') },
      { id: 'hasil', title: 'Memutar arah pisau', body:
        p('Sekarang kamu menulis ulang tiket raksasa itu. Tabel, server, dan layar tidak lagi menjadi garis potongnya. Setiap potongan harus menjawab satu pertanyaan: setelah ini jadi, siapa bisa melakukan apa?') +
        vs('Tiket yang sama, dua arah potong', 'Menurut lapisan', 'Menurut hasil',
          ['Semua tabel', 'Petugas bisa melihat sisa satu pinjaman'], ['Semua fungsi server', 'Petugas bisa mencatat satu pembayaran'], ['Semua layar', 'Pengurus bisa menyetujui satu pengajuan'], ['Dicoba di akhir', 'Dicoba setiap beberapa hari']) +
        p('Ada harganya. Tabel angsuran berubah dua kali. Layar pembayaran dibongkar sedikit ketika tunggakan masuk. Beberapa hari pekerjaanmu terasa tidak elegan, dan perasaan itu wajar.',
          'Sebagai gantinya, manajer koperasi mencoba sesuatu setiap dua atau tiga hari. Pada potongan ketiga ia membaca daftar sisanya dan berkata bahwa laporan bulanan bisa menunggu, sebab pengurus masih memakai formulir kertas sampai tutup buku. Satu potongan hilang sebelum satu baris kode pun ditulis.',
          'Kejadian semacam itu hanya mungkin karena daftarnya bisa ia baca. “Buat API laporan” akan lolos begitu saja, sedangkan “pengurus bisa mencetak laporan bulanan” langsung mengingatkannya pada formulir kertas di laci.') },
      { id: 'sehari', title: 'Ukuran yang nyaris membosankan', body:
        p('Tinggal satu hal: seberapa kecil? Kamu memakai tiga pertanyaan sebelum menyentuh tiket mana pun.') +
        ol('Bisakah selesai dalam satu hari kerja biasa, termasuk rapat dan gangguannya?',
          'Bisakah seseorang mencobanya setelah jadi?',
          'Bisakah hasilnya dijelaskan dalam satu kalimat tanpa kata “dan”?') +
        p('“Petugas bisa mencatat dan mencetak pembayaran” gagal di pertanyaan ketiga. Di balik tiga huruf itu ada mesin cetak loket yang belum pernah kamu lihat. Jadilah dua tiket.',
          'Tidak semua pekerjaan cocok dengan ukuran ini. Mencari tahu apakah sesuatu mungkin dilakukan lebih baik diberi batas waktu. Perubahan data yang harus serentak perlu dirancang utuh. Dan ketika menulis tiketnya lebih lama daripada mengerjakannya, letakkan pisaunya.') },
      { id: 'mulai', title: 'Mulai dari yang paling mirip papanmu', body:
        table(['Kalau yang kamu alami...', 'Mulai dari gagasan'],
          ['Laporanmu berisi persen yang terus naik pelan', '1. Tiket yang diam'],
          ['Kamu sering berkata “sekalian saja”', '2. Sekaligus'],
          ['Semua bagian berjalan, tidak ada yang utuh', '3. Semua hampir jadi'],
          ['Pemakai baru melihat hasil di akhir', '4. Potongan pertama'],
          ['Judul tiketmu hanya dimengerti sesama pembuat kode', '5. Potong menurut hasil'],
          ['Tugas satu hari selalu menjadi empat hari', '6. Seukuran satu hari']) +
        p('Pada sore pertama itu, tiketmu yang pindah kolom kecil sekali: satu layar, satu angka. Rekanmu bertepuk tangan setengah bercanda. Biarkan. Tiga pekan tanpa gerakan baru saja berakhir oleh pekerjaan yang selesai sebelum makan siang.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w07-38-papan-potong-tiket-kebesaran',
    title: 'Papan Potong untuk Tiket yang Kebesaran',
    excerpt: 'Ringkasan satu halaman: enam gagasan memecah tugas, pertolongan pertama untuk tiket yang macet, dan daftar periksa sebelum serta sesudah memotong.',
    tags: ['Ringkasan', 'Pemecahan tugas'],
    lead: 'Halaman ini untuk hari ketika kamu membuka papan tugas, melihat satu kartu yang sudah terlalu lama di sana, dan tidak tahu harus mulai dari mana.',
    sections: [
      { id: 'jejak', title: 'Apa yang berubah pada tiket koperasi', body:
        p('Contoh di rangkaian ini adalah tiket “Modul Pinjaman” milik sebuah koperasi, yang tiga pekan tidak bergerak. Pekerjaannya tetap sama, dengan orang yang sama. Yang berganti hanya bentuk kartunya, dan sejak itu ada orang yang bisa ikut bicara.') +
        fig('Dari satu kartu ke hasil yang berurutan', 'Kotak yang disorot muncul lebih dulu karena paling sering dicari di loket.',
          row(node('Modul Pinjaman', 'Tiga pekan diam'), arr('dipotong'), node('Lihat sisa pinjaman', 'Setengah hari', true), arr(), node('Catat pembayaran', 'Boleh dua kali sebulan'), arr(), node('Laporan bulanan', 'Ditunda pemintanya'))) +
        p('Dua kabar terpenting datang dari luar kepala pembuatnya: anggota boleh membayar dua kali sebulan, dan laporan belum diperlukan. Keduanya keluar setelah ada sesuatu yang bisa disentuh.',
          'Ongkosnya tetap ada. Tabel diubah lebih dari sekali dan satu layar dibongkar sedikit. Semua itu terjadi ketika baru sedikit bagian yang bergantung padanya, sehingga perbaikannya selesai dalam hitungan jam.') },
      { id: 'enam', title: 'Enam gagasan, enam pegangan', body:
        table(['Gagasan', 'Yang perlu diingat', 'Kalimat siap pakai'],
          ['Tiket yang diam', 'Persen tidak bisa diperiksa', '“Dua dari enam bagian sudah bisa dicoba.”'],
          ['Sekaligus', 'Hemat selama semua dugaan benar', '“Dugaan mana yang belum kita periksa?”'],
          ['Hampir jadi', 'Satu yang utuh mengalahkan banyak yang separuh', '“Kita sambungkan yang ini dulu.”'],
          ['Potongan pertama', 'Orang ingat saat memegang sesuatu', '“Coba cari satu nama yang kamu kenal.”'],
          ['Menurut hasil', 'Setiap potongan punya pemakai', '“Setelah ini, siapa bisa apa?”'],
          ['Satu hari', 'Terlalu kecil juga merepotkan', '“Setengah hari mencari tahu, lalu kita putuskan.”']) },
      { id: 'darurat', title: 'Pertolongan pertama untuk tiket macet', body:
        p('Sisihkan setengah jam untuk memilah, lalu lakukan ini berurutan:') +
        ol('Tulis semua yang dijanjikan tiket itu, satu baris satu hal.',
          'Tandai yang sudah tersambung dari layar sampai data. Kalau kosong, jangan panik, itu titik mulaimu.',
          'Tanyakan ke orang yang menunggu: “Kalau besok cuma satu bagian yang jadi, kamu mau yang mana?”',
          'Tulis jawabannya dengan pola “[siapa] bisa [melakukan apa]”.',
          'Pindahkan sisanya ke kartu lain. Setelah setengah jam itu, kerjakan yang satu ini sampai bisa dicoba.') +
        p('Sertakan kabar pendek supaya perubahan bentuknya tidak mengejutkan siapa pun:') +
        quote('“Tiket [nama] kupecah menjadi [jumlah] bagian. Besok yang bisa dicoba: [hasil pertama]. Bagian lain ada di papan, urutannya boleh diubah.”') },
      { id: 'periksa', title: 'Daftar periksa', body:
        checks('Sebelum mulai mengerjakan',
          'Hasilnya satu kalimat, dan pelakunya orang.',
          'Muat dalam satu hari kerja biasa, lengkap dengan rapatnya.',
          'Kata “dan” sudah diuji: kalau separuhnya berguna, dibelah.',
          'Ada orang yang akan mencobanya, dan ia tahu kapan.',
          'Bagian yang belum ada tertulis di tiketnya.') +
        checks('Sesudah satu potongan jadi',
          'Dicoba dengan data yang dikenali pemakainya, tanpa data pribadi yang tidak perlu.',
          'Kalimat “tapi” dari pemakai sudah dicatat utuh.',
          'Perubahan data disimpan sebagai skrip.',
          'Sudah ditanya: mana dari sisanya yang ternyata tidak perlu?') },
      { id: 'cermin', title: 'Membaca keadaan papanmu', body:
        ul(b('Kartunya sedikit dan lama diam.') + ' Isinya kebanyakan. Mulai dari pertolongan pertama di atas.',
          b('Kartunya banyak dan cepat pindah, tetapi belum ada yang bisa dipakai.') + ' Potonganmu mengikuti bagian kode, atau terlalu halus. Cari satu kalimat hasil yang bisa menaungi beberapa kartu.',
          b('Setiap potongan bisa dicoba, tetapi taksirannya selalu lewat.') + ' Catat apa yang membuatnya melar. Setelah beberapa catatan, biasanya ada satu sebab yang berulang.',
          b('Tidak ada yang mau mencoba.') + ' Bisa jadi waktunya sulit, bisa jadi yang kamu buat jarang mereka butuhkan. Tanyakan yang kedua dengan berani.') +
        p('Beberapa pekerjaan akan tetap berada di luar semua ini: gangguan yang harus segera ditangani, perubahan data yang wajib serentak, perawatan yang hasilnya tidak terlihat. Tulis apa adanya dan jangan dipaksa memakai pola.') },
      { id: 'besok', title: 'Satu kartu besok pagi', body:
        p('Pilih satu saja. Kartu yang paling tua, atau yang paling sering kamu hindari. Potong satu bagian yang paling ditunggu, dan serahkan sebelum sore.',
          'Kalau sorenya belum jadi, jangan menambah jam. Tulis apa yang membuatnya lebih besar dari dugaan, lalu potong lagi di tempat itu. Catatan pendek tersebut akan membuat ukuran lusa lebih tepat.',
          'Kemungkinan besar tidak ada yang merayakannya. Orang yang menunggu akan duduk, mencoba, lalu berkata, “Tapi…” Siapkan pulpenmu. Kartu berikutnya baru saja mulai ditulis.') },
    ],
  },
];
