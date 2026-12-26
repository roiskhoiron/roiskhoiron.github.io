import { p, ul, ol, b, c, pre, table, vs, checks, story, chat, screens, anatomy, receipt, fig, row, node, arr, ask } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w03-25-pesan-yang-menunjukkan-langkah',
    title: 'Pesan yang Menunjukkan Langkah Berikutnya',
    excerpt: 'Layar kosong, memuat, dan gagal masing-masing butuh kalimat yang berbeda. Begini cara menulisnya, jebakan kedipannya, dan biaya jujur untuk mengerjakannya.',
    tags: ['UX writing', 'Tampilan aplikasi'],
    lead: 'Tulisan pertama yang terpikir untuk layar kosong biasanya benar secara fakta dan tidak berguna sama sekali. Perbaikannya dimulai dari satu pertanyaan: lalu orang ini harus apa?',
    sections: [
      { id: 'percobaan', title: 'Percobaan pertama yang belum menolong', body:
        p('Kamu membuat aplikasi untuk tempat les. Menu Murid masih putih di akun baru, jadi kamu mengetik “Tidak ada data” di tengah layar. Lebih baik dari putih, dan selesai dalam semenit.',
          'Sekarang baca sebagai guru les yang baru mendaftar. Kata “data” tidak ada dalam kesehariannya. Ia punya murid, jadwal, dan pembayaran. Kalimat itu memberitahunya sesuatu yang sudah ia lihat sendiri, dalam bahasa yang asing baginya, lalu berhenti.') +
        vs('Dari laporan menjadi petunjuk', 'Melaporkan', 'Menunjukkan jalan',
          ['Tidak ada data', 'Belum ada murid'],
          ['(tidak ada alasan)', 'Tambahkan murid pertama supaya absennya bisa dicatat'],
          ['(cari sendiri tombolnya)', 'Tombol “Tambah murid” tepat di bawahnya']) +
        p('Kata ' + b('belum') + ' bekerja keras di sini. “Tidak ada” terdengar seperti putusan akhir, sedangkan “belum ada” memberi tahu bahwa keadaan ini akan berubah.') },
      { id: 'tiga-wajah', title: 'Tiga keadaan, tiga permintaan', body:
        p('Layar yang belum menampilkan isi bisa sedang menunggu, memang kosong, atau gagal. Setiap keadaan meminta tindakan berbeda dari guru les itu, jadi kalimatnya tidak boleh tertukar.') +
        screens('Menu Murid dalam tiga keadaan', 'Hanya dua yang butuh tombol. Saat memuat, tugas pengguna cuma menunggu.',
          { name: 'Memuat', state: 'loading', text: 'Kerangka baris murid' },
          { name: 'Kosong', state: 'empty', text: 'Belum ada murid', button: 'Tambah murid' },
          { name: 'Gagal', state: 'error', text: 'Belum bisa dimuat. Periksa internet.', button: 'Coba lagi' }) +
        p('Untuk memuat, kerangka abu-abu yang meniru bentuk baris memberi gambaran tentang apa yang akan datang. Untuk gagal, sebutkan apa yang tidak berhasil dan apa yang bisa dicoba. Hindari menyalahkan internet kalau kamu tahu masalahnya di server. Dalam keadaan itu, “Sedang ada gangguan di pihak kami” lebih jujur dan mencegah orang memutar-mutar pengaturan HP-nya.') },
      { id: 'kedip', title: 'Jebakan kedipan', body:
        p('Setelah pesannya terpasang, coba buka dengan akun yang sudah punya banyak murid. Kadang “Belum ada murid” muncul sekejap, lalu daftarnya datang. Bagi pembuatnya itu kedipan. Bagi guru dengan empat puluh murid, itu sepersekian detik yang terbaca sebagai “muridku hilang”.',
          'Penyebabnya, sebelum jawaban server datang, daftar di aplikasi memang masih kosong. Program melihat nol dan langsung menampilkan pesan. Yang kamu perlukan adalah membedakan “belum tahu” dari “sudah tahu, dan isinya nol”. Pesan kosong hanya boleh tampil pada keadaan kedua.') +
        p('Untuk memeriksanya, pakai akun yang penuh dan jaringan yang sengaja diperlambat. Di koneksi kantor, kedipannya terlalu singkat untuk tertangkap mata, sehingga masalah ini gampang lolos sampai ke HP orang lain. Perhatikan detik pertama setelah menu dibuka, sebab di situlah kalimat yang salah muncul.') },
      { id: 'harga', title: 'Berapa harganya', body:
        p('Pekerjaan ini sering ditawarkan sebagai “tinggal tambah teks”. Lebih baik sebutkan ongkosnya sejak awal, supaya tidak ada yang merasa dikecoh.') +
        receipt('Nota untuk empat menu', 'Contoh rincian. Besarnya tergantung aplikasimu, tetapi barisnya hampir selalu sama.', 'beberapa hari kerja',
          ['Kalimat tiap keadaan', 'ditulis dan diuji'], ['Gambar rancangan', 'tiga per menu'], ['Pemisahan status', 'di setiap layar'], ['Terjemahan', 'ikut bertambah'], ['Fitur lain', 'mundur sedikit']) +
        p('Baris terakhir perlu disampaikan dengan terbuka. Kalau fitur diskon harus mundur karena layar kosong dibereskan, orang yang menunggu diskon berhak tahu alasannya. Bandingkan dengan harga di sisi lain: pendaftar yang berhenti di layar pertama tidak akan pernah memakai diskon itu.') },
      { id: 'uji', title: 'Uji dengan satu pertanyaan', body:
        p('Tunjukkan layarmu kepada orang yang belum pernah memakainya selama beberapa detik, lalu tutup. Tanyakan, “Kalau ini aplikasimu, kamu akan melakukan apa?” Jawaban “menambah murid” berarti pesannya bekerja. Jawaban “menunggu” berarti layarnya masih terlihat seperti sedang memuat.',
          'Yang kamu cari adalah tindakan. Pujian seperti “bagus, bersih” terasa enak, tetapi tidak membuktikan apa pun tentang langkah berikutnya.') },
      { id: 'batas', title: 'Kapan pesan saja tidak cukup', body:
        p('Kalimat yang baik bisa mengantar orang ke pintu, tetapi tidak bisa memperbaiki ruangan di baliknya. Kalau “Tambah murid” membuka formulir lima belas isian, orang akan berhenti di sana. Kalimat di layar kosong hanya memindahkan titik buntunya.',
          'Ada juga layar yang kosong karena izin. Seorang asisten guru mungkin tidak berhak menambah murid. Menampilkan tombol yang akan ditolak justru membuatnya merasa berbuat salah. Untuknya, pesan yang tepat adalah “Belum ada murid. Pemilik tempat les bisa menambahkannya.”',
          'Mulailah dari satu menu yang dilihat pendaftar pertama kali. Tulis kalimatnya, pasang tombolnya, bedakan statusnya. Menu berikutnya akan jauh lebih cepat karena polanya sudah ada.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w03-26-tidak-ada-data-lalu-harus-apa',
    title: 'Tiga Kata Benar, Tidak Satu pun Menolong',
    excerpt: 'Kamu memamerkan pesan “Tidak ada data”, lalu rekanmu bertanya, “Terus pengguna harus apa?” Kenali momen itu dan pakai sepuluh menit berikutnya dengan baik.',
    tags: ['UX writing', 'Komunikasi tim'],
    lead: 'Kamu baru saja menambal layar putih dan ingin menunjukkannya. Komentar pertama yang kamu terima adalah sebuah pertanyaan pendek yang tidak bisa kamu jawab.',
    sections: [
      { id: 'demo', title: 'Demo yang berhenti di tengah', body:
        p('Aplikasinya untuk mencari tiket kereta. Dulu, pencarian tanpa hasil menampilkan halaman kosong. Sekarang ada tulisan di tengah, ikonnya pun rapi. Kamu memutar layar ke arah rekan dari bagian layanan pelanggan.') +
        chat('Empat baris yang mengubah pekerjaan', 'Pertanyaannya terdengar seperti kritik. Sebenarnya itu spesifikasi yang belum ditulis.',
          { who: 'Kamu', text: 'Sudah kuperbaiki. Lihat: “Tidak ada data.”', me: true },
          { who: 'Layanan pelanggan', text: 'Terus orangnya harus apa?' },
          { who: 'Kamu', text: 'Ya… cari tanggal lain?', me: true },
          { who: 'Layanan pelanggan', text: 'Nah, itu yang kujelaskan di telepon tiap hari.' }) +
        p('Perhatikan bahwa kamu sebenarnya tahu jawabannya. “Cari tanggal lain” keluar begitu saja dari mulutmu. Kalimat itu hanya belum sampai ke layar.') },
      { id: 'terjadi', title: 'Apa yang sedang terjadi', body:
        p('Kamu dan rekanmu melihat layar yang sama dari dua ujung. Bagimu tulisan itu adalah hasil sebuah permintaan: server menjawab nol jadwal, dan kamu melaporkannya dengan setia. Bagi orang yang harus pulang kampung hari Jumat, tulisan itu adalah jawaban atas pertanyaan “bisakah aku pulang?”',
          'Pertanyaannya belum terjawab. Apakah tiketnya habis? Apakah memang tidak ada kereta di rute itu? Atau penjualannya belum dibuka? Tiga kemungkinan itu mengarah ke tindakan yang berbeda, dan “tidak ada data” menutup semuanya dengan kata yang sama.',
          'Wajar kalau kamu sempat tersinggung. Kamu baru saja memperbaiki sesuatu dan langsung ditanya kekurangannya. Namun orang yang setiap hari menerima telepon adalah pembaca naskah terbaik yang bisa kamu dapat.') +
        p('Ada kabar baik di balik rasa canggung itu. Pertanyaan “terus harus apa?” hanya bisa muncul karena sudah ada tulisan yang bisa ditanggapi. Layar putih tidak mengundang komentar apa pun. Naskah pertamamu memang belum menolong pengguna, tetapi sudah berhasil memancing percakapan yang kamu butuhkan.') },
      { id: 'tanda', title: 'Tanda pesanmu berhenti terlalu cepat', body:
        ul('Isinya bisa dipakai di menu mana pun tanpa mengganti satu kata.',
          'Kamu harus menambahkan penjelasan lisan saat menunjukkannya.',
          'Kata bendanya berasal dari kode: data, item, entri, record.',
          'Tidak ada satu pun kata kerja yang ditujukan kepada pembaca.') +
        p('Tanda pertama paling cepat diperiksa. Pesan yang cocok di semua tempat biasanya tidak menjelaskan tempat mana pun.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah pertanyaan itu', body:
        ol(b('Tulis jawaban lisanmu.') + ' “Cari tanggal lain.” Jangan diperindah dulu, cukup ditangkap sebelum hilang.',
          b('Minta satu kasus dari rekanmu.') + ' Kapan terakhir ada yang menelepon soal ini, dan apa yang akhirnya menolongnya? Mungkin jawabannya stasiun terdekat, bukan tanggal lain.',
          b('Pisahkan sebabnya.') + ' Tanyakan ke diri sendiri atau ke pemilik server: bisakah kita membedakan habis, tidak ada rute, dan belum dibuka?',
          b('Tulis ulang satu kasus saja.') + ' Ambil yang paling sering ditanyakan.',
          b('Tunjukkan lagi, lalu diam.') + ' Kalau rekanmu tidak bertanya apa-apa, kamu sudah dekat.') +
        anatomy('Hasil tulis ulang untuk tiket habis', 'Tiga potong pendek. Yang terakhir menjadi tombol.',
          ['Tiket Jumat, 14 Maret sudah habis.', 'Keadaan yang spesifik. Orang tahu pencariannya berhasil dan rutenya ada.'],
          ['Masih ada kursi hari Kamis.', 'Kabar yang bisa dipakai. Tampilkan hanya kalau sistem memang tahu.'],
          ['Lihat jadwal Kamis', 'Langkah berikutnya, cukup sekali tekan.']) },
      { id: 'belum-tahu', title: 'Kalau sistemmu belum tahu sebabnya', body:
        p('Bisa jadi server hanya mengirim daftar kosong tanpa alasan. Jangan mengarang kepastian. Menulis “tiket habis” ketika penyebabnya tidak diketahui akan membuat orang menyerah pada rute yang sebenarnya belum dibuka.',
          'Pakai kalimat yang benar untuk semua kemungkinan sekaligus tetap menolong: “Tidak ada kereta yang cocok dengan pencarianmu. Coba tanggal atau stasiun lain,” disertai tombol untuk mengubah pencarian. Lalu catat permintaan ke tim server supaya alasannya ikut dikirim. Kalimat yang lebih baik bisa menyusul.') },
      { id: 'simpan', title: 'Jadikan pertanyaan itu milikmu', body:
        p('Pertanyaan rekanmu bisa kamu pinjam selamanya. Sebelum menunjukkan layar apa pun, ajukan sendiri: terus orangnya harus apa? Kalau jawabannya ada di mulutmu dan tidak ada di layar, kamu tahu apa yang harus dipindahkan.',
          'Dan ucapkan terima kasih kepada penanyanya. Orang yang berani bertanya saat demo sedang menghemat puluhan telepon untuk dirinya sendiri, sekaligus satu perbaikan mendadak untukmu.') +
        p('Kamu juga bisa membalik urutannya untuk pekerjaan berikutnya. Sebelum menulis pesan, tanyakan dulu kepada layanan pelanggan kalimat apa yang biasa mereka ucapkan di telepon untuk kasus itu. Kalimat tersebut sudah diuji berkali-kali pada orang yang benar-benar bingung.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w03-27-belum-tahu-berbeda-dengan-nol',
    title: '“Belum Tahu” Tidak Sama dengan “Nol”',
    excerpt: 'Daftar yang belum datang dan daftar yang memang kosong tampak sama di kode. Pahami bedanya supaya pengguna lama tidak melihat datanya “hilang” sekejap.',
    tags: ['Frontend', 'Status data'],
    lead: 'Kotak surat yang belum kamu buka berbeda dengan kotak surat yang sudah dibuka dan ternyata kosong. Di banyak aplikasi, perbedaan sederhana itu hilang dalam satu baris kode.',
    sections: [
      { id: 'saldo', title: 'Sekejap yang bikin jantungan', body:
        p('Bayangkan membuka dompet digital dan melihat “Rp0” sebelum angkanya berubah menjadi saldo yang benar. Hanya sekejap, tetapi cukup untuk membuatmu berhenti bernapas. Tidak ada uang yang hilang. Aplikasi hanya mengatakan “nol” pada saat ia seharusnya mengatakan “sebentar, sedang kuperiksa”.',
          'Kejadian yang sama berlaku untuk daftar transaksi, keranjang belanja, atau pesan masuk. Pesan “Belum ada transaksi” yang berkedip di depan pelanggan lama adalah pernyataan yang salah, walaupun umurnya singkat.') },
      { id: 'dua-hal', title: 'Pengetahuan dan nilai', body:
        p('Prinsipnya: ' + b('ada dua hal yang harus disimpan, yaitu isi datanya dan apakah kamu sudah mengetahuinya.') + ' “Nol” adalah isi. “Belum tahu” adalah keadaan pengetahuan. Menyimpan keduanya di satu tempat membuat yang satu menyamar sebagai yang lain.') +
        fig('Dua pertanyaan, urutannya tetap', 'Isi daftar baru boleh dilihat setelah pertanyaan pertama terjawab.',
          row(ask('Jawaban sudah datang?'), arr('sudah'), ask('Isinya nol?'), arr('ya'), node('Pesan kosong', 'Baru boleh tampil di sini', true))) +
        p('Kalau pertanyaan pertama dijawab “belum”, tampilkan tanda memuat. Kalau jawabannya “datang, tetapi gagal”, tampilkan pesan gagal. Kamu belum berhak bicara tentang jumlah.') +
        p('Cara berpikir ini juga membantu saat berbicara dengan server. Jawaban berhasil yang berisi daftar kosong adalah pengetahuan. Tidak adanya jawaban, jawaban gagal, atau permintaan yang dibatalkan belum memberi tahu apa pun tentang isi dompet itu.') },
      { id: 'kode', title: 'Bagaimana keduanya tertukar', body:
        p('Kekeliruannya biasanya lahir dari nilai awal yang tampak tidak berbahaya:') +
        pre('let transaksi = [];\n\nmuatTransaksi().then((hasil) => { transaksi = hasil; });\n\n// di tampilan\nif (transaksi.length === 0) tampilkan("Belum ada transaksi");') +
        p('Daftar dimulai sebagai ' + c('[]') + ' supaya tampilan tidak error saat pertama digambar. Praktis, tetapi sejak detik pertama program sudah menyatakan bahwa isinya nol. Perhatikan pula kalau permintaannya gagal: ' + c('transaksi') + ' tetap ' + c('[]') + ', sehingga gangguan server pun tampil sebagai “Belum ada transaksi”.',
          'Versi yang lebih jujur menyimpan statusnya secara terpisah:') +
        pre('let status = "memuat"; // "memuat" | "gagal" | "siap"\nlet transaksi = [];\n\nmuatTransaksi()\n  .then((hasil) => { transaksi = hasil; status = "siap"; })\n  .catch(() => { status = "gagal"; });\n\n// di tampilan\nif (status === "memuat") tampilkanKerangka();\nelse if (status === "gagal") tampilkanGagal();\nelse if (transaksi.length === 0) tampilkanKosong();\nelse tampilkanDaftar(transaksi);') +
        p('Contoh ini disederhanakan. Di kerangka kerja apa pun bentuknya berbeda, dan banyak pustaka pengambil data sudah menyediakan status semacam itu. Yang perlu kamu pastikan adalah tampilanmu benar-benar memakainya.') },
      { id: 'halus', title: 'Kasus yang lebih halus', body:
        table(['Keadaan', 'Yang sering salah', 'Yang lebih tepat'],
          ['Memuat ulang data lama', 'Daftar hilang, kerangka muncul', 'Pertahankan daftar, beri tanda kecil'],
          ['Pencarian baru', '“Tidak ditemukan” saat masih mencari', 'Tunggu jawaban untuk kata terakhir'],
          ['Gagal memuat ulang', 'Daftar diganti layar gagal', 'Daftar lama tetap ada, sebut waktunya'],
          ['Jawaban sangat cepat', 'Kerangka berkedip', 'Tunda sedikit sebelum menampilkannya']) +
        p('Baris pertama mengingatkan bahwa “sudah pernah tahu” juga sebuah keadaan. Data yang diperbarui lima menit lalu sering lebih berguna daripada layar menunggu, asalkan pengguna tahu umurnya.') +
        p('Pencarian punya jebakan tersendiri. Orang mengetik cepat, sehingga beberapa permintaan berjalan bersamaan dan jawabannya bisa datang tidak berurutan. Kalau jawaban untuk kata lama tiba belakangan, hasilnya menimpa pencarian terbaru. Cocokkan setiap jawaban dengan kata yang sedang ditampilkan sebelum memakainya.') },
      { id: 'lain', title: 'Di luar layar pun begitu', body:
        p('Formulir pemeriksaan yang bagus membedakan “alergi: tidak ada” dari kolom alergi yang belum ditanyakan. Bagi dokter, mencampur keduanya berbahaya. Laporan stok gudang membedakan “nol dus” dari “belum dihitung”. Nilai rapor kosong tidak sama dengan nilai nol, dan orang tua murid pasti protes kalau keduanya disamakan.',
          'Di semua contoh itu, tanda kosong meminta tindakan yang berlainan. Yang satu selesai, yang lain masih perlu ditanyakan.') },
      { id: 'batas', title: 'Kapan boleh disederhanakan', body:
        p('Kalau datanya sudah ada di perangkat dan dibaca seketika, masa “belum tahu” praktis tidak terlihat dan tidak perlu tampilan sendiri. Status di kode tetap bisa berguna untuk menangani kegagalan.',
          'Untuk data lewat jaringan, jangan menyimpulkan dari pengalamanmu di kantor. Di koneksi cepat, kedipan itu nyaris tak terlihat. Perlambat jaringan lewat alat pengembang di peramban, masuk dengan akun yang penuh, lalu perhatikan detik pertamanya. Kalau di sana ada kata “belum ada”, aplikasimu sedang menjawab sebelum tahu.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w03-28-yang-penting-ada-tulisannya',
    title: 'Mitos: Yang Penting Layarnya Ada Tulisannya',
    excerpt: '“Tidak ada data” memang lebih baik daripada putih, tetapi berhenti tepat sebelum bagian yang berguna. Lihat apa yang kurang dan kapan teks polos sudah cukup.',
    tags: ['UX writing', 'Kualitas'],
    lead: 'Di papan tugas, kartunya bernama “tambah teks untuk layar kosong”. Teksnya ditambahkan, kartunya digeser ke Selesai, dan pengguna tetap tidak bergerak.',
    sections: [
      { id: 'nyaman', title: 'Kenapa rasanya sudah beres', body:
        p('Perubahan dari putih ke tulisan memang terasa besar. Layar yang tadinya tampak rusak kini tampak disengaja. Kalau ada yang bertanya, kamu bisa menunjuk teksnya dan berkata, “Sudah ada keterangannya kok.”',
          'Ukurannya juga mudah dicek. Ada teks atau tidak, ya atau tidak. Sebaliknya, “apakah teks ini menolong” butuh orang lain untuk menjawabnya. Tim yang sibuk secara alami memilih ukuran yang bisa dicentang sendiri.') +
        p('Ada pula rasa lega karena tidak perlu bertanya ke siapa-siapa. Menulis “Tidak ada data” bisa dikerjakan sendirian. Menulis kalimat yang menolong menuntutmu tahu apa yang sedang dicari petugas ketika membuka menu itu, dan pengetahuan semacam itu biasanya tersimpan di kepala orang lain.') },
      { id: 'apotek', title: 'Teks yang ada, tetapi tidak bekerja', body:
        p('Ambil aplikasi apotek yang mencatat obat hampir kedaluwarsa. Petugas membuka menunya, dan yang tampil adalah “No records found” di tengah aplikasi berbahasa Indonesia.',
          'Tulisannya ada. Namun petugas masih bertanya-tanya: apakah tidak ada obat yang hampir kedaluwarsa, atau tanggal kedaluwarsanya belum pernah diisi? Yang pertama kabar baik. Yang kedua bahaya, karena ia bisa pulang dengan tenang sementara raknya belum diperiksa.') +
        table(['Yang ingin diketahui', '“No records found”', 'Versi yang menolong'],
          ['Apa yang terjadi?', 'Dijawab samar', 'Belum ada tanggal kedaluwarsa yang dicatat'],
          ['Kenapa?', 'Tidak dijawab', 'Tanggal diisi saat obat masuk'],
          ['Sekarang apa?', 'Tidak dijawab', 'Tombol “Lengkapi tanggal obat”']) },
      { id: 'biaya', title: 'Biaya teks yang asal ada', body:
        ul(b('Masalahnya menjadi tak terlihat.') + ' Layar putih masih mengundang pertanyaan. Layar bertulisan dianggap selesai dan dicoret dari daftar.',
          b('Orang salah menyimpulkan dengan yakin.') + ' Kalimat samar tetap dibaca sebagai pernyataan resmi aplikasi.',
          b('Istilahnya menular.') + ' “Data”, “entri”, dan “record” ikut dipakai di menu berikutnya karena sudah ada contohnya.',
          b('Dukungan tetap menjelaskan.') + ' Bedanya, sekarang penelepon menyebut tulisan yang tidak ia pahami.') +
        p('Biaya pertama patut mendapat perhatian lebih. Teks yang asal ada sering menjadi alasan untuk menolak perbaikan berikutnya. “Kan sudah pernah dikerjakan” terdengar masuk akal di rapat, dan sejak saat itu masalahnya harus bersaing dengan fitur baru tanpa punya gejala yang mencolok. Lebih baik tugasnya tetap terbuka daripada tertutup dengan jawaban yang salah.') },
      { id: 'ganti', title: 'Keyakinan yang lebih berguna', body:
        p('Ganti ukuran “ada teksnya” dengan: ' + b('setelah membaca, orang bisa menyebut langkah berikutnya.') + ' Ukuran ini masih sederhana dan bisa diperiksa dalam semenit bersama siapa pun yang sedang lewat.') +
        vs('Panjangnya hampir sama', 'Sekadar ada', 'Menolong',
          ['Tidak ada data', 'Belum ada resep. Tambahkan yang pertama'],
          ['Data tidak ditemukan', 'Tidak ada obat bernama “parasetmol”. Periksa ejaannya'],
          ['Terjadi kesalahan', 'Daftar obat belum bisa dimuat. Coba lagi']) +
        p('Lihat panjangnya. Tulisan yang menolong tidak harus lebih cerewet. Ia hanya memakai kata-katanya untuk hal yang belum diketahui pembaca.') +
        p('Contoh pencarian di baris kedua menunjukkan trik yang murah: ulangi kata yang diketik pengguna. Begitu melihat “parasetmol” tercetak di layar, petugas langsung menemukan salah ketiknya tanpa perlu diceramahi soal ejaan. Aplikasi tidak perlu tahu jawabannya, cukup memantulkan apa yang ia terima.') },
      { id: 'berlebihan', title: 'Jangan terpeleset ke arah lain', body:
        p('Setelah sadar bahwa teks pendek belum cukup, orang kadang membuat layar kosong berisi ilustrasi besar, lelucon, dan tiga paragraf sambutan. Petugas apotek yang sedang melayani antrean tidak ingin dihibur. Ia ingin tahu apa yang harus ditekan.',
          'Lelucon paling berisiko di layar gagal. Kalimat jenaka yang manis pada percobaan pertama terasa mengejek pada percobaan kelima. Simpan kehangatan untuk nada bicara: sopan, jelas, dan tidak menyalahkan pembaca.') },
      { id: 'benar', title: 'Kapan “ada tulisannya” memang cukup', body:
        p('Mitos ini punya wilayahnya sendiri. Di alat internal yang dipakai dua orang yang duduk bersebelahan, “kosong” sudah dimengerti. Di bagian kecil pada halaman yang ramai, misalnya kolom catatan pada detail obat, cukup “Tidak ada catatan”. Memberi tombol dan penjelasan di sana malah mengganggu bagian yang lebih penting.',
          'Teks seadanya juga masuk akal sebagai tambalan darurat hari ini, asalkan tidak menyamar sebagai hasil akhir. Tulis tugas lanjutannya dengan nama yang jujur, misalnya “bantu petugas membedakan aman dan belum diisi”. Nama seperti itu sulit digeser ke Selesai hanya karena sudah ada tulisannya.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w03-29-rumus-pesan-layar-kosong',
    title: 'Rumus Tiga Bagian untuk Menulis Pesan Layar Kosong',
    excerpt: 'Keadaan, manfaat, tombol. Ikuti cara menulisnya langkah demi langkah pada aplikasi pengelola kos, dari kalimat mentah sampai pesan yang lolos dibaca orang luar.',
    tags: ['UX writing', 'Panduan'],
    lead: 'Kamu tidak perlu pandai menulis untuk membuat pesan layar kosong yang baik. Kamu butuh tiga bagian pendek, dan keberanian menghapus sisanya.',
    sections: [
      { id: 'rumus', title: 'Tiga bagian, tiga tugas', body:
        anatomy('Pesan untuk menu Penghuni', 'Contoh dari aplikasi pengelola kos. Setiap bagian menjawab satu pertanyaan pembaca.',
          ['Belum ada penghuni.', 'Keadaan: apa yang sedang kulihat? Sebut nama bendanya, jangan “data”.'],
          ['Catat penghuni supaya tagihan bulanannya bisa dibuat otomatis.', 'Manfaat: kenapa aku perlu repot mengisi?'],
          ['Tambah penghuni', 'Tombol: apa yang kutekan sekarang? Mulai dengan kata kerja.']) +
        p('Urutannya mengikuti cara orang membaca layar asing: mengenali tempat, mencari alasan, lalu bertindak. Kalau tombol muncul tanpa manfaat, ia terasa seperti perintah. Kalau manfaat muncul tanpa tombol, ia terasa seperti brosur.') },
      { id: 'bahan', title: 'Langkah 1: kumpulkan bahan', body:
        p('Sebelum mengetik kalimat jadi, isi empat baris ini dengan bahasa seadanya:') +
        ol('Benda di layar ini, menurut pemakainya: penghuni.',
          'Yang bisa ia lakukan setelah terisi: tagihan keluar sendiri tiap bulan.',
          'Langkah pertama yang benar-benar bisa dilakukan: menambah satu orang.',
          'Syarat yang harus ada lebih dulu: kamar sudah dibuat.') +
        p('Baris keempat sering mengubah segalanya. Kalau penghuni harus menempati kamar dan belum ada kamar, tombol “Tambah penghuni” akan mengantar orang ke formulir yang tidak bisa diselesaikan. Untuk keadaan itu, pesan yang tepat berbunyi “Buat kamar dulu, lalu penghuninya bisa ditambahkan” dengan tombol “Buat kamar”.') +
        p('Kalau baris kedua sulit diisi, jangan langsung mengarang manfaat. Mungkin menu itu memang belum jelas gunanya, dan pesan layar kosong hanya kebetulan menjadi tempat pertama yang membongkarnya. Bawa pertanyaannya ke pemilik fitur sebelum menulis kalimat apa pun.') },
      { id: 'tulis', title: 'Langkah 2: tulis mentah, lalu potong', body:
        story('Dari kalimat rapat ke kalimat layar', 'Empat putaran untuk pesan yang sama.',
          { at: 'Mentah', title: 'Terlalu lengkap', text: '“Saat ini Anda belum memiliki data penghuni yang terdaftar di dalam sistem.”', mood: 'down' },
          { at: 'Potong 1', title: 'Buang kata sistem', text: '“Anda belum memiliki penghuni yang terdaftar.”' },
          { at: 'Potong 2', title: 'Buang yang sudah terlihat', text: '“Belum ada penghuni.”', mood: 'up' },
          { at: 'Tambah', title: 'Isi ruangnya dengan manfaat', text: '“Catat penghuni supaya tagihannya dibuat otomatis.”', mood: 'up' }) +
        p('Ruang yang kosong setelah pemotongan jangan diisi basa-basi. “Yuk, mulai perjalananmu!” memakan tempat yang sama dengan satu alasan konkret, dan tidak menjelaskan apa-apa.') +
        p('Pilih juga satu sapaan dan pakai di semua tempat. Pesan yang memanggil “Anda” di satu menu dan “kamu” di menu lain terasa seperti ditulis oleh dua aplikasi. Kalau ragu, hilangkan sapaannya: “Belum ada penghuni” tidak membutuhkan keduanya.') },
      { id: 'varian', title: 'Langkah 3: sesuaikan dengan jenis kosongnya', body:
        p('Rumusnya tetap, isi bagian kedua dan ketiga yang berganti.') +
        table(['Jenis', 'Keadaan', 'Bagian kedua', 'Tombol'],
          ['Belum pernah diisi', 'Belum ada penghuni', 'Manfaat mengisi', 'Tambah penghuni'],
          ['Pencarian nihil', 'Tidak ada yang cocok dengan “Rudi”', 'Saran ejaan atau filter', 'Hapus pencarian'],
          ['Sudah beres', 'Semua tagihan lunas', 'Kapan tagihan berikutnya', 'Boleh tanpa tombol'],
          ['Gagal dimuat', 'Daftar penghuni belum bisa dimuat', 'Periksa internet', 'Coba lagi']) +
        p('Pencarian nihil perlu perhatian khusus. Kalau pengguna punya tiga puluh penghuni dan mengetik nama yang salah, menampilkan “Belum ada penghuni” akan membuatnya mengira datanya terhapus.') },
      { id: 'uji', title: 'Langkah 4: bacakan ke orang luar', body:
        p('Kirim teksnya saja, tanpa gambar layar, kepada seseorang di luar tim. Tanyakan dua hal: “Ini aplikasi untuk apa?” dan “Kamu akan menekan apa?” Kalau ia bisa menjawab keduanya dari tiga baris itu, pesannya sudah cukup.',
          'Kalau ia menjawab pertanyaan kedua dengan “tergantung”, tanyakan tergantung apa. Biasanya kamu menemukan syarat yang belum disebut, seperti kamar tadi. Perbaiki syaratnya di alur, bukan dengan menambah kalimat keempat.') +
        p('Ulangi dengan satu orang lagi yang usianya atau pekerjaannya jauh berbeda. Dua pembaca sudah cukup untuk menunjukkan kata mana yang hanya akrab di telingamu.') },
      { id: 'cek', title: 'Periksa sebelum dipasang', body:
        checks('Daftar cek pesan layar kosong',
          'Menyebut nama benda yang dipakai pengguna sehari-hari.',
          'Memakai “belum” kalau keadaannya memang bisa berubah.',
          'Manfaatnya konkret dan benar-benar terjadi setelah diisi.',
          'Tombolnya menyebut tindakan, bukan “OK” atau “Lanjut”.',
          'Tombolnya bisa dijalankan sekarang, tanpa syarat tersembunyi.',
          'Hanya muncul setelah server menjawab dan isinya nol.') +
        p('Rumus ini dibuat untuk satu halaman penuh. Untuk kotak kecil di dasbor, ambil bagian pertama saja dan jadikan seluruh kotaknya bisa ditekan. Tiga baris lengkap di enam kotak sekaligus akan terasa seperti enam orang bicara bersamaan.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w03-30-pesan-kosong-yang-masih-kamu-ingat',
    title: 'Pesan Layar Kosong Mana yang Masih Kamu Ingat?',
    excerpt: 'Pengalamanmu sebagai pengguna menyimpan pelajaran menulis yang bagus. Lima pertanyaan untuk membedah pesan yang menolong, yang membingungkan, dan yang kamu tulis sendiri.',
    tags: ['Evaluasi diri', 'UX writing'],
    lead: 'Sebelum menulis pesan untuk orang lain, ingat dulu rasanya menjadi pembacanya. Kamu sudah menemui ratusan layar kosong, dan hanya sedikit yang membekas.',
    sections: [
      { id: 'ingat', title: 'Pertanyaan 1: mana yang membekas?', body:
        p('Pejamkan mata sebentar dan cari satu pesan layar kosong dari aplikasi mana pun: keranjang belanja, kotak masuk, daftar unduhan, riwayat pencarian. Tulis kalimatnya sebisamu, tidak perlu persis.') +
        ul(b('Yang muncul pesan yang ramah.') + ' Cek apakah kamu mengingat gambarnya atau langkahnya. Kalau hanya gambarnya, pesan itu menghibur, belum tentu menolong.',
          b('Yang muncul pesan yang menyebalkan.') + ' Ingat apa yang sedang kamu kejar waktu itu. Rasa kesal biasanya sebanding dengan pentingnya urusanmu.',
          b('Tidak ada yang muncul.') + ' Itu jawaban yang bagus juga. Pesan yang berhasil sering tidak diingat, karena kamu langsung menekan tombolnya dan melanjutkan hidup.') +
        p('Kalau ingatanmu mandek, buka HP dan cari sengaja. Masuk ke folder arsip, daftar favorit, atau kotak draf di aplikasi yang jarang kamu pakai. Dalam beberapa menit kamu bisa mengumpulkan empat atau lima contoh, dan membandingkannya berdampingan jauh lebih mengajari daripada membaca satu contoh yang bagus.') },
      { id: 'setelah', title: 'Pertanyaan 2: apa yang kamu lakukan sesudahnya?', body:
        p('Ingat gerakan tanganmu setelah membaca pesan itu. Menekan tombol yang disediakan? Kembali ke halaman sebelumnya? Menutup aplikasi? Mencari jawabannya di internet?',
          'Gerakan ini lebih jujur daripada pendapat. Kamu bisa saja menyukai sebuah ilustrasi kucing sambil tetap menutup aplikasinya. Kalau jawabanmu “mencari di internet”, berarti ada kalimat yang seharusnya tampil di layar dan ternyata harus kamu ambil dari tempat lain.') +
        p('Perhatikan juga seberapa cepat kamu bergerak. Keputusan untuk pergi biasanya diambil sebelum kalimatnya selesai dibaca. Kalau pesan terbaikmu dimulai dengan basa-basi, bagian yang penting mungkin tidak pernah sampai ke mata siapa pun.') },
      { id: 'bedah', title: 'Pertanyaan 3: bagian mana yang hilang?', body:
        p('Ambil pesan yang membingungkan, lalu cari bagian yang tidak ada. Gunakan contoh keranjang belanja ini untuk pemanasan.') +
        table(['Kalimat yang kamu temui', 'Yang hilang', 'Percobaan perbaikan'],
          ['“Keranjang kosong”', 'Arah berikutnya', 'Tombol ke barang yang terakhir dilihat'],
          ['“Oops!”', 'Hampir semuanya', 'Sebut apa yang gagal dan cara mengulang'],
          ['“No data”', 'Bahasa dan benda', 'Belum ada alamat tersimpan'],
          ['“Anda tidak memiliki akses”', 'Siapa yang bisa memberi', 'Minta akses ke pemilik toko']) +
        p('Kalau kamu sering menulis kolom ketiga dengan cepat, perhatikan bahwa kamu mengetahuinya sebagai pengguna. Pengetahuan itu tidak hilang ketika kamu duduk di kursi pembuat, hanya tertutup istilah kerja.') },
      { id: 'sendiri', title: 'Pertanyaan 4: kalau pesan itu buatanmu?', body:
        p('Sekarang buka satu layar kosong di aplikasimu sendiri. Baca kalimatnya keras-keras, seolah kamu mengucapkannya kepada pelanggan yang berdiri di depan meja.') +
        chat('Uji meja depan', 'Kalau kalimatnya terdengar aneh saat diucapkan, layar pun mengucapkannya dengan aneh.',
          { who: 'Pelanggan', text: 'Saya mau lihat alamat pengiriman saya.' },
          { who: 'Layarmu', text: 'Data tidak tersedia.', me: true },
          { who: 'Pelanggan', text: 'Maksudnya… terhapus?' }) +
        ul(b('Terdengar wajar.') + ' Lanjutkan dengan menguji tombolnya. Apakah ia mengantar ke tempat yang disebut kalimatnya?',
          b('Kamu refleks menambahkan penjelasan.') + ' Tambahan itulah naskahmu. Tulis persis seperti yang tadi terucap, baru rapikan.',
          b('Kamu malu mengucapkannya.') + ' Tidak apa-apa. Kalimat itu mungkin ditulis tergesa-gesa atau bawaan komponen. Ganti hari ini, perubahannya biasanya kecil.') },
      { id: 'berani', title: 'Pertanyaan 5: siapa yang berani menghapus?', body:
        p('Di timmu, siapa yang boleh mengganti kalimat di layar tanpa rapat? Kalau jawabannya “tidak ada”, kalimat buruk akan bertahan karena memperbaikinya lebih mahal daripada membiarkannya. Kalau jawabannya “siapa saja”, kamu mungkin menemukan lima gaya bahasa di lima menu.',
          'Jalan tengahnya ringan: satu halaman berisi istilah yang disepakati dan tiga contoh pesan. Siapa pun boleh mengubah kalimat selama mengikuti contoh itu, dan satu orang memeriksanya belakangan.') +
        p('Tidak ada jawaban yang sempurna di sini, dan tim kecil boleh memilih yang paling cepat. Yang perlu dihindari adalah keadaan ketika semua orang melihat kalimat yang buruk, semua orang setuju bahwa itu buruk, dan semua orang menunggu orang lain.') },
      { id: 'langkah', title: 'Tulis satu kalimat pengganti', body:
        p('Pilih pesan paling membingungkan dari pertanyaan-pertanyaan tadi, entah buatan orang lain atau buatanmu, lalu tulis ulang dalam tiga baris. Simpan versi lamanya di samping versi baru.',
          'Kirim keduanya ke satu orang tanpa memberi tahu mana yang baru, dan tanyakan mana yang membuatnya tahu harus berbuat apa. Kalau ia memilih versi barumu, pasang. Kalau ia memilih yang lama, kamu baru saja belajar sesuatu yang tidak mungkin kamu ketahui sendirian, dan harganya cuma satu pesan.') },
    ],
  },
];
