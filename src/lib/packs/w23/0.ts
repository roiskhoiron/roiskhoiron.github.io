import { p, ul, ol, b, table, vs, checks, story, fig, node, arr, row, halve, iceberg } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w23-prolog-hari-kedua-mempersempit',
    title: 'Hari Kedua Mencari Bug: Saatnya Mempersempit',
    excerpt: 'Tebakan pertama meleset, selisih seribu rupiah masih ada. Prolog tentang berhenti menambah dugaan dan mulai membuang separuh masalah setiap kali.',
    tags: ['Debugging', 'Pemecahan masalah'],
    lead: 'Hari pertama biasanya habis untuk satu dugaan yang terasa pasti. Hari kedua dimulai ketika dugaan itu gugur dan kamu harus memilih: menebak lagi, atau mengubah cara mencari.',
    sections: [
      { id: 'pagi', title: 'Seribu rupiah yang masih hilang', body:
        p('Pemilik toko kelontong mencatat penjualan hari Sabtu di buku tulisnya: 2.347.000. Laporan di aplikasi yang kamu rawat berkata 2.346.000. Uangnya kecil. Kepercayaannya yang besar, sebab kalau hari Sabtu bisa salah, hari lain juga bisa.',
          'Kemarin kamu yakin sebabnya pembulatan diskon. Kamu menghabiskan sehari untuk membuktikannya, dan ternyata keliru. Pagi ini kamu datang dengan perasaan yang mungkin kamu kenal: sudah bekerja keras, belum tahu apa-apa.',
          'Tulisan ini mengikuti hari kedua itu dari pagi sampai sore. Ada enam gagasan yang muncul berurutan. Tiga yang pertama adalah jalan memutar yang hampir semua orang tempuh. Tiga sisanya menunjukkan apa yang terjadi setelah pertanyaannya diganti.') +
        story('Peta hari kedua', 'Enam gagasan, satu selisih seribu rupiah.',
          { at: '1', title: 'Papan penuh dugaan', text: 'Empat belas kemungkinan, belum satu pun gugur.' },
          { at: '2', title: 'Baca semua kode', text: 'Banyak yang aneh, tidak ada yang menjelaskan.', mood: 'down' },
          { at: '3', title: 'Log di mana-mana', text: 'Ribuan baris jujur tanpa jawaban.', mood: 'down' },
          { at: '4', title: 'Belah dua', text: 'Satu titik tengah, satu jawaban pendek.', tag: 'titik balik', mood: 'up' },
          { at: '5', title: 'Belah riwayat', text: 'Dari 64 commit menjadi satu.', mood: 'up' },
          { at: '6', title: 'Di sebelah mana?', text: 'Pertanyaan yang bisa dibawa ke mana saja.' }) },
      { id: 'papan', title: 'Papan yang penuh dan tidak bergerak', body:
        p('Langkah pertamamu masuk akal. Kamu mengambil spidol dan menulis semua yang mungkin: struk tidak terkirim, struk gagal disimpan, retur dihitung dua kali, rumus salah, tampilan salah, laporan lama tersimpan di HP. Setelah setengah jam ada empat belas baris.',
          'Menulisnya melegakan. Kepala menjadi longgar, dan rekanmu bisa ikut melihat. Lalu ia bertanya, “Kamu mau periksa semuanya?” Kamu melihat jam. Kalau setiap baris butuh satu jam, dua hari habis, itu pun dengan harapan bahwa penyebab aslinya memang tertulis di sana.',
          'Mengurutkan dari yang paling mungkin tidak banyak menolong. Urutan itu berasal dari perasaan yang kemarin menunjuk pembulatan diskon. Yang kamu butuhkan adalah pemeriksaan yang mencoret banyak baris sekaligus, apa pun jawabannya. Pada titik ini kamu belum tahu bentuknya, jadi kamu mendengarkan saran orang lain.',
          'Tidak ada yang bodoh di sini. Kebanyakan orang memang memperlakukan bug seperti teka-teki: kumpulkan petunjuk, pikirkan pelakunya, buktikan. Cara itu menyenangkan ketika berhasil, dan diam-diam mahal ketika tidak.') },
      { id: 'baca', title: 'Dua jalan rajin yang membuat lelah', body:
        p('“Baca semua kodenya saja. Nanti juga kelihatan yang aneh.” Kamu membuat teh dan mulai dari berkas pertama. Sejam kemudian sebelas berkas lewat. Ada nama yang membingungkan, komentar basi, fungsi yang tidak dipakai siapa pun. Semuanya aneh, dan tidak satu pun menghilangkan seribu rupiah.',
          'Di berkas kedua belas kamu mengangguk pada sebuah fungsi hanya karena namanya terdengar benar. Kode memang bercerita tentang apa yang seharusnya terjadi. Yang kamu cari adalah apa yang sungguh terjadi hari Sabtu, di satu toko, dengan data tertentu.',
          'Maka kamu berganti cara dan membiarkan program yang bercerita. Log dipasang di setiap langkah. Ribuan baris mengalir. Kamu mencari angka 1.000 dan mendapat ratusan hasil, karena banyak barang di toko itu memang seharga seribu. Kamu mencari kata “error” dan tidak mendapat apa pun.') +
        iceberg('Yang tampak dan yang terjadi', 'Kesibukan mudah dilihat, berkurangnya kemungkinan tidak.', 'Seharian membaca dan menggulir layar',
          'Belum ada satu dugaan pun yang gugur', 'Belum ada nilai pembanding di setiap langkah', 'Belum ada pertanyaan yang bisa dijawab program') +
        p('Kode dan log sama-sama jujur. Keduanya hanya menjawab kalau ditanya, dan sejauh ini kamu belum mengajukan pertanyaan yang cukup kecil.') },
      { id: 'belah', title: 'Satu garis di tengah papan', body:
        p('Kamu kembali ke papan dan kali ini menggambar perjalanan uang itu. Enam kotak berjajar. Di ujung kiri, buku tulis dan struk berkata 2.347.000. Di ujung kanan, layar berkata 2.346.000. Di antara keduanya ada satu tempat saat angkanya berubah.') +
        fig('Perjalanan uang hari Sabtu', 'Kotak yang disorot diperiksa lebih dulu karena letaknya di tengah dan isinya bisa dilihat.',
          row(node('Struk', 'di HP'), arr(), node('Kiriman', 'ke server'), arr(), node('Data tersimpan', 'jumlahnya berapa?', true)),
          row(node('Hitungan laporan', 'di server'), arr(), node('Kiriman balik', 'ke HP'), arr(), node('Layar', 'yang dibaca pemilik'))) +
        p('Pertanyaannya mengecil: di kotak tengah, angkanya masih benar atau sudah salah? Kamu menjumlahkan sendiri semua struk Sabtu dari data yang tersimpan, dengan perintah terpisah dari kode laporan. Hasilnya 2.347.000. Benar.',
          'Satu angka itu mencoret semua dugaan di sisi kiri, termasuk yang belum sempat kamu tulis. Lalu kamu mengulang di sisi kanan. Apa yang dikirim server ke HP? 2.346.000. Sudah salah sebelum sampai di layar, jadi tampilan dan laporan lama ikut gugur.') +
        halve('Kotak yang masih mungkin', 'Dua pertanyaan, dan tidak ada dugaan yang perlu diurutkan.',
          [6, 'Semua kotak masih dicurigai'], [3, 'Data tersimpan benar'], [1, 'Kiriman balik sudah salah']) +
        p('Yang tersisa hanya tempat server menghitung laporan. Kemarin sehari penuh menghasilkan satu dugaan yang keliru. Pagi ini, dua pertanyaan pendek menghasilkan sebuah alamat.',
          'Perhatikan juga apa yang tidak kamu lakukan. Kamu tidak membuka kode sinkronisasi, tidak memeriksa retur, tidak mencurigai jaringan toko. Semua itu gugur karena satu jumlah yang cocok, dan kamu punya angkanya sebagai bukti kalau ada yang bertanya.') },
      { id: 'riwayat', title: 'Pertanyaan yang sama, untuk waktu', body:
        p('Ada petunjuk lain yang bisa ditarik. Dengan data yang sama, versi dua minggu lalu menghasilkan angka yang benar. Berarti selain satu tempat, ada juga satu saat ketika benar berubah menjadi salah. Di antara kedua versi itu ada 64 commit.',
          b('git bisect') + ' memilihkan commit di tengah, kamu menguji, lalu menjawab baik atau buruk. Enam puluh empat menjadi tiga puluh dua, enam belas, delapan. Di atas kertas hanya enam langkah. Kenyataannya lebih berantakan: setiap langkah menuntut aplikasi dibangun ulang, dan satu commit tidak bisa dijalankan sehingga harus dilewati. Dua setengah jam habis.',
          'Menjelang sore muncul satu nama: “Pindahkan hitungan total harian dari HP ke server.” Isinya empat belas berkas. Pembuatnya kamu sendiri.',
          'Rasanya campur aduk, dan itu wajar. Dua hal membantu di saat seperti ini. Pertama, commit yang ketemu menjawab kapan dan di mana, sementara “kenapa” masih harus dicari di dalamnya. Kedua, namamu di sana hanya berarti kamu yang mengerjakan bagian itu. Bisa jadi perubahanmu sekadar membuka anggapan lama yang belum pernah diuji.') },
      { id: 'pulang', title: 'Yang kamu bawa pulang sore itu', body:
        p('Bugnya belum beres. Papan itu tetap terlihat sangat berbeda dari tadi pagi: hampir semua dugaan tercoret dan satu kotak dilingkari. Sebagian besar tidak pernah kamu periksa sendiri-sendiri.',
          'Yang mengubah hari itu adalah pergantian pertanyaan. “Kenapa” membuat daftar tumbuh. “Di sebelah mana” membuatnya menyusut, dan bisa diajukan bahkan sebelum kamu mengerti apa pun tentang penyebabnya.',
          'Cara ini punya batas. Kalau pesan error sudah menunjuk nama berkas dan baris, buka saja baris itu. Kalau bugnya kadang muncul kadang tidak, jawaban “benar” belum tentu bisa dipercaya, jadi buat dulu ia muncul setiap kali. Dan kalau dugaanmu hanya dua dan murah diperiksa, periksa keduanya tanpa menggambar apa pun.') +
        table(['Kalau kamu sedang...', 'Mulai dari gagasan'],
          ['Menatap daftar dugaan yang terus memanjang', '1. Papan penuh dugaan'],
          ['Membaca berkas demi berkas tanpa ingat isinya', '2. Baca semua kode'],
          ['Tenggelam di keluaran program', '3. Log di mana-mana'],
          ['Tahu nilai yang benar dan yang salah', '4. Belah dua'],
          ['Yakin bahwa versi lama masih benar', '5. Belah riwayat'],
          ['Ingin kebiasaan yang berlaku umum', '6. Di sebelah mana?']) +
        p('Sebelum melanjutkan, ingat satu bug yang sedang atau baru saja menahanmu. Sampai titik mana kamu yakin datanya masih benar, dan apa buktinya? Kalau kamu bisa menyebut satu titik lengkap dengan angkanya, kamu sudah mulai mempersempit.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w23-38-dari-empat-belas-menjadi-satu',
    title: 'Dari Empat Belas Dugaan Menjadi Satu Lingkaran',
    excerpt: 'Ringkasan satu halaman untuk hari ketika bug tidak mau ketemu: enam gagasan, kalimat pengganti, dan daftar periksa sebelum, selama, dan sesudahnya.',
    tags: ['Ringkasan', 'Debugging'],
    lead: 'Halaman ini dibuat untuk dibuka saat kamu sudah lelah menebak. Baca bagian yang cocok saja, lalu kembali ke bugmu dengan satu pertanyaan kecil.',
    sections: [
      { id: 'jejak', title: 'Apa yang sebenarnya berubah', body:
        p('Pagi hari kedua dimulai dengan empat belas dugaan tentang selisih seribu rupiah. Sorenya tinggal satu kotak yang dilingkari. Di antaranya ada jam-jam rajin yang tidak mengurangi apa pun, lalu dua pertanyaan yang menghapus hampir semuanya.') +
        vs('Hari yang sama, sebelum dan sesudah siang', 'Menambah bacaan', 'Mengurangi kemungkinan',
          ['Mengurutkan dugaan', 'Mencari titik yang memisahkan dugaan'],
          ['Membaca semua berkas', 'Membaca satu bagian yang terbukti salah'],
          ['Log di setiap langkah', 'Log untuk satu pertanyaan'],
          ['“Kenapa selisih?”', '“Di sini masih benar?”']) +
        p('Kolom kiri tidak sepenuhnya sia-sia. Membaca dan mencatat tetap diperlukan. Keduanya hanya bekerja lebih baik setelah ruangnya sempit. Kalau hari ini kamu berada di kolom kiri sejak pagi, kamu tidak perlu menyesalinya. Cukup berpindah kolom sekarang.') },
      { id: 'enam', title: 'Enam gagasan dan kalimat penggantinya', body:
        table(['Gagasan', 'Yang perlu diingat', 'Kalimat untuk dirimu'],
          ['Papan dugaan', 'Daftar panjang belum menjadi rencana.', '“Pemeriksaan mana yang mencoret paling banyak?”'],
          ['Baca kode', 'Kode menceritakan niat.', '“Pertanyaanku untuk berkas ini apa?”'],
          ['Log', 'Log menjawab kalau ditanya.', '“Kalau baris ini muncul, aku akan berbuat apa?”'],
          ['Belah dua', 'Satu jawaban menggugurkan satu sisi.', '“Di tengah, masih benar atau sudah salah?”'],
          ['Belah riwayat', 'Commit yang ketemu baru menjawab kapan.', '“Versi mana yang terakhir terbukti benar?”'],
          ['Di sebelah mana', 'Tempat dulu, sebab menyusul.', '“Belum tahu kenapa, tetapi sudah tahu sampai mana.”']) },
      { id: 'periksa', title: 'Daftar periksa untuk bug berikutnya', body:
        checks('Sebelum mencari',
          'Bugnya muncul setiap kali dengan langkah yang kutulis.',
          'Aku tahu nilai yang benar dan nilai yang salah untuk satu kasus tertentu.',
          'Tidak ada pesan error yang sudah menunjuk satu baris.',
          'Jalur datanya tergambar dalam paling banyak delapan kotak.') +
        checks('Selama mencari',
          'Kasus yang sama kupakai di setiap titik.',
          'Cara melihatku terpisah dari kode yang kucurigai.',
          'Setiap coretan punya angka sebagai bukti.',
          'Aku berhenti membaca saat batas waktunya habis dan pertanyaannya belum terjawab.') +
        checks('Sebelum menutup hari',
          'Log sementara sudah dihapus, git bisect reset sudah dijalankan.',
          'Catatanku memuat bagian yang gugur dan bagian yang tersisa.',
          'Pertanyaan untuk besok muat dalam satu kalimat.',
          'Orang yang menunggu sudah dikabari.') },
      { id: 'macet', title: 'Kalau tetap macet', body:
        p('Ada saatnya semua kotak tampak benar dan hasil akhirnya tetap salah. Biasanya salah satu dari ini yang terjadi:') +
        ul(b('Gambarnya kurang satu kotak.') + ' Ada tempat yang ikut mengubah data dan belum kamu ketahui, misalnya tugas terjadwal di malam hari.',
          b('Kasusnya tertukar.') + ' Titik pertama memakai data asli, titik kedua memakai data uji.',
          b('Pembandingnya keliru.') + ' Angka yang kamu anggap benar ternyata perlu dihitung ulang bersama orang yang memahami aturannya.',
          b('Ada satu bagian yang kamu lewati.') + ' Kamu menandainya “pasti aman” tanpa melihat nilainya.') +
        p('Yang terakhir paling sering tidak disadari. Baca lagi papanmu dan cari coretan yang tidak punya angka di sampingnya. Kalau ada, mulai dari sana, walaupun rasanya tidak mungkin.',
          'Kalau setelah itu masih buntu, ajak satu orang yang belum mengikuti kasusnya. Minta ia membaca gambarmu dari kiri ke kanan dan bertanya “kamu tahu dari mana?” di setiap kotak. Pertanyaan sesederhana itu sering menemukan kotak yang selama ini hanya kamu percayai.') },
      { id: 'jujur', title: 'Tiga pertanyaan untuk menutup', body:
        ol('Dari enam gagasan tadi, mana yang paling sering kamu lewati ketika terburu-buru? Itu yang perlu ditempel di dekat layarmu.',
          'Pada bug terakhirmu, berapa jam terpakai untuk menambah bacaan, dan berapa untuk mengurangi kemungkinan? Perkiraan kasar sudah cukup.',
          'Kalau bug datang malam ini, titik tengah fitur mana yang bisa kamu lihat dalam sepuluh menit?') +
        p('Kalau pertanyaan terakhir membuatmu diam, kamu sudah punya pekerjaan kecil untuk besok. Pilih satu fitur, gambar jalurnya, lalu pastikan isi kotak tengahnya bisa dibuka tanpa bantuan siapa pun.') },
      { id: 'sisa', title: 'Bagian yang belum selesai', body:
        p('Mempersempit memberimu alamat. Di dalam alamat itu masih ada kode yang harus dipahami, dan sering kali kode itu tampak sangat wajar. Kamu mungkin membacanya beberapa kali dan tetap merasa tidak ada yang salah.',
          'Saat itu terjadi, tulis semua hal yang kamu anggap benar tentang bagian tersebut: satuannya, urutannya, jamnya, siapa yang memanggilnya. Lalu periksa satu per satu, mulai dari yang paling terasa tidak perlu diperiksa. Ruangnya kecil sekarang, jadi kamu mampu melakukannya.') },
    ],
  },
];
