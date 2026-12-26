import { p, ul, ol, b, quote, table, vs, checks, story, chat, screens, range, fig, node, arr, row, ask, cycle, dots, iceberg } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w01-07-sejam-juga-jadi',
    title: '“Sejam Juga Jadi”: Saat Jalan Belum Berarti Selesai',
    excerpt: 'Tombolnya jalan dalam empat puluh menit, dan semua orang mengira pekerjaan beres. Lihat jarak antara “jalan di layarku” dan “aman dipakai orang lain”.',
    tags: ['Estimasi', 'Testing'],
    lead: 'Kamu menjanjikan satu jam, lalu tombolnya jalan dalam empat puluh menit. Rasanya seperti menang. Yang baru saja selesai sebenarnya adalah bagian yang paling mudah.',
    sections: [
      { id: 'menang', title: 'Kemenangan empat puluh menit', body:
        p('Tugasnya menambah tombol Batal di halaman pesanan. Kamu menyalin tombol Lacak yang sudah ada, mengganti tulisannya, lalu menyambungkannya ke perintah yang mengubah status menjadi “dibatalkan”. Kamu membuat satu pesanan uji, menekan tombolnya, dan statusnya berubah.',
          'Tidak ada yang ceroboh dari langkah itu. Membuat versi yang jalan secepat mungkin adalah cara kerja yang sehat, karena kamu segera tahu apakah jalurnya masuk akal.',
          'Kekeliruan baru terjadi pada kalimat berikutnya, ketika “jalan” dibaca sebagai “selesai”. Kamu mengatakannya kepada dirimu sendiri, lalu kepada orang lain, dan sejak itu semua rencana disusun di atasnya.') },
      { id: 'yang-diuji', title: 'Apa yang sebenarnya sudah terbukti', body:
        p('Pesanan ujimu punya ciri khusus: baru dibuat, belum dibayar, dan milikmu sendiri. Itu keadaan paling ramah dari seluruh kemungkinan. Tidak ada uang yang perlu kembali, tidak ada barang yang sudah dikemas, dan tidak ada orang lain yang sedang mengubah pesanan yang sama.') +
        iceberg('Satu percobaan yang berhasil', 'Percobaan pertama menyentuh bagian atas. Sisanya masih berupa dugaan.', 'Pesanan baru, belum dibayar, milik sendiri: berhasil',
          'Pesanan yang sudah dibayar', 'Barang yang sedang dikemas', 'Pesanan milik orang lain', 'Tombol yang ditekan dua kali', 'Koneksi yang putus di tengah jalan') +
        p('Dugaan pertama sering terasa benar karena kamu mengujinya di tempat yang paling mudah. Tempat itu dipilih tanpa sadar: membuat pesanan uji yang belum dibayar memang butuh usaha paling sedikit.') },
      { id: 'jarak', title: 'Jarak dari “jalan” ke “selesai”', body:
        p('Akan membantu kalau kamu punya kata berbeda untuk tahap yang berbeda. Empat tahap berikut cukup untuk kebanyakan fitur:') +
        fig('Empat tahap sebuah fitur', 'Percobaan empat puluh menit tadi berhenti di kotak pertama.',
          row(node('Jalan', 'Berhasil di satu keadaan'), arr(), node('Benar', 'Aturan tiap keadaan terpenuhi'), arr(), node('Tahan', 'Gagal dengan cara yang aman'), arr(), node('Selesai', 'Dirilis dan orang yang terdampak tahu', true))) +
        ul(b('Jalan') + ' menjawab apakah cara ini mungkin.',
          b('Benar') + ' menjawab apakah hasilnya sesuai untuk setiap tahap pesanan, termasuk kapan tombol harus hilang.',
          b('Tahan') + ' menjawab apa yang terjadi ketika sesuatu gagal. Status sudah berubah, tetapi permintaan pengembalian dana tidak terkirim. Lalu?',
          b('Selesai') + ' menjawab apakah layanan pelanggan, gudang, dan pembeli bisa memakainya tanpa bertanya padamu.') },
      { id: 'angka', title: 'Kenapa angkanya selalu dari tahap pertama', body:
        p('Saat ditanya “berapa lama?”, kepalamu memutar film tentang menulis kode. Film itu jelas karena sering kamu lakukan. Mencari aturan, menunggu jawaban, menguji keadaan aneh, dan memberi kabar tidak masuk ke dalam film, sehingga tidak masuk ke angkanya.') +
        range('Tombol yang sama, tiga pertanyaan', 'Angka contoh. Rentangnya melebar karena ada keputusan yang belum dibuat.', 'jam', 40,
          { name: 'Sampai jalan', from: 1, to: 2, note: 'pesanan belum dibayar' },
          { name: 'Sampai benar', from: 8, to: 20, note: 'semua tahap pesanan' },
          { name: 'Sampai selesai', from: 16, to: 40, note: 'termasuk uji dan rilis' }) +
        p('Jadi “sejam” tidak bohong. Itu jawaban yang tepat untuk pertanyaan yang tidak diajukan. Peminta bertanya kapan pembeli bisa memakainya, dan kamu menjawab kapan layarnya berubah.') },
      { id: 'cara', title: 'Cara menjawab yang tetap cepat', body:
        p('Kamu tidak perlu berhenti membuat versi cepat. Manfaatkan ia sebagai alat untuk menemukan pertanyaan, lalu sebut tahapnya dengan terang.') +
        ol('Sebutkan tahap saat memberi angka: “Satu jam untuk percobaan pertama. Waktu sampai bisa dirilis kusebut setelah itu.”',
          'Setelah percobaan berhasil, tulis tiga keadaan yang belum kamu sentuh. Tulis sebelum memberi kabar kepada siapa pun.',
          'Cari keadaan yang paling mungkin menggagalkan rencana, lalu coba itu lebih dulu. Untuk tombol Batal, pilih pesanan yang sudah dibayar.',
          'Beri perkiraan kedua dengan rentang, dan sebutkan keputusan yang bisa mempersempitnya.') +
        p('Dengan urutan ini, kabar buruk muncul di hari pertama. Pada hari pertama, kabar buruk masih berupa informasi. Pada hari rilis, ia menjadi masalah.') },
      { id: 'batas', title: 'Kapan “jalan” memang sudah cukup', body:
        p('Ada pekerjaan yang boleh berhenti di tahap pertama. Skrip sekali pakai untuk merapikan berkasmu, contoh untuk dibahas dalam rapat, atau percobaan yang akan dibuang tidak perlu ditahan sampai kuat.',
          'Syaratnya, semua orang tahu bahwa itu memang akan dibuang. Percobaan punya kebiasaan buruk: begitu terlihat berguna, seseorang akan mulai memakainya. Kalau itu terjadi, kembalikan ia ke jalur empat tahap tadi.',
          'Untuk fitur yang menyentuh uang, stok, atau data orang lain, simpan satu kalimat pengingat: ' + b('yang berhasil baru satu keadaan, dan aku tahu keadaan yang mana.')) },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w01-08-empat-puluh-menit-yang-menipu',
    title: 'Empat Puluh Menit yang Menipu: Selesai Lebih Cepat dari Janji',
    excerpt: 'Selesai lebih cepat terasa seperti bukti bahwa pekerjaannya mudah. Kenali tanda bahwa kamu baru menyentuh satu keadaan, dan cegah kabarnya menyebar.',
    tags: ['Testing', 'Kebiasaan kerja'],
    lead: 'Janjimu satu jam, jamnya baru berjalan empat puluh menit, dan tombolnya sudah jalan. Dua puluh menit yang tersisa itu lebih berharga daripada kelihatannya.',
    sections: [
      { id: 'rasa', title: 'Rasa lega yang datang terlalu awal', body:
        p('Kamu menekan tombol Batal, status pesanan berubah, dan bahumu turun sedikit. Lebih cepat dari janji. Tanganmu sudah bergerak mengambil tangkapan layar karena kabar baik enak dibagikan selagi hangat.',
          'Rasa lega itu wajar. Sayangnya, ia muncul karena ketidakpastian ' + b('terasa') + ' hilang, dan perasaan tidak tahu apa pun tentang pesanan yang sudah dibayar. Kecepatan juga ikut berbisik bahwa pekerjaannya memang semudah dugaanmu.',
          'Ada dua penjelasan untuk pekerjaan yang selesai jauh lebih cepat. Pertama, memang mudah. Kedua, ada bagian yang belum kamu temui. Dari kursimu, keduanya terasa persis sama.') },
      { id: 'berantai', title: 'Apa yang bergerak setelah kamu mengabari', body:
        p('Seandainya gambar itu kamu kirim sekarang, inilah urutan yang sangat mungkin terjadi:') +
        story('Satu gambar menjadi pengumuman', 'Jamnya contoh. Tidak ada satu orang pun yang berniat buruk di sepanjang jalan ini.',
          { at: '10.40', title: 'Tombol jalan', text: 'Dicoba pada satu pesanan milikmu, belum dibayar.', tag: 'satu keadaan' },
          { at: '10.42', title: 'Gambar terkirim', text: 'Kamu menulis “sudah jalan ya”. Bagimu artinya percobaan pertama berhasil.', mood: 'up' },
          { at: '10.45', title: 'Diteruskan', text: 'Peminta mengabari layanan pelanggan: besok pembeli bisa batal sendiri.', mood: 'up' },
          { at: '14.00', title: 'Dijanjikan ke pembeli', text: 'Layanan pelanggan meminta beberapa orang menunggu sampai besok.', tag: 'keluar kantor' },
          { at: '16.10', title: 'Kamu mencoba pesanan lunas', text: 'Status berubah, uangnya tidak ke mana-mana.', tag: 'terlambat', mood: 'down' }) +
        p('Pada pukul 10.40 masalah ini hanya milikmu. Pada pukul 16.10 ia sudah menjadi milik tiga pihak, dan salah satunya adalah pembeli.') },
      { id: 'tanda', title: 'Tanda bahwa kamu baru melihat satu sisi', body:
        p('Sebelum percaya pada kecepatan, cocokkan dengan daftar ini:') +
        ul('Data yang kamu pakai baru saja kamu buat sendiri.',
          'Kamu masuk dengan akun yang punya semua izin.',
          'Kamu tahu persis urutan tombol yang harus ditekan, dan hanya menekan dalam urutan itu.',
          'Kamu belum pernah melihat pesan gagalnya muncul.',
          'Selama mengerjakan, tidak ada satu pertanyaan pun yang perlu kamu ajukan ke orang lain.') +
        p('Tanda terakhir paling mudah terlewat. Fitur yang menyentuh uang dan pesanan hampir selalu menyimpan aturan yang hanya diketahui bagian lain. Kalau kamu tidak bertanya, bisa jadi kamu sudah menebak tanpa menyadarinya.') },
      { id: 'sepuluh', title: 'Pakai sepuluh menit dari sisa waktumu', body:
        p('Kamu masih punya dua puluh menit sebelum janji satu jam itu habis. Pakai separuhnya sebelum memberi kabar.') +
        ol(b('Dua menit: sebutkan keadaan yang sudah dicoba.') + ' Tulis lengkap, misalnya “pesanan baru, belum dibayar, akunku sendiri, satu barang”.',
          b('Tiga menit: ubah satu kata.') + ' Ganti “belum dibayar” menjadi “sudah dibayar”. Ganti “akunku” menjadi “akun orang lain”. Setiap penggantian adalah satu percobaan baru.',
          b('Empat menit: coba yang paling menakutkan.') + ' Jangan mulai dari yang paling mudah. Kamu ingin tahu secepatnya apakah rencananya runtuh.',
          b('Satu menit: tulis hasilnya.') + ' Sudah dicoba, belum dicoba, dan perlu ditanyakan.') +
        p('Dengan contoh tombol Batal, langkah ketiga biasanya langsung menghasilkan temuan. Kamu menekan Batal pada pesanan yang lunas, statusnya berubah, dan kamu tidak bisa menjawab ke mana uangnya pergi. Lebih baik terdiam sekarang daripada nanti di depan pembeli.') },
      { id: 'kabar', title: 'Kabari dengan bentuk yang tepat', body:
        p('Kamu tetap boleh memberi kabar baik. Bedanya, kabar itu membawa batasnya sendiri.') +
        chat('Kabar baik yang tidak lari sendirian', 'Peminta tetap senang, dan tahu apa yang belum boleh diumumkan.',
          { who: 'Kamu', text: 'Percobaan pertama berhasil untuk pesanan yang belum dibayar. Untuk yang sudah dibayar, uangnya belum kembali. Jangan diumumkan dulu ya.', me: true },
          { who: 'Operasional', text: 'Oh iya, soal uang belum kepikiran. Siapa yang perlu ditanya?' },
          { who: 'Kamu', text: 'Bagian keuangan. Kuajak ngobrol siang ini, sore kukabari.', me: true }) +
        p('Kalau pengumumannya terlanjur menyebar, hubungi langsung orang yang meneruskannya. Minta ia menarik janji itu dengan kalimat yang kamu siapkan, supaya ia tidak perlu mengarang penjelasan.') },
      { id: 'cepat', title: 'Kadang cepat memang cepat', body:
        p('Tidak semua pekerjaan yang selesai lebih awal menyimpan jebakan. Polanya mungkin sudah pernah kamu buat, atau perubahannya berhenti di tampilan. Dalam keadaan itu, sepuluh menit tadi akan berakhir tanpa temuan dan kamu bisa mengirim kabar dengan yakin.',
          'Nilainya ada di kedua hasil. Kalau ada masalah, kamu menemukannya lebih dulu. Kalau tidak ada, kata “jalan” yang kamu kirim punya dasar yang bisa kamu jelaskan.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w01-09-tangkapan-layar-adalah-janji',
    title: 'Tangkapan Layar Adalah Janji yang Tidak Kamu Tulis',
    excerpt: 'Bagimu gambar itu berarti “sudah sampai sini”. Bagi penerimanya berarti “sudah jadi”. Satu kalimat tambahan cukup untuk menyamakan artinya.',
    tags: ['Komunikasi', 'Kolaborasi'],
    lead: 'Gambar layar yang kamu kirim dibaca oleh orang yang tidak melihat kodenya, tidak tahu data ujinya, dan sedang menunggu kabar bahagia.',
    sections: [
      { id: 'dua-arti', title: 'Satu gambar, dua arti', body:
        p('Kamu mengirim gambar halaman pesanan dengan tombol baru. Dalam kepalamu, gambar itu punya catatan kaki panjang: datanya buatan, tombolnya baru dicoba sekali, dan pesan gagalnya belum ada.',
          'Penerima tidak melihat catatan kaki itu. Ia melihat halaman yang ia kenal, dengan tombol yang ia minta, di tempat yang benar. Kesimpulannya masuk akal: sudah jadi.') +
        vs('Gambar yang sama, dibaca dua orang', 'Yang kamu maksud', 'Yang diterima',
          ['Percobaan pertama berhasil', 'Fiturnya sudah ada'],
          ['Tampilannya kira-kira begini', 'Tampilannya sudah final'],
          ['Jalan di komputerku', 'Jalan untuk semua orang'],
          ['Tolong beri masukan', 'Silakan diumumkan']) +
        p('Tidak ada pihak yang salah baca. Gambar memang tidak punya tempat untuk menulis “belum”.') },
      { id: 'kenapa', title: 'Kenapa gambar terasa lebih pasti daripada kata', body:
        p('Kalimat “lagi kukerjakan” jelas menunjukkan proses. Gambar menunjukkan keadaan, dan keadaan terasa sudah terjadi. Kita terbiasa menganggap apa yang terlihat sebagai bukti.',
          'Tangkapan layar juga dibuat dari sudut terbaik. Kamu tidak akan memotret layar saat datanya berantakan. Tanpa niat menipu, kamu memilih satu momen ketika semuanya rapi, lalu momen itu mewakili seluruh pekerjaan.',
          'Terakhir, gambar mudah diteruskan. Penjelasan yang kamu tulis di pesan sebelumnya tertinggal di percakapan pertama, sedangkan gambarnya berpindah ke grup lain sendirian. Karena itu prinsipnya: ' + b('anggap setiap gambar akan dibaca tanpa kehadiranmu.')) },
      { id: 'layar', title: 'Yang tidak pernah ikut terpotret', body:
        p('Aplikasi yang baik punya beberapa wajah. Gambar yang kamu kirim biasanya hanya memuat satu:') +
        screens('Empat wajah satu tombol Batal', 'Peminta hampir selalu menerima gambar yang pertama saja.',
          { name: 'Berhasil', state: 'ok', text: 'Pesanan dibatalkan' },
          { name: 'Menunggu', state: 'loading', text: 'Membatalkan pesanan…' },
          { name: 'Gagal', state: 'error', text: 'Belum bisa dibatalkan', button: 'Coba lagi' },
          { name: 'Kosong', state: 'empty', text: 'Belum ada pesanan' }) +
        p('Kalau tiga wajah lain belum dibuat, itulah informasi yang paling dibutuhkan penerima. Ia sedang memutuskan kapan boleh memberi tahu orang lain.') },
      { id: 'kalimat', title: 'Satu kalimat yang menyamakan arti', body:
        p('Pemecahannya tidak perlu formulir. Sertakan satu kalimat berisi ' + b('apa yang belum dicoba') + ', dan letakkan sedekat mungkin dengan gambarnya.') +
        ul('“Baru dicoba untuk pesanan yang belum dibayar. Yang lunas belum.”',
          '“Tampilan sudah, datanya masih contoh.”',
          '“Ini untuk minta pendapat soal letak tombol. Fungsinya belum ada.”') +
        p('Kalimat ketiga berguna karena menyebut tanggapan apa yang kamu butuhkan. Tanpa itu, kamu meminta masukan tentang letak dan menerima ucapan selamat.',
          'Kalau gambarnya berpeluang diteruskan, tulis penandanya di atas gambar itu sendiri: “CONTOH, belum bisa dipakai”. Tulisan di dalam gambar ikut pergi ke mana pun gambarnya pergi.') },
      { id: 'dapur', title: 'Prinsip yang sama di luar aplikasi', body:
        p('Arsitek sudah lama mengenal masalah ini. Gambar tiga dimensi sebuah rumah bisa tampak seperti foto sungguhan, lengkap dengan cahaya sore dan pohon di halaman. Klien yang melihatnya mudah merasa rumah itu tinggal dibangun, padahal perhitungan strukturnya belum selesai.',
          'Hal serupa terjadi ketika toko kue mengirim foto contoh kue ulang tahun. Pembeli menganggapnya sebagai hasil yang akan diterima. Toko yang hati-hati menulis “warna bisa sedikit berbeda”. Kalimat pendek itu mencegah pertengkaran di hari ulang tahun.',
          'Benang merahnya, semakin rapi sebuah contoh terlihat, semakin jelas pula status yang harus ditulis di sebelahnya.') },
      { id: 'batas', title: 'Kapan gambar boleh dikirim apa adanya', body:
        p('Di antara rekan satu tim yang mengerjakan hal yang sama, gambar setengah jadi adalah bahasa sehari-hari. Semua orang tahu cara membacanya, dan menambahkan peringatan pada setiap kiriman hanya akan membuat bising.',
          'Aturannya mengikuti penerima. Makin jauh ia dari pekerjaanmu, makin perlu kalimat tambahan itu. Pertimbangkan juga ke mana gambarnya bisa berlanjut: percakapan berdua yang tampak aman bisa menjadi pengumuman dalam dua ketukan.',
          'Jangan sampai prinsip ini membuatmu takut memperlihatkan pekerjaan yang belum matang. Menunjukkan sesuatu lebih awal tetap cara terbaik untuk menemukan salah paham. Kirim saja, bersama batasnya. Kalau kamu ragu kalimatnya sudah cukup, bayangkan penerima membaca pesan itu keras-keras di rapat. Apakah peserta lain akan tahu apa yang belum selesai?') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w01-10-sudah-kucoba-jalan',
    title: 'Mitos: “Sudah Kucoba, Jalan” Berarti Sudah Benar',
    excerpt: 'Percobaan yang berhasil hanya membuktikan satu keadaan. Pahami kenapa kalimat ini terasa meyakinkan, berapa biayanya, dan pertanyaan penggantinya.',
    tags: ['Testing', 'Kualitas'],
    lead: '“Di tempatku jalan.” Kalimat itu hampir selalu jujur, dan karena jujur, ia lebih sulit dibantah daripada kebohongan.',
    sections: [
      { id: 'meyakinkan', title: 'Buktinya nyata, kesimpulannya kejauhan', body:
        p('Mitos ini kuat karena bertumpu pada pengalaman langsung. Kamu tidak menduga. Kamu menekan tombolnya sendiri dan melihat hasilnya dengan mata sendiri.',
          'Yang meleset adalah lompatan setelahnya. Dari “jalan pada pesanan ini” kamu berpindah ke “jalan”, dan dari sana ke “benar”. Dua kata penting hilang di tengah jalan: ' + b('pesanan ini') + '.',
          'Ada perbedaan lain yang halus. “Jalan” berarti sesuatu terjadi tanpa pesan kesalahan. “Benar” berarti yang terjadi memang seharusnya terjadi. Tombol Batal yang mengubah status tanpa mengembalikan uang berjalan dengan mulus, dan hasilnya tetap keliru.') },
      { id: 'pilihan', title: 'Kamu memilih ujian yang bisa kamu lulusi', body:
        p('Saat mencoba buatan sendiri, kamu membawa pengetahuan yang tidak dimiliki pemakai. Kamu tahu kolom mana yang harus diisi dulu. Kamu tahu tombolnya jangan ditekan dua kali. Datamu bernama “Tes 1” dengan alamat pendek dan harga bulat.') +
        dots('Seberapa ramah keadaan ujimu', 'Makin banyak titik, makin mudah fitur terlihat berhasil. Perbandingan kasar, tanpa angka pengukuran.',
          ['Data buatanmu hari ini', 5, 'Rapi, lengkap, sesuai aturan terbaru.'],
          ['Data buatan rekanmu', 3, 'Ada kebiasaan yang tidak kamu duga.'],
          ['Salinan data lama yang disamarkan', 2, 'Ada kolom kosong dan format zaman dulu.'],
          ['Pemakai yang terburu-buru', 1, 'Menekan dua kali, lalu menutup aplikasi.']) +
        p('Sebagian besar dari kita berhenti di baris pertama, lalu heran ketika keluhan datang dari baris terakhir.') },
      { id: 'harga', title: 'Siapa yang membayar selisihnya', body:
        p('Keadaan yang tidak kamu coba tetap akan dicoba. Pertanyaannya hanya oleh siapa. Kalau bukan kamu, mungkin rekan penguji. Kalau bukan mereka, pembeli yang uangnya tertahan pada malam hari.') +
        table(['Ditemukan oleh', 'Yang perlu dilakukan'],
          ['Kamu, sebelum memberi kabar', 'Perbaiki, lalu lanjut'],
          ['Rekan saat meninjau', 'Perbaiki, jelaskan, tinjau ulang'],
          ['Penguji menjelang rilis', 'Perbaiki, uji ulang, mungkin geser jadwal'],
          ['Pembeli', 'Perbaiki, pulihkan datanya, minta maaf, jawab keluhan']) +
        p('Kodenya bisa jadi sama di setiap baris, misalnya satu pemeriksaan status. Yang bertambah adalah semua hal di sekelilingnya.') },
      { id: 'ganti', title: 'Pertanyaan yang lebih berguna', body:
        p('Ganti “sudah kucoba?” dengan dua pertanyaan: ' + b('keadaan apa yang belum kucoba, dan siapa yang akan menemukannya lebih dulu?'),
          'Pertanyaan pertama memaksamu membuat daftar. Pertanyaan kedua mengurutkannya. Keadaan yang akan ditemui banyak pembeli pada jam pertama naik ke atas. Keadaan yang hanya muncul setahun sekali dan mudah dipulihkan boleh turun ke bawah.',
          'Untuk menemukan isi daftarnya, ubah satu unsur dari percobaanmu:') +
        ul(b('Orangnya:') + ' akun lain, tanpa izin, atau belum masuk.',
          b('Datanya:') + ' kosong, sangat panjang, sudah lama, atau jumlahnya nol.',
          b('Waktunya:') + ' ditekan dua kali, dua orang bersamaan, atau tepat saat statusnya berubah.',
          b('Lingkungannya:') + ' ponsel kecil, koneksi lambat, atau aplikasi ditutup di tengah proses.') +
        p('Laporanmu pun berubah. Dari “sudah kucoba, jalan” menjadi “jalan untuk pesanan belum dibayar dan sudah dibayar; yang sedang dikemas belum kucoba”. Kalimatnya sedikit lebih panjang, dan orang lain langsung tahu di mana bisa membantu.') },
      { id: 'kecuali', title: 'Kapan satu percobaan memang cukup', body:
        p('Mitos ini benar ketika keadaannya memang hanya satu. Memperbaiki salah ketik pada judul halaman, lalu melihat judulnya sudah betul, adalah bukti yang memadai. Skrip yang akan dijalankan sekali pada satu berkas juga cukup diuji pada salinan berkas itu.',
          'Satu percobaan juga bernilai sebagai awal. Kalau keadaan termudah saja gagal, tidak ada gunanya menguji yang lain.',
          'Perlu diingat pula bahwa menguji semuanya tidak mungkin. Aplikasi sekecil apa pun punya terlalu banyak kombinasi. Pengujian bisa menunjukkan adanya kesalahan dan menaikkan keyakinanmu, tetapi tidak membuktikan bahwa kesalahan sudah habis. Karena itu tujuannya adalah memilih dengan sadar, lalu mengatakan apa yang tidak dipilih.') },
      { id: 'pakai', title: 'Coba pada pekerjaan terakhirmu', body:
        p('Ingat fitur terakhir yang kamu nyatakan jalan. Tulis keadaan yang kamu coba dalam satu kalimat lengkap: siapa, data apa, kapan, di perangkat apa. Lalu ganti satu unsurnya dan coba lagi.',
          'Kalau hasilnya tetap benar, keyakinanmu bertambah dengan biaya beberapa menit. Kalau tidak, kamu baru saja mendahului seseorang yang akan menemukannya pada waktu yang jauh lebih buruk.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w01-11-empat-pesanan-uji',
    title: 'Empat Pesanan Uji: Cara Mencoba Fitur di Setiap Tahap Data',
    excerpt: 'Satu fitur, empat tahap hidup data, dan satu tabel harapan. Metode singkat untuk menemukan aturan yang belum ditulis sebelum kamu berkata “jalan”.',
    tags: ['Testing', 'Aplikasi bisnis'],
    lead: 'Pesanan yang baru dibuat dan pesanan yang sudah di tangan kurir memakai halaman yang sama. Fiturmu harus bersikap benar pada keduanya.',
    sections: [
      { id: 'gagasan', title: 'Data punya umur', body:
        p('Hampir semua data penting dalam aplikasi bergerak melewati tahap. Pesanan dibuat, dibayar, dikemas, lalu dikirim. Pengajuan cuti ditulis, diajukan, disetujui, lalu dijalani. Setiap perpindahan mengubah apa yang masih boleh dilakukan.',
          'Percobaan pertama hampir selalu memakai data yang baru lahir, karena itulah yang paling mudah dibuat. Metode empat pesanan uji memaksa kamu melangkah lebih jauh: ' + b('siapkan satu contoh untuk setiap tahap, lalu coba fitur yang sama pada semuanya.')) +
        fig('Empat tahap sebuah pesanan', 'Makin ke kanan, makin banyak orang dan uang yang sudah terlibat.',
          row(node('Baru dibuat', 'Belum dibayar'), arr('bayar'), node('Sudah dibayar', 'Uang sudah masuk'), arr('kemas'), node('Dikemas', 'Gudang bekerja'), arr('serah'), node('Dikirim', 'Di tangan kurir', true))) },
      { id: 'siapkan', title: 'Langkah 1: siapkan datanya', body:
        p('Buat empat pesanan di lingkungan uji dan beri tanda yang mudah dikenali. Usahakan mencapai setiap tahap lewat alur aplikasi yang sebenarnya, termasuk pembayaran dalam mode uji. Mengubah status langsung di basis data memang lebih cepat, tetapi catatan pembayaran atau stoknya bisa tertinggal, dan kamu akhirnya menguji keadaan yang tidak pernah ada.',
          'Kalau jalur aslinya terlalu panjang, tulis skrip kecil yang membuat datanya lengkap. Skrip itu akan kamu pakai lagi untuk fitur berikutnya.') },
      { id: 'harapan', title: 'Langkah 2: tulis harapan sebelum mencoba', body:
        p('Isi tabel ini sebelum menekan apa pun. Urutannya penting. Kalau kamu melihat hasil lebih dulu, apa pun yang muncul akan terasa wajar.') +
        table(['Tahap', 'Tombol Batal seharusnya', 'Yang ikut berubah'],
          ['Belum dibayar', 'Muncul, langsung batal', 'Status, stok yang ditahan'],
          ['Sudah dibayar', 'Muncul, minta persetujuan', 'Status, stok, pengembalian dana'],
          ['Sedang dikemas', 'Belum tahu', 'Perlu ditanyakan ke gudang'],
          ['Di tangan kurir', 'Tidak muncul', 'Tidak ada, arahkan ke retur']) +
        p('Isi tabel di atas adalah contoh. Aturan di tempatmu bisa berbeda, dan memang itu gunanya. Baris “belum tahu” adalah temuan paling berharga, karena kamu menemukannya tanpa menulis satu baris kode pun. Bawa baris itu ke orang yang memegang aturannya.') },
      { id: 'jalankan', title: 'Langkah 3: jalankan dan bandingkan', body:
        p('Sekarang tekan tombolnya pada setiap pesanan. Pada setiap percobaan, periksa tiga tempat:') +
        ol(b('Layar.') + ' Apakah yang dilihat pembeli sesuai dengan harapanmu?',
          b('Data.') + ' Apakah status, stok, dan catatan pembayaran berubah bersama-sama?',
          b('Pintu belakang.') + ' Kalau tombolnya disembunyikan, apakah server juga menolak permintaan yang dikirim langsung?') +
        p('Pemeriksaan ketiga sering terlewat. Menyembunyikan tombol hanya mengatur tampilan. Halaman yang dibuka sebelum status berubah masih menampilkan tombol lama, dan permintaannya tetap sampai ke server. Keputusan akhir tentang boleh atau tidaknya membatalkan harus dibuat di sana.') +
        fig('Yang seharusnya terjadi saat tombol ditekan', 'Status dibaca ulang di server, sebab layar pembeli bisa sudah ketinggalan.',
          row(node('Tombol ditekan'), arr(), ask('Masih boleh batal?'), arr('ya'), node('Batalkan', 'Status dan stok bersama')),
          row(node('Tidak boleh', 'Tolak, lalu tampilkan status terbaru', true))) },
      { id: 'antara', title: 'Langkah 4: coba di antara dua tahap', body:
        p('Setelah keempat tahap lolos, coba satu keadaan di perbatasannya. Buka pesanan yang sudah dibayar, biarkan halamannya terbuka, lalu ubah statusnya menjadi dikemas dari akun gudang. Kembali ke halaman pertama dan tekan Batal.',
          'Hasil yang baik: permintaannya ditolak dengan penjelasan yang bisa dimengerti, misalnya “Pesanan baru saja mulai dikemas, jadi tidak bisa dibatalkan di sini.” Hasil yang buruk: pesanan tercatat batal sementara gudang tetap membungkus barangnya.') },
      { id: 'pindah', title: 'Pindahkan ke aplikasimu', body:
        p('Kalau aplikasimu tidak punya pesanan, cari empat tahap hidup data utamanya. Beberapa contoh:') +
        ul(b('Cuti:') + ' ditulis, diajukan, disetujui, sedang dijalani.',
          b('Artikel:') + ' konsep, ditinjau, terbit, diarsipkan.',
          b('Tagihan:') + ' dibuat, dikirim, dibayar sebagian, lunas.') +
        p('Jumlahnya tidak harus empat. Ambil tahap yang mengubah aturan, dan lewati yang hanya mengganti label. Untuk perubahan tampilan murni, satu tahap sering sudah cukup.') +
        checks('Sebelum berkata “jalan”',
          'Setiap tahap punya satu data uji',
          'Harapan ditulis sebelum mencoba',
          'Baris “belum tahu” sudah ditanyakan',
          'Server menolak tindakan yang tidak boleh',
          'Perpindahan tahap di tengah jalan sudah dicoba') +
        p('Simpan tabelnya bersama tiketnya. Saat fitur ini diubah enam bulan lagi, orang berikutnya tidak perlu menebak aturan dari kode, dan tabel itu mudah diterjemahkan menjadi tes otomatis.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w01-12-janji-satu-jam',
    title: 'Meninjau Ulang Janji “Sejam Juga Jadi”',
    excerpt: 'Ambil satu janji waktu yang meleset, lalu cari bagian yang tidak masuk hitungan. Panduan untuk mengubah rasa malu jadi perkiraan yang lebih jujur.',
    tags: ['Estimasi', 'Refleksi'],
    lead: 'Hampir semua orang yang menulis kode pernah menjanjikan sejam dan membayarnya dengan beberapa hari. Kejadiannya sudah lewat, tetapi informasinya masih bisa dipakai.',
    sections: [
      { id: 'pilih', title: 'Ambil satu janji yang nyata', body:
        p('Cari satu pekerjaan yang meleset dari perkiraanmu. Riwayat percakapan dan tiket lama biasanya lebih jujur daripada ingatan, jadi buka keduanya kalau masih ada. Catat empat hal: kalimat janjimu, kepada siapa, waktu yang kamu sebut, dan waktu yang benar-benar terpakai.',
          'Pisahkan juga ' + b('jam kerja') + ' dari ' + b('hari kalender') + '. Pekerjaan enam jam bisa selesai dalam empat hari karena kamu menunggu jawaban atau mengerjakan hal lain. Orang yang menerima janjimu merasakan hari, sementara kamu mengingat jam.') +
        range('Contoh catatan satu tombol', 'Angka contoh. Isi dengan angkamu sendiri, lalu lihat baris mana yang paling jauh dari janji.', 'jam', 24,
          { name: 'Yang dijanjikan', from: 1, to: 1 },
          { name: 'Menulis kode', from: 2, to: 4 },
          { name: 'Mencari aturan', from: 3, to: 6, note: 'bertanya dan menunggu' },
          { name: 'Sampai dirilis', from: 14, to: 24, note: 'termasuk perbaikan' }) },
      { id: 'mana', title: 'Bagian mana yang tidak kamu duga?', body:
        p('Sekarang bagi waktu nyatanya ke dalam beberapa tumpukan. Tidak perlu tepat. Pilih tumpukan terbesar yang tidak ada dalam bayanganmu ketika berjanji.') +
        table(['Tumpukan terbesar', 'Yang mungkin sedang ditunjukkan'],
          ['Memahami kode lama', 'Kamu menebak bagian yang belum pernah kamu buka'],
          ['Menunggu jawaban', 'Aturannya belum ada saat kamu berjanji'],
          ['Mengulang karena salah paham', 'Kalian menyepakati kata, belum menyepakati contoh'],
          ['Memperbaiki keadaan aneh', 'Perkiraanmu memakai data paling rapi'],
          ['Pekerjaan lain menyela', 'Kamu menghitung waktu fokus, sedangkan harimu penuh potongan']) +
        p('Kalau dua tumpukan sama besar, pilih yang juga pernah muncul di pekerjaan lain. Kejadian sekali bisa berupa nasib. Kejadian berulang adalah pola, dan pola bisa dimasukkan ke perkiraan berikutnya.') },
      { id: 'tekanan', title: 'Untuk siapa angka itu disebut?', body:
        p('Ingat suasananya. Apakah kamu menyebut “sejam” karena sudah melihat pekerjaannya, atau karena angka itu akan membuat orang di depanmu lega?') +
        ul('Kalau kamu ' + b('sudah melihatnya') + ' dan tetap meleset, masalahnya ada pada informasi. Kamu perlu cara memeriksa yang lebih baik.',
          'Kalau kamu ' + b('ingin menyenangkan') + ' seseorang, masalahnya ada pada percakapan. Kamu perlu kalimat lain yang sama ramahnya.',
          'Kalau kamu ' + b('ingin terlihat cakap') + ', coba ingat rekan yang paling kamu percaya. Kemungkinan besar kamu mempercayainya karena ucapannya bisa dipegang.',
          'Kalau angkanya ' + b('sudah ditentukan') + ' dan kamu hanya mengiyakan, itu tenggat. Tenggat boleh diterima, dengan membicarakan bagian mana yang dikurangi.') +
        p('Jawaban yang jujur di sini lebih berharga daripada teknik menghitung mana pun.') },
      { id: 'sadar', title: 'Kapan kamu tahu, dan kapan kamu bilang?', body:
        p('Tandai dua titik dalam ceritamu: saat kamu mulai curiga satu jam tidak akan cukup, dan saat orang lain mendengarnya darimu. Jarak di antara keduanya sering lebih merusak daripada kesalahan perkiraannya.',
          'Kalau jaraknya pendek, pertahankan kebiasaan itu. Kalau jaraknya panjang, tanyakan apa yang kamu tunggu. Banyak orang menunggu sampai punya jawaban lengkap, atau berharap bisa mengejar diam-diam pada malam hari.',
          'Kabar awal tidak perlu lengkap. “Ternyata ada pesanan yang sudah dibayar, jadi sejam tidak cukup. Jam tiga kukabari angka barunya” sudah memungkinkan orang lain menyesuaikan rencana.') },
      { id: 'putaran', title: 'Ubah menjadi kebiasaan kecil', body:
        p('Satu tinjauan memberi pelajaran. Beberapa tinjauan memberi kamu patokan pribadi yang jauh lebih berguna daripada rumus orang lain.') +
        cycle('Dari janji ke patokan', 'Satu putaran untuk satu pekerjaan. Mencatatnya cukup satu baris.', 'Tebak',
          ['Tebak', 'Tulis angkamu sebelum mulai, beserta satu alasan.'],
          ['Kerjakan', 'Catat saat ada bagian yang tidak kamu duga.'],
          ['Bandingkan', 'Tulis waktu nyatanya setelah dirilis.'],
          ['Sesuaikan', 'Pakai catatan itu untuk pekerjaan yang mirip.']) +
        p('Setelah beberapa putaran, kamu bisa berkata, “Yang menyentuh pembayaran biasanya makan waktu lebih lama dari dugaan pertamaku.” Kalimat itu lahir dari catatanmu sendiri, sehingga mudah kamu pertahankan ketika ada yang menawar.',
          'Gunakan catatan ini untuk dirimu. Begitu dipakai untuk membandingkan orang, semua orang akan mulai menulis angka yang aman dan catatannya berhenti berguna.') },
      { id: 'langkah', title: 'Satu langkah untuk janji berikutnya', body:
        p('Pada permintaan berikutnya, tahan angka pertama yang muncul di kepalamu dan lengkapi kalimat ini:') +
        quote('“Kalau hanya ___, kira-kira ___. Yang belum kutahu adalah ___, dan itu bisa mengubah angkanya. Kukabari lagi pada ___.”') +
        p('Untuk tombol Batal, hasilnya bisa menjadi: “Kalau hanya untuk pesanan yang belum dibayar, kira-kira satu hari. Yang belum kutahu adalah aturan pengembalian dana, dan itu bisa mengubah angkanya. Kukabari lagi besok jam sepuluh.”',
          'Kamu tetap memberi angka. Bedanya, angka itu sekarang datang bersama batasnya, dan orang lain tahu apa yang bisa membuatnya berubah.') },
    ],
  },
];
