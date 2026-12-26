import { p, ul, ol, b, table, fig, node, arr, row, story, vs, checks, chat, quote, screens } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w12-prolog-sehari-setelah-rilis',
    title: 'Sehari Setelah Rilis',
    excerpt: 'Angka unduhan naik dua, dan seseorang bertanya siapa dua orang itu. Prolog tentang membaca angka, ulasan yang dihindari, dan memilih satu hal setelah rilis.',
    tags: ['Rilis', 'Metrik'],
    lead: 'Aplikasimu terbit kemarin sore. Tidak ada lagi tenggat, tidak ada lagi yang harus dikejar. Anehnya, sejak bangun tidur kamu belum bisa melepaskan HP.',
    sections: [
      { id: 'meja', title: 'Dua orang itu siapa?', body:
        p('Kamu sarapan dengan laptop terbuka di antara piring dan gelas. Aplikasi resep masakan yang kamu bangun selama empat bulan akhirnya bisa diunduh siapa saja. Dasbor menunjukkan 212. Kamu menyuap nasi, menekan segarkan. 214.') +
        chat('Di meja makan', 'Ada puluhan angka di layar itu. Tidak satu pun bisa menjawab pertanyaannya.',
          { who: 'Kamu', text: 'Naik dua!', me: true },
          { who: 'Ibu', text: 'Dua orang itu siapa?' },
          { who: 'Kamu', text: '...', me: true }) +
        p('Di tab lain ada pesan penguji yang belum dibalas, dan catatan tentang foto resep yang terpotong. Keduanya menunggu sampai malam. Kamu menekan segarkan puluhan kali hari itu, dan perasaanmu naik turun mengikuti angkanya.',
          'Tulisan ini mengikuti hari-hari sesudahnya. Di sepanjang jalan ada enam gagasan, dan masing-masing dibahas lebih dalam di artikel lanjutannya.') +
        story('Peta perjalanan', 'Enam gagasan, satu rilis. Baca prolog ini dulu, lalu masuk ke bagian yang paling dekat dengan harimu.',
          { at: '1', title: 'Menyegarkan dasbor', text: 'Angka yang mengubah perasaan, tanpa mengubah tindakan.' },
          { at: '2', title: '“Unduhannya naik”', text: 'Mengunduh belum berarti terbantu.', mood: 'down' },
          { at: '3', title: 'Datang dan kembali', text: 'Total menutupi orang yang pergi.', mood: 'down' },
          { at: '4', title: 'Bintang dua yang jujur', text: 'Kejadian lebih berguna daripada pujian.' },
          { at: '5', title: 'Satu angka, satu masukan', text: 'Memilih, dan membayar harganya.', mood: 'up' },
          { at: '6', title: 'Rencana pekan pertama', text: 'Ditulis sebelum tombol ditekan.', mood: 'up' }) },
      { id: 'dasbor', title: 'Mencari perasaan, menyebutnya informasi', body:
        p('Ada satu pertanyaan yang membongkar kebiasaan ini: kalau angkanya naik, apa yang akan kamu lakukan? Kalau turun? Untuk 212 yang menjadi 214, jawabannya sama saja. Kamu akan menekan segarkan lagi.',
          'Itu manusiawi, dan di hari pertama boleh dinikmati. Hanya saja, sebut dengan namanya. Itu istirahat. Pekerjaannya ada di pesan yang belum dibalas. Untuk kerusakan dan pembayaran yang gagal, pasang peringatan supaya sistem yang memanggilmu. Untuk pertumbuhan, sekali sehari pada jam yang sama sudah cukup. Polanya justru lebih mudah terlihat dari agak jauh, dan sisa harimu kembali menjadi milik orang-orang yang sudah mengirim pesan. Penguji yang menunggu balasan itu, misalnya, adalah satu dari sedikit orang di dasbor yang namanya kamu ketahui.') },
      { id: 'kulkas', title: 'Grafik di pintu kulkas', body:
        p('Hari berikutnya grafiknya menanjak indah. Kamu mencetaknya dan menempelkannya di kulkas. Di grup, kamu dan rekanmu sudah menggambar fitur berikutnya: video memasak. Biaya penyimpanannya dihitung, tugasnya dibagi.',
          'Lalu datang pertanyaan kedua dari orang yang sama, sambil menggeser magnet supaya daftar belanja kelihatan lagi: “Mereka jadi masak?”',
          'Aplikasi itu dibuat supaya orang memasak di rumah. Grafik di kulkas hanya mencatat bahwa orang pernah menekan tombol unduh. Mungkin karena penasaran, mungkin karena bosan di antrean. Unduhan adalah janji. Hasilnya baru terjadi di atas kompor, dan kamu belum mencatat apa pun tentang itu.') +
        fig('Jarak yang belum diukur', 'Grafik di kulkas berhenti di kotak pertama. Tujuan aplikasinya ada di kotak ketiga.',
          row(node('Mengunduh', 'Tercatat dan menanjak'), arr('?'), node('Membuka resep', 'Mulai terlihat'), arr('?'), node('Jadi memasak', 'Alasan aplikasi ini dibuat', true))) },
      { id: 'ember', title: 'Sembilan dari seratus', body:
        p('Hari kelima kamu membuka laporan yang belum pernah kamu lihat. Kamu mengambil seratus pengguna pertama dan mengikuti jejaknya. Hari pertama hampir semuanya membuka resep. Hari kedua tinggal belasan. Hari keempat, sembilan.',
          'Grafik di kulkas tetap naik karena orang baru terus berdatangan dan menutupi yang pergi. Seperti ember bocor di bawah keran yang deras, permukaan airnya tampak baik-baik saja.',
          'Apakah sembilan itu buruk? Kamu tidak tahu. Orang memang tidak memasak resep baru setiap hari, jadi ukuran harian mungkin tidak adil. Kamu juga tidak pernah menentukan berapa kali seseorang seharusnya kembali. Tidak ada garis untuk membandingkan, dan angkanya tidak bercerita kenapa sembilan puluh satu orang lainnya berhenti.') +
        p('Yang bisa kamu lakukan hanyalah mengikuti kelompok berikutnya dengan cara yang sama, dengan batas waktu yang lebih masuk akal untuk urusan dapur. Kira-kira sepekan, sebab banyak orang mencoba resep baru saat libur. Setelah itu kamu punya dua kelompok untuk dibandingkan. Sebabnya harus dicari di tempat lain.') },
      { id: 'kunyit', title: 'Jari yang kuning', body:
        p('Alasannya ternyata sudah ditulis seseorang. Ada empat belas ulasan. Tiga belas bintang lima, hampir semuanya dari sepupu, teman, dan tetangga. Satu bintang dua dari orang asing, yang sejak kemarin sengaja tidak kamu buka.') +
        quote('“Resepnya enak, sotonya jadi. Tapi layar HP mati terus waktu saya masak. Tangan penuh kunyit, harus cuci tangan dulu buat nyalain. Tiga kali begitu saya pakai buku saja.”') +
        p('Kamu mengeluarkan bahan soto, membuka aplikasimu sendiri, dan mulai mengulek. Di langkah ketiga layarnya gelap. Kamu menatap jarimu yang kuning.',
          'Selama empat bulan kamu mengujinya di meja kerja dengan tangan bersih, menggeser layar setiap beberapa detik. Layarnya tidak pernah sempat mati. Tiga belas pujian membuatmu senang dan tidak memberi pekerjaan. Satu orang yang kesal memberi tahu persis di langkah mana ia menyerah, dan bahwa penggantinya adalah buku.') +
        screens('Aplikasi yang sama, tiga tempat', 'Tidak ada kerusakan di catatan. Masalahnya hanya muncul di dapur.',
          { name: 'Di meja kerja', state: 'ok', text: 'Langkah 3: ulek bumbu' },
          { name: 'Di dapur', state: 'empty', text: 'Layar gelap' },
          { name: 'Setelah tiga kali', state: 'error', text: 'Pakai buku saja' }) },
      { id: 'pilih', title: 'Di balik grafik', body:
        p('Pagi berikutnya kamu mencopot grafik itu dan membalik kertasnya. Di sisi yang kosong kamu menulis satu angka: berapa orang yang membuka resep lagi pada hari lain dalam tujuh hari. Di bawahnya satu masukan: layar mati saat memasak.',
          'Rekanmu bertanya, “Videonya gimana? Aku udah ngerjain separuh.” Ditunda. Dua malam kerjanya masuk laci, dan ia berhak kesal. Memilih selalu mengenai seseorang, jadi sebutkan harganya dengan jujur.',
          'Perbaikannya pun punya harga. Layar yang terus menyala menguras baterai, terutama kalau orang lupa menutup aplikasinya. Jalan tengahnya adalah halaman khusus memasak: hurufnya besar, layar dijaga menyala hanya di sana, lalu kembali normal setelah lama tidak disentuh.') +
        vs('Pekan yang sama, dua cara', 'Mengikuti keramaian', 'Memilih satu pasang',
          ['Melihat unduhan tiap lima menit', 'Melihat yang kembali, pukul sembilan'],
          ['Menambah video', 'Menjaga layar tetap menyala'],
          ['Membalas pujian', 'Membalas orang yang kesal'],
          ['Menebak sebab orang pergi', 'Memasak soto sendiri']) +
        p('Dua minggu kemudian, dari seratus orang baru, tujuh belas kembali. Mungkin karena layarnya. Mungkin juga karena sedang musim liburan. Tulis kedua kemungkinan itu di samping angkanya. Bintang duanya sendiri tidak pernah berubah, dan itu tidak apa-apa.') },
      { id: 'rencana', title: 'Baris kelima', body:
        p('Untuk rilis berikutnya kamu menulis rencana sebelum menekan tombol, selagi masih tenang:') +
        ol('Satu angka yang menjawab apakah aplikasinya berguna, beserta berapa yang diharapkan.',
          'Satu jam tetap untuk melihatnya.',
          'Satu masukan yang dikerjakan, dari orang yang benar-benar memakainya.',
          'Tidak ada fitur besar selama tujuh hari.') +
        p('Kamu menempelkannya di kulkas. Paginya ada baris kelima, ditulis dengan pulpen oleh orang yang sejak awal bertanya: “masak pakai aplikasinya.” Kamu tertawa, lalu diam. Itulah baris yang paling sering kamu lewatkan.',
          'Pengecualiannya tetap ada. Beberapa jam pertama setelah rilis memang perlu dijaga ketat, dan yang dijaga adalah kerusakan serta pembayaran. Kalau penggunamu baru sepuluh orang, lupakan persentase dan telepon mereka satu per satu.') },
      { id: 'mulai', title: 'Mulai dari mana', body:
        table(['Kalau kamu sedang...', 'Mulai dari gagasan'],
          ['Tidak bisa menutup dasbor', '1. Menyegarkan dasbor'],
          ['Ingin menambah fitur karena ramai', '2. “Unduhannya naik”'],
          ['Tidak tahu berapa yang bertahan', '3. Datang dan kembali'],
          ['Menghindari satu ulasan', '4. Bintang dua yang jujur'],
          ['Kewalahan oleh banyak saran', '5. Satu angka, satu masukan'],
          ['Akan merilis sebentar lagi', '6. Rencana pekan pertama']) +
        p('Bawa satu kalimat ini dan isi titik-titiknya: ' + b('orang ini berhasil kalau ia ____ lagi dalam ____ hari.') + ' Setelah itu, buka ulasan yang selama ini kamu hindari. Angka memberi tahu bahwa seseorang pergi. Alasannya sering ditulis oleh orang yang hampir bertahan.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w12-38-satu-halaman-untuk-pekan-setelah-rilis',
    title: 'Satu Halaman untuk Pekan Setelah Rilis',
    excerpt: 'Ringkasan enam gagasan tentang hari-hari setelah rilis: angka yang dilihat, ulasan yang dibaca, daftar periksa siap tempel, dan cara menilai posisimu sekarang.',
    tags: ['Ringkasan', 'Rilis'],
    lead: 'Halaman ini paling berguna kalau dibuka dua kali: sekali sebelum menekan tombol, dan sekali lagi pada hari ketiga, ketika rencanamu mulai kalah oleh rasa penasaran.',
    sections: [
      { id: 'jejak', title: 'Perjalanan selembar kertas', body:
        p('Selembar kertas menempel di kulkas. Di satu sisinya ada grafik unduhan yang menanjak. Di sisi baliknya, beberapa hari kemudian, ada satu angka dan satu masukan. Seluruh pelajarannya terjadi di antara kedua sisi itu.') +
        fig('Membalik kertas', 'Yang berubah adalah pertanyaannya.',
          row(node('Berapa yang datang?', 'Unduhan'), arr(), node('Siapa yang terbantu?', 'Jadi memasak'), arr(), node('Siapa yang kembali?', 'Dalam tujuh hari'), arr(), node('Kenapa ada yang berhenti?', 'Layar mati, tangan kunyit', true))) +
        p('Awalnya kamu menghitung orang yang datang dan merasa sudah tahu segalanya. Kemudian ada yang bertanya apakah mereka jadi memasak. Lalu kamu menemukan bahwa sebagian besar tidak kembali, dan satu ulasan yang kamu hindari ternyata sudah menuliskan sebabnya. Tidak ada satu pun langkah itu yang butuh alat mahal. Semuanya butuh kesediaan bertanya sekali lagi setelah angkanya terlihat bagus.') },
      { id: 'enam', title: 'Enam gagasan dalam enam baris', body:
        table(['Gagasan', 'Yang perlu diingat', 'Kalimat siap pakai'],
          ['Menyegarkan dasbor', 'Lihat angka yang bisa mengubah tindakanmu.', '“Kalau turun, aku akan apa?”'],
          ['Unduhan naik', 'Cari peristiwa yang menjadi alasan aplikasimu dibuat.', '“Mereka jadi masak?”'],
          ['Datang dan kembali', 'Ikuti satu kelompok, dengan irama yang wajar.', '“Dari yang datang hari itu, siapa yang kembali?”'],
          ['Bintang dua', 'Baca kejadiannya, lalu ulangi di tempat aslinya.', '“Waktu itu sedang mengerjakan apa?”'],
          ['Satu pasang', 'Angka menunjuk tempat, masukan menunjuk sebab.', '“Ini mengganti yang mana?”'],
          ['Rencana', 'Harapan ditulis sebelum hasil datang.', '“Kita dulu menebak berapa?”']) },
      { id: 'periksa', title: 'Daftar periksa', body:
        checks('Sebelum tombol ditekan',
          'Kalimat “berhasil kalau” sudah terisi.',
          'Harapan tertulis, bertanggal, dan diketahui orang lain.',
          'Peringatan kerusakan dan pembayaran sudah dicoba.',
          'Ada nama yang membalas pesan selama tujuh hari.') +
        checks('Selama pekan pertama',
          'Dasbor dibuka pada jam yang disepakati saja.',
          'Semua ulasan dibaca, termasuk yang tidak enak.',
          'Aku memakai aplikasinya di keadaan sungguhan.',
          'Satu masukan dipilih, sisanya dicatat.',
          'Ide besar ditulis dan ditahan.') +
        checks('Di hari ketujuh',
          'Yang kembali dihitung dari kelompok yang sama.',
          'Hasil diletakkan di samping harapan.',
          'Penjelasan lain yang mungkin ikut ditulis.',
          'Pengirim masukan sudah dikabari.') },
      { id: 'kecuali', title: 'Kapan aturan ini dilonggarkan', body:
        p('Pada jam-jam awal, tatap layar sesering yang diperlukan untuk menjaga pembayaran dan kerusakan. Kalau ada data yang bocor atau uang yang hilang, semua rencana di atas berhenti sampai masalahnya tertangani.',
          'Kalau penggunamu masih segelintir, ganti semua hitungan dengan percakapan. Kalau kebutuhannya tahunan, jangan memaksa orang kembali dalam sepekan. Cari tanda lain bahwa mereka sudah terbantu.',
          'Untuk pekerjaan kecil yang hanya dipakai timmu sendiri, seluruh halaman ini bisa diringkas menjadi satu kebiasaan: tiga hari setelah rilis, datangi satu orang yang memakainya dan tanyakan apa yang masih ia kerjakan dengan cara lama. Jawabannya biasanya langsung menunjuk pekerjaan berikutnya.') +
        p('Menahan fitur besar selama tujuh hari juga boleh dilanggar kalau ada kewajiban yang tidak bisa digeser, misalnya aturan yang mulai berlaku pekan itu. Tulis alasannya di lembar rencana. Pengecualian yang tertulis tetap menjaga rencana, sedangkan pengecualian yang diam-diam akan menghapusnya.') },
      { id: 'posisi', title: 'Sudah sampai mana kamu?', body:
        p('Ada yang bertanya, “Aplikasimu gimana setelah rilis?” Perhatikan jawaban pertamamu.') +
        ul(`${b('Kamu menyebut jumlah unduhan.')} Awal yang wajar. Langkah berikutnya adalah menemukan satu tindakan yang membuktikan orang terbantu.`,
          `${b('Kamu menyebut berapa yang kembali.')} Kamu sudah melihat embernya. Sekarang cari satu orang yang tidak kembali dan mau bercerita.`,
          `${b('Kamu menceritakan satu orang.')} Kamu dekat dengan pengguna. Periksa apakah ceritanya juga dialami yang lain.`,
          `${b('Kamu menyebut angka, cerita, dan apa yang sedang diubah.')} Pertahankan. Ajari satu rekan melakukan hal yang sama.`,
          `${b('Kamu bilang belum sempat melihat.')} Mungkin tenagamu habis sebelum rilis. Tidur dulu, lalu sisakan ruang di rencana berikutnya.`) },
      { id: 'langkah', title: 'Satu langkah saja', body:
        p('Pilih yang paling membuatmu enggan. Biasanya itu ulasan yang belum dibuka. Baca sekali sampai habis, salin kejadiannya ke satu kalimat tanpa kata sifat, lalu coba alami sendiri pada waktu dan tempat yang sama.',
          'Setelah itu balas orangnya, singkat dan tanpa pembelaan. Mungkin bintangnya tidak akan pernah berubah. Yang berubah adalah aplikasimu, dan orang berikutnya yang memasak dengan tangan kuning tidak perlu lagi mencuci tangan untuk menyalakan layar.') },
    ],
  },
];
