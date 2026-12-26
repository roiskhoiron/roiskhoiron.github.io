import { p, ul, ol, b, quote, table, fig, node, arr, row, ask, vs, checks, story, chat, range, quad, dots, iceberg, anatomy } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w07-31-tugas-seukuran-satu-hari',
    title: 'Seberapa Kecil Tugas yang Pas untuk Satu Hari?',
    excerpt: 'Tiga pertanyaan untuk mengukur sebuah tugas sebelum kamu memulainya, jenis pekerjaan yang butuh ukuran lain, dan tanda bahwa kamu harus berhenti memotong.',
    tags: ['Perencanaan', 'Pemecahan tugas'],
    lead: 'Pukul sembilan pagi kamu mengambil satu tugas. Pukul lima sore, apakah ada sesuatu yang bisa kamu serahkan? Hampir semua soal ukuran bisa dimulai dari sana.',
    sections: [
      { id: 'hari', title: 'Satu hari kerja lebih pendek dari yang kamu kira', body:
        p('Bayangkan kamu membuat aplikasi pencatatan posyandu. Tugas pertamamu: kader bisa mencatat berat satu balita. Di kepala, itu terasa seperti dua jam. Lalu harimu dimulai. Ada rapat pagi, ada pesan yang harus dibalas, ada rekan yang meminta ditemani mencari penyebab galat.',
          'Hari kerja di kalender berisi delapan jam. Hari kerja yang bisa dipakai untuk berpikir tenang jauh lebih sempit. Karena itu ukuran “satu hari” harus memakai hari yang biasa, lengkap dengan rapat dan gangguannya. Hari ideal yang sunyi jarang datang, dan rencana yang bergantung padanya akan meleset hampir setiap kali.',
          'Meleset sedikit setiap hari juga punya akibat yang menumpuk. Tugas hari ini tumpah ke besok, tugas besok tumpah ke lusa, dan pada akhir pekan kamu merasa tertinggal dari rencana yang sejak awal memang tidak muat.') +
        range('Satu hari, dua versi', 'Angka contoh. Catat harimu sendiri selama beberapa hari untuk mendapat versi yang jujur.', 'jam', 8,
          { name: 'Hari di kalender', from: 0, to: 8, note: 'yang dibayangkan' },
          { name: 'Hari yang bisa dipakai', from: 3, to: 5, note: 'yang tersisa' }) },
      { id: 'tiga', title: 'Tiga pertanyaan sebelum mulai', body:
        ol(b('Bisakah selesai dalam satu hari kerja biasa?') + ' Selesai berarti sudah dicoba dan bisa diserahkan, termasuk menunggu rekan memeriksa kodenya.',
          b('Bisakah seseorang mencobanya setelah jadi?') + ' Untuk posyandu, kader duduk, mengetik 9,4 kilogram, lalu melihat angkanya tersimpan.',
          b('Bisakah hasilnya dijelaskan dalam satu kalimat tanpa kata “dan”?') + ' Kata sambung itu biasanya menandai dua hasil yang menumpang pada satu judul.') +
        p('Setiap pertanyaan menjaga hal berbeda. Yang pertama menjaga harimu, yang kedua menjaga pemakainya, yang ketiga menjaga batas. Tugas yang lolos dua dari tiga tetap perlu dilihat lagi, karena jawaban “tidak” sekaligus menunjukkan tempat memotongnya.',
          'Kalau gagal di pertanyaan pertama, kurangi jumlah hasilnya. Kalau gagal di pertanyaan kedua, tambahkan layar paling sederhana supaya ada yang bisa disentuh. Kalau gagal di pertanyaan ketiga, belah kalimatnya.') +
        table(['Tugas', 'Yang gagal', 'Potongan yang lebih pas'],
          ['Kader bisa mengelola data balita', 'Sehari', 'Kader bisa mencatat berat satu balita'],
          ['Buat rumus grafik pertumbuhan', 'Dicoba', 'Orang tua bisa melihat titik berat terakhir di grafik'],
          ['Kader bisa mencatat dan mengirim laporan', 'Kata “dan”', 'Dua tugas, dikerjakan bergantian']) },
      { id: 'kenapa', title: 'Kenapa patokannya sehari', body:
        p('Angka sehari tidak keramat. Ia berguna karena cocok dengan irama yang sudah ada: kamu bangun, bekerja, lalu tidur dan lupa sebagian detailnya. Tugas yang selesai sebelum malam tidak perlu diingat ulang besok pagi.',
          'Patokan ini juga membuat masalah cepat terlihat. Kalau tugas satu hari belum selesai pada hari kedua, ada sesuatu yang belum kamu ketahui, dan kamu tahu itu pada hari kedua. Pada tugas tiga pekan, keterlambatan yang sama baru terasa ketika sudah dekat tenggat.',
          'Kalau timmu punya irama lain, misalnya kamu hanya memegang proyek ini dua sore sepekan, ganti saja patokannya menjadi satu sore. Prinsipnya tetap: satu kali duduk yang wajar, satu hasil.') },
      { id: 'lain', title: 'Pekerjaan yang butuh ukuran lain', body:
        p(b('Mencari tahu.') + ' “Apakah timbangan digital posyandu bisa dibaca lewat Bluetooth?” tidak bisa dijanjikan selesai, karena jawabannya belum ada. Batasi waktunya: setengah hari, lalu putuskan. Hasilnya berupa keputusan, dan “tidak bisa” termasuk hasil yang sah.',
          b('Perubahan yang harus serentak.') + ' Mengganti satuan dari gram ke kilogram di data yang sedang dipakai berbahaya bila setengah jalan. Rancang utuh dulu, termasuk cara kembalinya. Setelah itu pun sering masih ada bagian yang bisa dikerjakan terpisah, seperti menghitung data yang aneh atau menguji pada salinan.',
          b('Belajar.') + ' Memahami kode yang ditinggalkan orang lain jarang selesai dalam satu potongan yang rapi. Pilih satu pertanyaan yang ingin dijawab hari itu, dan tulis jawabannya.') },
      { id: 'berhenti', title: 'Tahu kapan pisaunya diletakkan', body:
        p('Memotong punya ongkos: judul harus ditulis, urutan harus diatur, status harus dipindahkan. Ketika menulis tugasnya lebih lama daripada mengerjakannya, kamu sudah melewati ukuran yang berguna. Gabungkan kembali, atau langsung kerjakan saja.',
          'Perhatikan juga orang yang membaca papanmu. Kalau kader harus melihat dua belas kartu untuk memahami bahwa ia sudah bisa mencatat berat balita, potongannya terlalu halus baginya.',
          'Tanda bahwa ukurannya pas justru agak mengecewakan. Kamu membaca judulnya dan tidak merasakan apa-apa. Tidak ada tantangan besar dan tidak ada misteri. Tinggal satu kader, satu balita, satu angka.',
          'Ambil tugas berikutnya dan ajukan ketiga pertanyaan tadi sebelum membuka editor. Kalau salah satu dijawab “tidak”, jangan mulai dulu. Beberapa menit memotong di pagi hari jauh lebih ringan daripada menjelaskan pada sore hari kenapa kartunya masih di tempat yang sama.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w07-32-tiga-huruf-yang-dilingkari',
    title: 'Tiga Huruf di Judul Tiket yang Dilingkari Merah',
    excerpt: 'Rekanmu melingkari kata “dan” di judul tiketmu. Kelihatannya cuma soal bahasa, sampai kamu ingat ada mesin cetak di apotek yang belum pernah kamu lihat.',
    tags: ['Penulisan tiket', 'Estimasi'],
    lead: '“Apoteker bisa mencatat dan mencetak etiket obat.” Judul yang rapi, menurutmu. Rekanmu membacanya dari belakang bahumu, mengambil pulpen merah, dan melingkari satu kata.',
    sections: [
      { id: 'lingkaran', title: 'Lingkaran kecil yang mengganggu', body:
        chat('Percakapan di samping meja', 'Pertanyaan terakhir tidak membahas bahasa sama sekali.',
          { who: 'Kamu', text: '“Dan”? Cuma tiga huruf.', me: true },
          { who: 'Rekan', text: 'Mesin cetak etiket di apotek itu, kamu sudah pernah lihat?' },
          { who: 'Kamu', text: 'Belum sih.', me: true },
          { who: 'Rekan', text: 'Terus taksiran seharinya dari mana?' }) +
        p('Kamu tahu persis bagaimana mencatat etiket: nama pasien, nama obat, aturan pakai, simpan. Untuk mencetaknya, kamu membayangkan satu tombol. Bagian kedua itu menumpang pada rasa yakin yang dimiliki bagian pertama.',
          'Itulah kerja diam-diam kata sambung. Ia menaruh hal yang kamu kenal dan hal yang belum kamu kenal dalam satu kalimat, lalu membuat keduanya terdengar sama mudahnya.',
          'Rekanmu tidak sedang menguji tata bahasa. Ia mungkin pernah menunggu tiket yang paruh pertamanya selesai sejak pagi, sementara paruh keduanya menahan seluruh kartu sampai berhari-hari.') },
      { id: 'tersembunyi', title: 'Yang bersembunyi di kata kedua', body:
        p('Coba tebak sebentar apa saja yang ada di balik “mencetak”.') +
        iceberg('Satu kata: mencetak', 'Tidak semuanya akan bermasalah. Kamu hanya belum tahu yang mana.', '…dan mencetak etiket',
          'Jenis mesin dan ukuran kertas', 'Cara browser mengirim ke mesin', 'Nama obat yang terlalu panjang', 'Kertas habis di tengah cetakan', 'Etiket yang harus dicetak ulang') +
        p('Mungkin semuanya lancar dalam satu jam. Mungkin juga mesin itu hanya mau menerima perintah dari program bawaannya, dan kamu butuh dua hari untuk mencari jalan. Rentang selebar itu tidak cocok disimpan di dalam tiket yang judulnya terdengar pasti.') },
      { id: 'tanda', title: 'Mengenali momennya lebih awal', body:
        p('Kamu tidak selalu punya rekan dengan pulpen merah. Tanda-tanda berikut bisa kamu tangkap sendiri saat menulis judul:') +
        ul('Paruh kedua kalimat ditulis lebih cepat daripada paruh pertama.',
          'Kata kedua melibatkan benda atau layanan di luar aplikasimu: mesin cetak, surel, pembayaran, peta.',
          'Orang yang akan mencobanya berbeda. Apoteker mencatat, tetapi asistennya yang mencetak.',
          'Kamu memakai “sekaligus”, “beserta”, “serta”, atau tanda garis miring. Kerjanya sama dengan “dan”.') +
        p('Tanda kedua paling sering membawa kejutan. Begitu pekerjaan keluar dari kode yang kamu kuasai, kamu tidak lagi menentukan aturannya.',
          'Kalau satu tanda muncul, belum tentu tiketnya buruk. Anggap saja sebagai undangan untuk menutup paruh pertama dengan tangan, lalu menaksir paruh kedua sendirian. Sering kali angkanya langsung tidak bisa kamu sebutkan.') },
      { id: 'sepuluh', title: 'Sepuluh menit berikutnya', body:
        story('Dari lingkaran merah ke dua tiket', 'Urutan contoh. Kunjungan ke tempat aslinya boleh diganti foto atau panggilan video.',
          { at: 'Menit 0–2', title: 'Belah kalimatnya', text: 'Mencatat etiket. Mencetak etiket.' },
          { at: 'Menit 2–4', title: 'Uji tiap bagian', text: 'Apakah mencatat saja sudah berguna?', tag: 'pertanyaan inti' },
          { at: 'Menit 4–7', title: 'Tanya yang asing', text: 'Minta merek mesin dan foto satu etiket jadi.' },
          { at: 'Menit 7–9', title: 'Beri batas waktu', text: 'Setengah hari untuk mencoba mencetak satu etiket.', mood: 'up' },
          { at: 'Menit 10', title: 'Mulai dari yang jelas', text: 'Kerjakan pencatatan hari ini.', mood: 'up' }) +
        p('Pertanyaan di menit keempat menentukan. Kalau apoteker bisa memakai catatan itu untuk melihat riwayat aturan pakai, potongan pertama berdiri sendiri. Etiketnya sementara tetap ditulis tangan seperti biasa.',
          'Kalau ternyata catatan tanpa cetakan tidak menolong siapa pun, urutannya bisa dibalik. Coba dulu mencetak satu etiket dengan isi tetap. Di situ letak ketidaktahuan terbesarnya, dan lebih baik ditemui sebelum formulirnya cantik.') },
      { id: 'kabar', title: 'Mengatakannya ke peminta', body:
        p('Apoteker mungkin sudah mendengar bahwa besok ia bisa mencetak. Kabari sekarang, saat jaraknya masih dekat:') +
        quote('“Besok pencatatannya bisa dicoba. Untuk cetaknya aku perlu lihat mesin di tempatmu dulu. Boleh kirim foto mesinnya dan satu etiket yang sudah jadi? Kamis kukabari hasil percobaannya.”') +
        p('Pesan itu mengajak ia membantu di bagian yang memang hanya ia yang tahu. Foto satu etiket saja sudah bisa memperlihatkan ukuran kertas dan panjang nama obat.') },
      { id: 'kecuali', title: 'Kalau “dan”-nya memang satu', body:
        p('Tidak semua kata sambung perlu dibelah. “Kasir bisa memasukkan nama dan nomor telepon” adalah satu perbuatan dengan dua isian. “Uang berpindah dari satu rekening dan masuk ke rekening lain” harus terjadi bersama, sebab setengahnya berarti uang hilang.',
          'Cara membedakannya: bayangkan hanya separuh yang jadi. Kalau separuh itu masih berguna dan tetap benar, belah. Kalau menjadi aneh atau berbahaya, biarkan utuh dan cari tempat memotong yang lain.',
          'Untuk perpindahan uang, misalnya, pemotongannya bisa memakai jenis tujuan: ke rekening di bank yang sama dulu, bank lain menyusul.',
          'Dalam kasus etiket tadi, separuhnya jelas berguna. Lingkaran merah itu tidak menyuruhmu memperbaiki kalimat. Ia menunjuk mesin cetak yang selama ini tidak kamu lihat.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w07-33-membosankan-pertanda-baik',
    title: 'Kalau Tugasnya Terasa Membosankan, Itu Kabar Baik',
    excerpt: 'Tugas yang mendebarkan biasanya masih menyimpan hal yang belum diketahui. Kenapa rasa “ah, cuma ini?” layak dikejar, dan kapan ia justru menipu.',
    tags: ['Pemecahan tugas', 'Kebiasaan kerja'],
    lead: 'Baca judul tiketmu, lalu perhatikan apa yang terjadi di perut. Deg-degan sedikit? Berarti ada bagian di dalamnya yang belum kamu mengerti.',
    sections: [
      { id: 'rasa', title: 'Rasa bosan sebagai alat ukur', body:
        p('“Bangun fitur pelacakan pengemudi secara langsung” terdengar seru. Di dalamnya ada banyak tanda tanya: seberapa sering lokasi dikirim, apa yang tampil saat sinyal hilang, siapa yang boleh melihat. Rasa berdebar muncul karena kamu belum tahu akan menabrak apa.',
          '“Penumpang bisa melihat jam terakhir lokasi pengemudi diperbarui” terdengar datar. Kamu sudah tahu datanya dari mana, tampil di mana, dan siapa yang mencobanya. Tidak ada yang tersisa untuk dikhawatirkan.',
          'Prinsipnya: ' + b('memecah pekerjaan adalah cara memindahkan ketidaktahuan ke depan, sampai yang tersisa untuk dikerjakan terasa biasa.') + ' Pikirannya tetap berat. Hanya saja, bagian berat itu dilakukan ketika memotong, saat perubahan masih berupa coretan.') },
      { id: 'kenapa', title: 'Kenapa biasa itu menguntungkan', body:
        p('Tugas yang jelas mudah dimulai. Banyak penundaan lahir dari ketidakjelasan: kamu membuka tiketnya, tidak tahu langkah pertama, lalu memutuskan membalas surel dulu. Tiket yang membosankan langsung memberi tahu tanganmu harus ke mana.',
          'Tugas yang jelas juga mudah ditinggalkan dan dilanjutkan. Kalau kamu dipanggil rapat, satu kalimat hasil sudah cukup untuk mengingat posisi terakhir. Kalau kamu sakit, orang lain bisa mengambilnya tanpa harus membaca isi kepalamu.',
          'Terakhir, ia mudah diperkirakan. Kamu pernah mengerjakan yang mirip, jadi taksirannya bersandar pada ingatan. Taksiran untuk tugas yang mendebarkan bersandar pada harapan.',
          'Ini juga alasan pekerjaan yang tenang sering tidak dipuji. Tidak ada malam panjang yang bisa diceritakan. Kalau kamu memimpin tim, sesekali sebutkan dengan jelas bahwa selesai tanpa kejutan adalah hasil kerja yang baik.') +
        dots('Yang terasa di perut dan artinya', 'Lima titik berarti sangat banyak hal yang belum diketahui. Ini gambaran, tanpa pengukuran.',
          ['“Seru, belum pernah!”', 5, 'Cari tahu dulu dengan batas waktu.'],
          ['“Kayaknya bisa”', 3, 'Tulis bagian yang “kayaknya”, lalu pisahkan.'],
          ['“Ah, cuma ini?”', 1, 'Kerjakan hari ini.']) },
      { id: 'cara', title: 'Mengubah yang seru menjadi biasa', body:
        p('Setiap tanda tanya punya nasib sendiri. Sebagian dijawab dengan bertanya, sebagian dengan mencoba, sebagian lagi dengan membuat batas.') +
        vs('Pelacakan pengemudi, dibongkar', 'Tanda tanya', 'Menjadi',
          ['Seberapa sering dikirim?', 'Coba setengah hari, ukur baterai'],
          ['Sinyal hilang?', 'Tampilkan jam pembaruan terakhir'],
          ['Siapa boleh lihat?', 'Tanya, lalu tulis aturannya'],
          ['Animasi di peta?', 'Ditunda, titik diam dulu']) +
        p('Setelah keempatnya punya tempat, fitur seru tadi berubah menjadi beberapa tugas yang tidak akan kamu ceritakan di pesta. Pengguna tetap mendapat pelacakan. Hanya proses membuatnya yang kehilangan drama.',
          'Lihat urutannya juga. Baris tentang baterai sebaiknya dijawab paling awal, karena hasilnya bisa mengubah semua yang lain. Kalau mengirim lokasi terlalu sering menguras ponsel pengemudi, tampilan “jam terakhir diperbarui” naik pangkat dari pelengkap menjadi bagian utama.') },
      { id: 'lain', title: 'Di kokpit dan di tebing', body:
        p('Bidang yang taruhannya besar sengaja mengejar suasana biasa. Awak pesawat membacakan daftar periksa yang sama sebelum setiap penerbangan. Tidak ada yang berharap pembacaan itu menarik. Kalau tiba-tiba menjadi menarik, berarti ada yang salah.',
          'Pemanjat tebing memeriksa simpul pasangannya di tanah, dengan urutan yang itu-itu saja. Di atas nanti ia ingin memikirkan pegangan berikutnya, dan simpul seharusnya sudah tidak perlu dipikirkan. Ketegangan dihabiskan di bawah, ketika keliru masih bisa diulang.') },
      { id: 'tipu', title: 'Saat rasa bosan menipu', body:
        ul(b('Kamu belum melihat isinya.') + ' “Cuma ganti label” terasa datar karena kamu tidak tahu label itu dipakai juga sebagai kunci di laporan. Bosan yang sehat datang setelah memeriksa.',
          b('Kamu sudah terlalu hafal.') + ' Pekerjaan yang dilakukan berulang membuat mata melewatkan hal penting. Untuk perubahan data atau uang, tetap pakai daftar periksa.',
          b('Pekerjaannya memang tidak berarti.') + ' Kalau tidak ada yang akan menyadari hasilnya, rasa bosan itu sedang menyampaikan pesan lain. Tanyakan siapa yang menunggunya.') +
        p('Ada juga batas pada manusianya. Orang butuh tantangan supaya tetap belajar. Karena itu, bagikan pekerjaan memotong dan mencari tahu, jangan hanya membagikan potongan yang sudah jadi. Di sanalah bagian menariknya berada, dan rekan yang selalu menerima potongan siap pakai tidak pernah sempat melatihnya.') },
      { id: 'pakai', title: 'Pakai besok pagi', body:
        p('Sebelum mengambil tiket, tulis tiga jawaban pendek: apa yang dibuat, siapa yang mencobanya, kapan disebut selesai. Kalau ketiganya mengalir dalam satu menit, mulai saja. Kalau kamu tersangkut, bagian yang tersangkut itulah pekerjaan pertamamu.',
          'Lalu nikmati sore harinya. Tiketnya selesai, tidak ada kisah heroik, dan kamu pulang tanpa memikirkan pengemudi yang hilang di peta. Besok ada satu lagi yang sama datarnya.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w07-34-makin-kecil-belum-tentu-makin-baik',
    title: 'Mitos: Makin Kecil Potongannya, Makin Baik',
    excerpt: 'Setelah merasakan enaknya tugas kecil, orang mudah kebablasan. Kenali titik ketika memotong lagi hanya menambah kertas dan menghilangkan gambaran besar.',
    tags: ['Pemecahan tugas', 'Papan tugas'],
    lead: 'Papannya penuh warna: empat puluh tiket untuk satu halaman toko. “Buat tombol.” “Beri warna tombol.” “Tambah jarak di bawah tombol.” Semua orang sibuk, dan tidak ada yang bisa menjawab kapan tokonya buka.',
    sections: [
      { id: 'enak', title: 'Mitos yang lahir dari keberhasilan', body:
        p('Mitos ini istimewa karena berasal dari pengalaman baik. Kamu pernah terjebak di tugas raksasa, lalu memecahnya, dan semuanya membaik. Wajar kalau kemudian muncul kesimpulan: kalau kecil itu bagus, lebih kecil pasti lebih bagus.',
          'Memindahkan tiket ke kolom Selesai juga menyenangkan. Sepuluh perpindahan sehari terasa lebih produktif daripada satu. Tanpa sadar kamu mulai memotong demi rasa itu, sementara yang diterima pembeli tidak bertambah.',
          'Alat papan tugas ikut mendorongnya. Ada grafik jumlah kartu selesai, ada bunyi kecil, ada warna hijau. Semuanya menghitung perpindahan, dan tidak satu pun tahu apakah seseorang tertolong.',
          'Seperti obat, ukuran kecil bekerja pada takaran tertentu.') },
      { id: 'ongkos', title: 'Setiap tiket membawa ongkos tetap', body:
        p('Sekecil apa pun isinya, tiket harus ditulis, dibaca, diurutkan, dipindahkan, dan ditutup. Mungkin ada pemeriksaan kode dan pengujian yang ikut berjalan. Ongkos ini tidak mengecil ketika isinya mengecil.') +
        range('Mengurus dibanding mengerjakan', 'Angka contoh dengan asumsi mengurus satu tiket memakan sekitar 10 menit.', 'menit', 400,
          { name: '1 tiket: mengurus', from: 0, to: 10 },
          { name: '1 tiket: mengerjakan', from: 0, to: 300 },
          { name: '30 tiket: mengurus', from: 0, to: 300, note: 'pekerjaannya tetap 300' }) +
        p('Pada contoh itu, pekerjaan yang sama dibayar dua kali lipat ketika dipecah menjadi tiga puluh. Belum terhitung pikiran yang terputus setiap kali kamu membuka papan untuk mengambil kartu berikutnya.') },
      { id: 'hilang', title: 'Yang hilang: gambaran besarnya', body:
        p('Ongkos yang lebih mahal sulit dihitung. Di antara empat puluh tiket mungil, tidak satu pun berbunyi “pembeli bisa memesan satu barang”. Setiap orang menyelesaikan bagiannya dengan benar, lalu tombol pesan ternyata tidak terhubung ke keranjang karena tidak ada tiket yang menyebut sambungannya.',
          'Orang yang menunggu juga kehilangan pegangan. Pemilik toko melihat angka 32 dari 40 dan mengira tokonya hampir buka. Kamu kembali ke penyakit lama dengan kostum baru: ramai bergerak, belum ada yang bisa dicoba.',
          'Pemotongan yang terlalu halus juga mengunci cara pengerjaan. Tiket “beri warna tombol” sudah memutuskan bahwa akan ada tombol. Orang yang mengerjakannya kehilangan ruang untuk menemukan cara yang lebih sederhana, misalnya satu tautan ke percakapan dengan penjual.') +
        table(['Potongan', 'Terlalu besar', 'Pas', 'Terlalu kecil'],
          ['Halaman barang', 'Seluruh toko', 'Pembeli bisa melihat satu barang dan harganya', 'Atur jarak judul'],
          ['Pemesanan', 'Modul transaksi', 'Pembeli bisa memesan satu barang', 'Tambah ikon keranjang'],
          ['Pengiriman', 'Integrasi logistik', 'Pembeli bisa memilih satu kurir', 'Ubah teks “kurir”']) },
      { id: 'henti', title: 'Garis berhentinya', body:
        p('Berhentilah memotong ketika dua syarat ini sudah terpenuhi: ' + b('bisa selesai dalam sehari, dan bisa dicoba seseorang.') + ' Memotong lagi setelah itu biasanya merusak syarat kedua.') +
        fig('Potong lagi atau berhenti?', 'Dua pertanyaan, dibaca berurutan.',
          row(ask('Selesai sehari?'), arr('ya'), ask('Bisa dicoba?'), arr('ya'), node('Berhenti', 'Mulai kerjakan', true))) +
        p('Langkah kerja di dalam satu tugas tetap boleh ditulis. Buat daftar centang di badan tiketnya, atau di kertas sebelah papan ketik: tombol, warna, jarak, pesan galat. Daftar itu milikmu, tidak perlu masuk ke papan bersama, dan boleh berubah sesuka hati tanpa rapat.') },
      { id: 'benar', title: 'Kapan sangat kecil itu tepat', body:
        ul('Perubahan kode yang dikirim untuk diperiksa rekan memang nyaman kalau kecil. Satu tiket boleh berisi beberapa kiriman kode yang mungil.',
          'Kamu sedang macet atau baru kembali setelah lama libur. Langkah sepuluh menit bisa menghidupkan lagi iramanya.',
          'Risikonya tinggi. Mengubah data pembayaran setahap demi setahap, dengan pemeriksaan di tiap tahap, lebih aman daripada satu lompatan.',
          'Rekan baru sedang belajar mengenal sistem dan butuh umpan balik cepat.') +
        p('Kesamaannya: potongan sangat kecil itu punya alasan yang bisa disebut. Kalau alasannya hanya “biar kelihatan rapi”, kemungkinan ukurannya sudah lewat.') },
      { id: 'gabung', title: 'Berani menggabungkan', body:
        p('Tidak ada aturan yang melarang tiket disatukan lagi. Kumpulkan semua yang menyentuh hal yang sama, cari satu kalimat hasil yang menaungi mereka, lalu tutup sisanya. Papan dengan enam kartu yang jelas lebih mudah dibaca daripada empat puluh kartu yang benar.',
          'Untuk pekerjaan mencari tahu, jangan dicacah sama sekali. Tulis satu kartu, beri batas waktu, dan sebutkan keputusan yang harus keluar. Memotong ketidaktahuan menjadi delapan bagian tidak membuatnya lebih diketahui.',
          'Setelah papanmu lengang, coba tanyakan ulang pertanyaan pemilik toko tadi. Kapan bukanya? Kalau jawabannya bisa dibaca langsung dari judul kartu yang tersisa, takarannya sudah pas.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w07-35-mengukur-tiket-sebelum-mulai',
    title: 'Mengukur Satu Tiket Sebelum Kamu Mulai',
    excerpt: 'Ambil satu tiket voucher warung, lewatkan pada tiga pertanyaan, potong di tempat yang gagal, lalu periksa hasilnya sore hari. Lengkap dengan lembar isiannya.',
    tags: ['Perencanaan', 'Estimasi'],
    lead: 'Siapkan satu tiket yang akan kamu kerjakan besok. Di sini contohnya milik aplikasi pesan antar sebuah warung makan: “Voucher diskon.” Dua kata, dan kita akan mengukurnya sampai muat dalam satu hari.',
    sections: [
      { id: 'isi', title: 'Sebelum mengukur, keluarkan isinya', body:
        p('Dua kata tidak bisa diukur. Tulis dulu apa yang kamu bayangkan saat membacanya, tanpa disaring. Untuk voucher warung, daftarnya mungkin begini: pelanggan memasukkan kode, harga terpotong, voucher punya tanggal habis, satu orang satu kali, pemilik membuat kode sendiri, ada laporan pemakaian.',
          'Kemudian tulis satu kalimat hasil yang mewakili semuanya: “Pelanggan bisa memakai voucher dan pemilik bisa mengaturnya.” Kalimat itu jelek, dan memang itulah gunanya. Ia menampilkan ukuran sebenarnya di depan mata.') },
      { id: 'tiga', title: 'Lewatkan pada tiga pertanyaan', body:
        table(['Pertanyaan', 'Jawaban untuk voucher', 'Artinya'],
          ['Selesai sehari, termasuk rapat?', 'Tidak, ada enam hal', 'Pilih satu alur'],
          ['Bisa dicoba seseorang?', 'Ya, tetapi setelah semuanya jadi', 'Cari yang bisa dicoba duluan'],
          ['Satu kalimat tanpa “dan”?', 'Tidak', 'Belah di kata itu']) +
        p('Jawab dengan jujur dan cepat. Pertanyaan pertama paling sering dibohongi, jadi buka kalendermu. Kalau besok ada dua rapat dan jadwal piket, sisa waktunya mungkin tinggal setengah hari, dan ukuran tiketnya harus mengikuti.',
          'Pertanyaan kedua juga punya jebakan. “Bisa dicoba” harus menunjuk orang selain pembuatnya. Kalau satu-satunya yang mampu mencoba adalah kamu, dengan bantuan alat pengembang, jawabannya masih tidak.') },
      { id: 'potong', title: 'Potong di tempat yang gagal', body:
        p('Kata “dan” memberi belahan pertama: pelanggan memakai, pemilik mengatur. Pemilik bisa menunggu, karena untuk percobaan kamu boleh menaruh satu kode langsung di data.',
          'Sisi pelanggan masih gemuk. Tanyakan mana yang harus ada supaya hasilnya benar. Potongan harga harus tepat. Tanggal habis dan batas sekali pakai perlu ada sebelum voucher disebar ke umum, tetapi belum diperlukan untuk percobaan tertutup di warung.') +
        story('Voucher setelah dipotong', 'Setiap baris punya hasil yang bisa dilihat. Penyebaran ke umum baru terjadi setelah baris ketiga.',
          { at: 'Tugas 1', title: 'Pakai satu kode', text: 'Pelanggan bisa memasukkan satu kode dan melihat harga berkurang.', tag: 'besok', mood: 'up' },
          { at: 'Tugas 2', title: 'Tolak yang habis', text: 'Pelanggan bisa tahu kodenya sudah kedaluwarsa.' },
          { at: 'Tugas 3', title: 'Satu kali saja', text: 'Voucher yang sudah terpakai ditolak untuk akun yang sama.' },
          { at: 'Tugas 4', title: 'Buat sendiri', text: 'Pemilik bisa membuat satu kode baru.' }) +
        p('Catat syarat keamanannya di Tugas 1: hitungan potongan dilakukan di server, dan kodenya belum diumumkan. Tanpa catatan itu, seseorang bisa menganggap fiturnya siap dipasang di spanduk.') },
      { id: 'lembar', title: 'Isi lembar satu menit', body:
        p('Sekarang ulangi tiga pertanyaan untuk Tugas 1, lalu tuliskan lembar pendek ini di badan tiket.') +
        anatomy('Lembar untuk Tugas 1', 'Tiga potong kalimat sudah cukup untuk memulai pagi.',
          ['Pelanggan bisa memakai kode MAKANSIANG dan harganya turun 5.000.', 'Hasil. Kata “dan” di sini boleh, karena harga yang turun adalah akibat dari memakai kode.'],
          ['Dicoba oleh kasir warung pukul empat sore dengan satu pesanan uji.', 'Pencoba dan waktunya. Janji kecil ini menjagamu dari menambah hal lain.'],
          ['Belum ada: tanggal habis, batas pakai, laporan.', 'Batas. Kalau tanganmu mulai mengetik salah satunya, berhenti.']) +
        p('Perhatikan baris pertama. Aturan soal kata “dan” adalah alarm, dan kamu tetap yang memutuskan. Memakai kode tanpa perubahan harga tidak berarti apa-apa, jadi keduanya memang satu.') },
      { id: 'sore', title: 'Periksa lagi pada sore hari', body:
        p('Bagian ini sering dilompati, padahal di sinilah kemampuanmu mengukur bertambah. Lihat apakah tiketnya benar-benar pindah kolom. Kalau belum, tulis satu sebab, sespesifik mungkin.') +
        ul('“Harga ternyata dihitung di dua tempat.” Ada bagian sistem yang belum kamu kenal. Lain kali, sisihkan waktu melihat kode sebelum mengukur.',
          '“Kasirnya libur.” Tugasnya selesai, pencobanya belum. Sepakati orang cadangan.',
          '“Kutambahkan sekalian tanggal habisnya.” Ukurannya benar pada pagi hari dan melar pada siang hari.',
          '“Ada gangguan di server.” Sesekali memang begitu. Kalau hampir setiap hari, patokan satu harimu terlalu panjang.') },
      { id: 'daftar', title: 'Simpan untuk tiket berikutnya', body:
        checks('Sebelum memindahkan ke Dikerjakan',
          'Isi tiketnya sudah kutulis, tidak hanya kubayangkan.',
          'Kalender besok sudah kulihat.',
          'Hasilnya satu kalimat, dan kata “dan”-nya sudah kuperiksa.',
          'Ada nama pencoba dan jamnya.',
          'Ada baris “belum ada”.',
          'Syarat keamanan yang ditunda tertulis jelas.') +
        p('Cara ini berlebihan untuk pekerjaan sepuluh menit, dan kurang cocok untuk percobaan yang hasilnya belum bisa dibayangkan. Untuk percobaan, cukup tulis batas waktunya dan keputusan yang ingin diambil.',
          'Lakukan pada satu tiket dulu. Setelah beberapa kali, tiga pertanyaan itu akan berjalan sendiri di kepala saat kamu membaca sebuah judul, dan lembarnya tinggal dipakai untuk yang meragukan.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w07-36-kalau-besok-cuma-satu-yang-jadi',
    title: 'Kalau Besok Cuma Satu yang Jadi, Kamu Pilih Apa?',
    excerpt: 'Sebuah latihan memilih untuk pekerjaan terbesarmu saat ini. Jawabannya memperlihatkan siapa yang kamu pikirkan dan apa yang selama ini menahanmu.',
    tags: ['Refleksi', 'Prioritas'],
    lead: 'Besok sore laptopmu ditutup paksa. Dari pekerjaan terbesar yang sedang kamu pegang, hanya satu bagian kecil yang boleh selesai. Sisanya hilang dulu. Mana yang kamu selamatkan?',
    sections: [
      { id: 'jawab', title: 'Tulis sebelum membaca lanjutannya', body:
        p('Ambil kertas dan lengkapi kalimat ini dalam satu menit: ' + b('“Besok, [siapa] bisa [melakukan apa].”') + ' Jangan mencari jawaban terbaik. Jawaban pertama lebih jujur tentang apa yang sedang ada di kepalamu.',
          'Contohnya, kamu sedang membuat aplikasi untuk pengurus masjid yang mengatur jadwal, donasi, dan inventaris. Kalimatmu bisa berbunyi, “Besok, bendahara bisa mencatat satu donasi.” Bisa juga, “Besok, aku bisa merapikan struktur foldernya.” Keduanya akan kita baca, tanpa ada yang ditertawakan.',
          'Kalau lewat satu menit kertasnya masih kosong, tulis saja apa yang menghalangi. Mungkin pekerjaanmu belum punya bagian yang bisa berdiri sendiri, atau kamu merasa semua bagian sama pentingnya. Dua keadaan itu akan kita temui lagi di bawah.') },
      { id: 'siapa', title: 'Siapa yang ada di ruang pertama?', body:
        p('Lihat pelaku dalam kalimatmu.') +
        table(['Pelakunya', 'Yang mungkin terbaca'],
          ['Orang yang bisa kamu sebut namanya', 'Kamu tahu siapa yang menunggu'],
          ['“Pengguna” atau “admin”', 'Perannya jelas, orangnya belum terbayang'],
          ['Atasan atau pemberi proyek', 'Yang dikejar mungkin laporan kemajuan'],
          ['Kamu sendiri', 'Ada yang mengganggu cara kerjamu']) +
        p('Baris terakhir tidak selalu buruk. Kalau foldernya memang berantakan sampai kamu takut mengubah apa pun, membereskannya bisa menjadi langkah yang benar. Tanyakan saja: setelah rapi, apa hal pertama yang bisa kamu selesaikan untuk orang lain? Tulis kalimat keduanya sekarang juga.') },
      { id: 'senang', title: 'Siapa yang paling senang melihatnya?', body:
        p('Bayangkan wajah orang itu besok sore. Apa yang berhenti ia lakukan? Bendahara mungkin tidak perlu lagi menyalin amplop ke buku pada malam hari. Kalau kamu bisa menyebut satu kerepotan yang hilang, pilihanmu kuat.',
          'Kalau yang muncul hanya “ia akan senang karena ada kemajuan”, gali sekali lagi. Rasa senang semacam itu bertahan sampai pertanyaan berikutnya, sedangkan malam yang kembali kosong akan ia ingat.',
          'Letakkan juga dua atau tiga calon lain di peta berikut. Membandingkan beberapa pilihan sekaligus membuat alasanmu lebih mudah terlihat daripada membela satu pilihan sendirian.') +
        quad('Petakan calonmu', 'Kotak yang disorot layak didahulukan. Kotak kiri atas butuh dipotong lagi.', ['Lama', 'Bisa sehari'], ['Banyak menolong', 'Sedikit menolong'],
          [['Potong lagi', 'Laporan donasi setahun'], ['Kerjakan besok', 'Catat satu donasi'], ['Tunda', 'Peta inventaris'], ['Sela waktu', 'Ganti logo']], 1) },
      { id: 'tahan', title: 'Kenapa belum dikerjakan sampai sekarang?', body:
        p('Ini pertanyaan yang paling banyak bercerita. Kalau bagian itu sepenting jawabanmu, seharusnya ia sudah jadi. Cari alasan yang paling dekat.') +
        ul(b('“Harus ada yang lain dulu.”') + ' Periksa apakah itu benar, atau bisa diganti data yang kamu masukkan sendiri untuk sementara.',
          b('“Terlalu sepele, nanti saja.”') + ' Kamu sedang menilai dari sulitnya membuat. Orang yang menunggu menilai dari seringnya memakai.',
          b('“Tidak ada yang memintanya.”') + ' Mungkin orangnya mengira kamu sudah tahu. Tanyakan langsung.',
          b('“Aku menghindari bagian yang tidak kumengerti.”') + ' Jawaban yang berani. Beri batas setengah hari untuk mencari tahu, supaya ketakutannya punya ukuran.',
          b('“Aku baru sadar sekarang.”') + ' Itu alasan yang sah, dan latihan ini sudah membayar dirinya.') },
      { id: 'banding', title: 'Cocokkan dengan orang yang menunggu', body:
        p('Pilihanmu masih berupa dugaan. Ajukan pertanyaan yang sama kepada orang yang akan memakainya, tanpa menyebut jawabanmu lebih dulu:') +
        quote('“Kalau besok cuma ada satu bagian yang jadi, kamu mau yang mana?”') +
        p('Kalau jawabannya sama, kamu boleh berangkat dengan tenang. Kalau berbeda, jangan buru-buru mengganti atau membela. Tanyakan kejadian yang membuatnya memilih itu. Barangkali bendahara lebih menginginkan daftar yang bisa ditempel di papan pengumuman, karena jamaah terus bertanya.',
          'Kalau ia menjawab “semuanya”, tawarkan dua pilihan yang konkret. Memilih di antara dua hal jauh lebih mudah daripada memilih dari udara kosong.',
          'Perbedaan jawaban di antara kalian berdua layak dicatat. Kalau dugaanmu sering berbeda, artinya percakapan semacam ini perlu lebih sering terjadi, dan cukup beberapa menit setiap kalinya.') },
      { id: 'langkah', title: 'Kerjakan jawaban itu', body:
        p('Satu langkahmu: ambil kalimat yang sudah dicocokkan tadi, jadikan judul tugas pertama besok pagi, dan beri tahu orangnya kapan ia bisa mencoba. Jangan membuka bagian lain sebelum ia duduk di depan layar.',
          'Simpan kertasnya. Setelah bagian itu selesai, ajukan lagi pertanyaan yang sama untuk hari berikutnya. Pekerjaan sebesar apa pun ternyata bisa dijalani dengan satu pertanyaan yang diulang.',
          'Kalau suatu hari kamu bingung memilih karena tidak ada lagi yang terasa mendesak, kabar itu juga menyenangkan. Mungkin yang penting memang sudah jadi.') },
    ],
  },
];
