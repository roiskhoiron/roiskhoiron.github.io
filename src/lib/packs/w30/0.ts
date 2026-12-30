import { p, ul, ol, b, c, quote, table, story, chat, iceberg, vs, checks, range, fig, row, node, arr } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w30-prolog-godaan-menulis-ulang',
    title: 'Rumah Kosong yang Baru Dicat: Godaan Menulis Ulang',
    excerpt: 'Dari kalimat “kita mulai dari nol saja” sampai setumpuk buku yang membatalkannya. Prolog tentang apa yang ikut terbuang bersama kode lama.',
    tags: ['Kode lama', 'Penulisan ulang'],
    lead: 'Rumah kosong selalu terlihat lapang. Kamu berdiri di tengahnya, membayangkan perabot yang rapi, dan lupa bahwa seluruh barangmu masih ada di rumah lama, sebagian besar masih dipakai.',
    sections: [
      { id: 'rapat', title: 'Kalimat yang melegakan seluruh ruangan', body:
        p('Sebuah toko buku ingin potongan harga anggota berlaku juga untuk pesanan lewat telepon. Permintaannya satu kalimat, dan kamu menghabiskan tiga pekan. Harga dihitung di empat tempat. Setiap kali satu diperbaiki, halaman lain ikut rusak.',
          'Di rapat, kamu akhirnya mengucapkannya: “Kita mulai dari nol saja.” Rekanmu mengangguk, lalu mengangguk lagi, seperti orang yang baru diberi izin.') +
        chat('Rapat Senin pagi', 'Pertanyaan terakhir pemilik toko akan menemanimu sepanjang tulisan ini.',
          { who: 'Kamu', text: 'Kita mulai dari nol saja.', me: true },
          { who: 'Pemilik toko', text: 'Berapa lama?' },
          { who: 'Kamu', text: 'Tiga bulan.', me: true },
          { who: 'Pemilik toko', text: 'Dan selama tiga bulan itu, toko saya memakai yang mana?' }) +
        p('Angka tiga bulan keluar tanpa dihitung. Ia terdengar cukup serius untuk dipercaya dan cukup pendek untuk disetujui. Untuk pertanyaan sesudahnya, kamu tidak punya jawaban.') +
        story('Peta perjalanan', 'Enam gagasan dari satu usul. Baca prolog ini dulu, lalu selami bagian yang paling mirip dengan keadaanmu.',
          { at: '1', title: 'Mulai dari nol saja', text: 'Usul yang lahir dari lelah.', mood: 'down' },
          { at: '2', title: 'Bersih di kepala', text: 'Empat hari yang sangat menyenangkan.', mood: 'up' },
          { at: '3', title: 'Aturan tersembunyi', text: 'Seorang kasir datang membawa buku.', tag: 'titik balik' },
          { at: '4', title: 'Menghitung', text: 'Yang akan hilang ditulis satu per satu.' },
          { at: '5', title: 'Satu bagian dulu', text: 'Harga diganti, toko tetap buka.', mood: 'up' },
          { at: '6', title: 'Kapan memang tepat', text: 'Empat syarat untuk benar-benar mulai dari nol.' }) },
      { id: 'lelah', title: 'Rasa lelah yang menyamar menjadi rencana', body:
        p('Keinginan membuang semuanya jarang datang pada hari yang tenang. Ia datang setelah pekan yang berat, dan pada saat itu seluruh aplikasi terasa bersalah. Coba tanya lebih dekat: di mana persisnya sakitnya? Untuk toko buku ini, jawabannya satu kata, yaitu harga.',
          'Menyebut tempat sakitnya mengubah pembicaraan. “Semua kodenya kusut” hanya punya satu obat, dan obatnya mahal. “Harga dihitung di empat tempat” punya beberapa, dan sebagian bisa dimulai besok.',
          'Rasa lelahmu tetap sah. Ia petunjuk yang baik tentang adanya masalah, dan petunjuk yang buruk tentang ukuran obatnya.') },
      { id: 'kepala', title: 'Empat hari di rumah kosong', body:
        p('Pemilik toko memberimu satu pekan untuk membuktikan. Malam itu juga kamu menggambar lima kotak di papan: buku, stok, harga, pelanggan, penjualan. Panahnya rapi. Harga dihitung di satu tempat.',
          'Pekerjaan meluncur. Hari kedua, buku bisa ditambahkan. Hari keempat, kasir versi baru bisa menjual satu novel, mencetak struk, dan mengurangi stok. Kodenya jauh lebih pendek daripada yang lama. “Ini sudah delapan puluh persen,” kata rekanmu, dan kamu mempercayainya.',
          'Ada satu hal yang tidak kalian ucapkan. Novel itu buku baru, harganya biasa, dibayar tunai, oleh pembeli khayalan yang tidak pernah kembali untuk menukar. Proyek kosong terasa ringan karena belum ada data lama, belum ada pengguna, dan belum ada pengecualian. Semua itu sedang dalam perjalanan.') },
      { id: 'tumpukan', title: 'Setumpuk buku yang bukan novel', body:
        p('Hari Jumat kamu mengundang kasir yang paling lama berdiri di balik meja. Ia membawa tumpukan buku dari rak dan mencobanya satu per satu.',
          'Kumpulan puisi tipis: titipan penulisnya, dibayar bagi hasil hanya kalau laku. Buku pelajaran: tidak boleh kena potongan anggota karena untungnya tipis. Buku bekas: tidak punya kode batang. Dua buku dengan nomor ISBN yang sama tetapi sampul dan harganya berbeda. Lalu daftar sekolah yang membayar di akhir semester.',
          'Tidak satu pun punya tempat di lima kotak tadi. Rekanmu berhenti mencatat ketika tumpukannya masih separuh.') +
        iceberg('Yang tidak ada di demo', 'Demo menjual satu novel. Toko menjual semua yang di bawah air.', 'Satu novel baru, dibayar tunai',
          'Buku titipan yang dibayar kalau laku', 'Buku pelajaran tanpa potongan', 'Buku bekas tanpa kode batang', 'Edisi berbeda dengan ISBN sama', 'Sekolah yang membayar akhir semester') +
        p(`Malamnya kamu membuka kode lama lagi, dan baris yang selama ini kamu sebut sampah mulai punya wajah. ${c("if (type === 'T')")} ternyata buku titipan. Kolom ${c('ket2')} ternyata penanda edisi. Sebagian kerumitan memang buatan programmer, seperti nama yang buruk dan hitungan yang disalin. Sebagian lagi milik tokonya, dan akan ikut pindah ke bahasa pemrograman apa pun.`,
          'Versi barumu bersih karena belum pernah bertemu kasir itu.') },
      { id: 'hitung', title: 'Menghitung sebelum menyebut angka lagi', body:
        p('Akhir pekan kamu habiskan dengan lembar kerja. Setiap percabangan yang menyangkut uang, stok, atau orang mendapat satu baris, lalu diberi tanda: dipahami, jelas setelah bertanya, sudah mati, atau tidak diketahui siapa pun.',
          'Hasilnya enam puluh satu baris. Prototipe yang disebut delapan puluh persen itu memuat empat.') +
        range('Aturan yang sudah termuat', 'Angka contoh dari toko buku ini.', 'aturan', 61,
          { name: 'Aplikasi lama', from: 0, to: 61 },
          { name: 'Prototipe hari keempat', from: 0, to: 4, note: 'yang terasa hampir selesai' }) +
        p('Taksiran tiga bulan berubah menjadi sembilan. Selama itu versi lama tetap harus dirawat, setiap permintaan dikerjakan dua kali, dan musim buku pelajaran jatuh persis di tengahnya.',
          'Senin berikutnya kamu berdiri di ruangan yang sama dan menarik usulmu. Rasanya memalukan selama satu menit. Kemudian pemilik toko membuka kembali buku catatannya, karena kali ini kamu membawa sesuatu yang bisa dibicarakan:') +
        quote('“Masalahnya masih ada. Harga tetap dihitung di empat tempat. Tapi sekarang saya punya daftar enam puluh satu hal yang tidak boleh hilang, dan ada satu yang paling sakit.”') },
      { id: 'satu', title: 'Mengganti harga saja', body:
        p('Kamu menulis satu modul kecil. Diberi buku, pembeli, dan tanggal, ia mengembalikan harga. Selama dua pekan ia menghitung diam-diam di samping hitungan lama, dan setiap perbedaan dicatat. Kebanyakan kekeliruanmu. Beberapa ternyata kekeliruan lama yang tidak pernah ketahuan, dan pemilik toko sendiri yang memutuskan nasibnya.',
          'Setelah semua perbedaan bisa dijelaskan, angka baru dipakai dan keempat hitungan lama dihapus.') +
        vs('Dua jalan dari tempat yang sama', 'Mulai dari nol', 'Satu bagian dulu',
          ['Manfaat terasa di akhir', 'Terasa sejak bagian pertama'],
          ['Dua sistem dirawat penuh', 'Satu sistem, dua gaya kode'],
          ['Peralihan besar sekali', 'Peralihan kecil berkali-kali'],
          ['Menyenangkan di awal', 'Menjemukan, tetapi bisa berhenti kapan saja']) +
        p('Jalan ini tidak indah. Modul yang rapi harus menerima data dari tabel yang namanya campur aduk, dan dari meja kasir tidak ada yang tampak berubah. Ada hari ketika kamu merindukan rumah kosong itu. Lalu datang permintaan potongan harga berikutnya. Selesai dalam dua hari, dan toko tidak pernah tutup.') },
      { id: 'tepat', title: 'Pintu yang tetap terbuka', body:
        p('Pengalaman ini mudah membuat orang menjadi musuh setiap penulisan ulang. Itu berlebihan. Ada sistem yang landasannya memang habis, dan ada modul kecil yang lebih murah dibuat lagi daripada ditambal. Yang kamu perlukan adalah syarat yang bisa diperiksa:') +
        ol('Aturannya sudah tertulis dan diperiksa pemakainya.',
          'Ukurannya cukup untuk selesai dalam hitungan minggu.',
          'Versi lama punya rencana selama versi baru dibuat.',
          'Tujuannya tidak bisa dicapai dengan mengganti bagian demi bagian.') +
        p('Skrip pribadi tiga puluh baris tidak butuh semua itu. Syarat ini untuk sistem yang dipakai orang lain bekerja setiap hari.') },
      { id: 'mulai', title: 'Mulai dari yang paling dekat', body:
        table(['Kalau kamu sedang...', 'Mulai dari gagasan'],
          ['Sangat ingin membuang semuanya', '1. Mulai dari nol saja'],
          ['Punya prototipe yang menjanjikan', '2. Bersih di kepala'],
          ['Bingung oleh percabangan aneh', '3. Aturan tersembunyi'],
          ['Harus memberi taksiran', '4. Menghitung yang akan hilang'],
          ['Ingin memperbaiki tanpa berhenti', '5. Satu bagian dulu'],
          ['Yakin bahwa kali ini memang perlu', '6. Kapan memang tepat']) +
        p('Sebelum pindah halaman, sisihkan setengah jam untuk satu berkas yang paling ingin kamu buang. Daftarkan percabangannya, lalu tandai yang kamu tahu alasannya. Baris tanpa tanda adalah barang yang masih tertinggal di rumah lama. Mungkin isinya memang sampah, mungkin juga surat rumahnya. Jangan berikan kuncinya kepada siapa pun sebelum kamu tahu isinya.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w30-38-sebelum-membuang-kode-lama',
    title: 'Satu Halaman untuk Dibuka Sebelum Membuang Kode Lama',
    excerpt: 'Ringkasan enam gagasan tentang tulis ulang: tabel pengingat, daftar periksa, dan satu langkah yang bisa dikerjakan hari ini juga.',
    tags: ['Ringkasan', 'Penulisan ulang'],
    lead: 'Buka halaman ini ketika kalimat “mulai dari nol saja” sudah ada di ujung lidah. Membacanya butuh beberapa menit, dan lebih murah daripada satu janji yang terlanjur diucapkan.',
    sections: [
      { id: 'inti', title: 'Tiga hal yang perlu dibawa pulang', body:
        ul('Kode lama menyimpan aturan yang tidak tertulis di tempat lain.',
          'Daftarkan apa yang akan hilang sebelum menyebut lama pengerjaan.',
          'Ganti dulu satu bagian yang paling sakit, dan hapus yang lama sampai habis.') +
        fig('Urutan yang menyelamatkan', 'Keputusan soal menulis ulang baru datang di kotak terakhir.',
          row(node('Sebut sakitnya', 'satu tempat'), arr(), node('Daftar aturan', 'dari kode dan orang', true), arr(), node('Ganti sebagian', 'sambil dibandingkan'), arr(), node('Atau dari nol', 'kalau empat syarat lengkap'))) +
        p('Urutan ini sengaja menunda bagian yang paling menggoda. Setiap langkahnya tetap berguna walaupun kamu berhenti di sana. Daftar aturan, misalnya, membantu siapa pun yang merawat kode itu, entah nanti ditulis ulang atau tidak.') },
      { id: 'enam', title: 'Enam gagasan dan kalimatnya', body:
        table(['Gagasan', 'Yang perlu diingat', 'Kalimat siap pakai'],
          ['Mulai dari nol', 'Rasa lelah menunjuk masalah, belum ukurannya.', '“Tiga tiket terakhir macetnya di mana?”'],
          ['Bersih di kepala', 'Kecepatan awal tidak meramal bulan ketiga.', '“Ini baru jalan untuk pesanan biasa.”'],
          ['Aturan tersembunyi', 'Percabangan aneh sering lahir dari kejadian nyata.', '“Kapan yang ini diperlakukan berbeda?”'],
          ['Menghitung', 'Yang belum dipahami adalah ukuran risikonya.', '“Ada 11 aturan yang belum ada penjelasannya.”'],
          ['Satu bagian', 'Selesai berarti yang lama sudah terhapus.', '“Bagian ini ditutup dulu, baru lanjut.”'],
          ['Memang tepat', 'Kurang satu syarat berarti ada pekerjaan lain.', '“Kita cek empat syaratnya.”']) },
      { id: 'periksa', title: 'Daftar periksa', body:
        p('Daftar ini untuk sistem yang dipakai orang lain setiap hari. Prototipe sekali pakai dan skrip pribadi boleh melewatinya.') +
        checks('Sebelum mengusulkan',
          'Aku bisa menyebut satu tempat yang paling sakit.',
          'Prototipeku sudah dicoba oleh pemakai lama dengan kejadian yang merepotkan.',
          'Aturan lama sudah didaftar, dan yang gelap terlihat jumlahnya.',
          'Taksiranku memuat perawatan versi lama dan pemindahan data.',
          'Aku sudah menulis cara bertahap yang terbaik, lengkap dengan titik buntunya.') +
        checks('Selama mengganti',
          'Versi baru melakukan hal yang sama dulu, tambahan menyusul.',
          'Hasil lama dan baru dibandingkan, dan setiap perbedaan punya keputusan.',
          'Ada jalan kembali yang pernah dicoba.',
          'Bagian berikutnya menunggu sampai kode lama bagian ini hilang.') },
      { id: 'ukur', title: 'Di mana posisimu sekarang?', body:
        p('Pikirkan modul yang paling ingin kamu buang, lalu cari kalimat yang paling dekat.') +
        ul(`${b('“Pokoknya semuanya jelek.”')} Kamu sedang lelah, dan itu wajar. Istirahat dulu, lalu cari satu tempat. Jangan mengusulkan apa pun hari ini.`,
          `${b('“Prototipenya sudah hampir jadi.”')} Undang orang yang paling lama memakai versi lama. Lakukan sebelum kamu makin sayang dengan rancangannya.`,
          `${b('“Aturannya sudah kutulis, ternyata banyak.”')} Kamu berada di tempat yang bagus. Pilih kelompok aturan yang paling sering berubah, dan ganti itu saja.`,
          `${b('“Penggantiannya berjalan, tapi macet.”')} Tutup bagian yang terbuka sebelum menyentuh yang lain. Kalau tidak sanggup, tulis catatan tentang mana yang harus dipakai.`,
          `${b('“Empat syaratnya lengkap.”')} Mulailah, dan jaga supaya tetap lengkap. Permintaan tambahan di tengah jalan adalah yang paling sering menggugurkannya.`) },
      { id: 'keliru', title: 'Kalau kamu sudah telanjur mulai', body:
        p('Mungkin kamu membaca ini di bulan kedua sebuah penulisan ulang yang tidak pernah dihitung. Kamu belum terlambat. Hentikan penambahan fitur selama dua hari dan buat daftar aturannya sekarang. Cocokkan dengan yang sudah ada di versi baru, lalu sampaikan hasilnya apa adanya.',
          'Setelah itu ada tiga pilihan yang sama wajarnya: meneruskan dengan taksiran baru, memperkecil cakupan supaya sebagian bisa segera dipakai, atau mengambil potongan terbaik dari versi baru dan memasangnya ke aplikasi lama. Pilihan ketiga sering terlupa. Modul harga yang sudah kamu tulis dengan rapi bisa saja langsung berguna di rumah lama.',
          'Yang membuat keadaan memburuk adalah diam. Setiap pekan tanpa kabar membuat angka yang benar makin sulit diucapkan.') },
      { id: 'langkah', title: 'Satu langkah hari ini', body:
        p('Buka satu berkas, pasang pengatur waktu tiga puluh menit, dan daftarkan percabangan yang menyangkut uang atau orang. Beri tanda pada yang kamu tahu alasannya. Ketika waktunya habis, berhenti.',
          'Lalu bawa satu baris tanpa tanda kepada orang yang paling lama memakai aplikasinya. Satu saja. Tanyakan, “Ini untuk kejadian apa, ya?” Jawabannya biasanya berupa cerita, dan cerita itu layak ditulis sebagai komentar tepat di atas barisnya.',
          'Lakukan beberapa kali, dan kode lama itu pelan-pelan berubah. Barisnya mungkin sama, tetapi kamu tidak lagi memandangnya sebagai sampah. Dari titik itu, apa pun keputusanmu, kamu mengambilnya dengan mata terbuka.') },
    ],
  },
];
