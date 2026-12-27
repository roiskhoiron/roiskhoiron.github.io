import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, stack, cycle, dots, anatomy, fig, node, arr, row, ask, screens } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w27-25-catatan-untuk-orang-berikutnya',
    title: 'Menulis Catatan untuk Orang yang Datang Setelahmu',
    excerpt: 'Alasan yang susah payah kamu temukan bisa hilang lagi dalam sebulan. Cara memindahkannya ke data, ke berkas pendek, dan ke kebiasaan harian.',
    tags: ['Dokumentasi', 'Keputusan teknis'],
    lead: 'Setelah satu jam yang bagus dengan pemilik lama, semua alasan sekarang ada di kepalamu. Itu berarti masalahnya belum selesai. Ia hanya pindah kepala.',
    sections: [
      { id: 'kepala', title: 'Kamu adalah pemilik lama berikutnya', body:
        p('Sekarang kamu tahu bahwa kamar 7 di aplikasi rumah kos itu dulu ditempati penjaga, tagihan berjalan pukul empat karena pencadangan data, dan denda hari keenam adalah kesepakatan. Rasanya lega. Semua teka-teki punya jawaban.',
          'Coba tanyakan satu hal: kalau kamu dipindahkan bulan depan, apa yang diterima penggantimu? Folder yang sama, README yang sama, dan baris yang sama tanpa penjelasan. Pengetahuan yang kamu kumpulkan akan hilang dengan cara yang persis sama seperti sebelumnya.',
          'Maka pekerjaan berikutnya adalah mengeluarkan alasan-alasan itu dari kepalamu, selagi kamu masih ingat rasanya tidak tahu.') },
      { id: 'data', title: 'Pertama, keluarkan pengecualian dari kode', body:
        p('Sebagian alasan paling baik disimpan sebagai data. Nomor kamar yang tertulis langsung di program memaksa setiap perubahan lewat tanganmu. Pindahkan ia ke tempat yang bisa dilihat dan diubah oleh orang yang berhak:') +
        pre('// sebelum\nif (room.number === 7) continue;\n\n// sesudah\nif (room.billingExempt) continue;') +
        p('Data kamar sekarang punya isian “bebas tagihan”, “alasan”, dan “mulai ditagih sejak”. Pengelola kos bisa mengaturnya sendiri. Isian terakhir itu penting: tanpa tanggal mulai, penghuni baru akan mewarisi bulan-bulan tak tertagih milik penghuni lama.',
          'Perhatikan bahwa kolom alasan diwajibkan saat kotak bebas tagihan dicentang. Dengan begitu pengecualian berikutnya tidak bisa lahir tanpa cerita.') },
      { id: 'berkas', title: 'Kedua, satu berkas untuk keputusan', body:
        p('Alasan lain tidak cocok menjadi data, misalnya pilihan jadwal. Untuk itu buat satu berkas pendek di dalam proyek, beri nama yang mudah ditebak seperti ' + c('MENGAPA.md') + '. Tiap keputusan mendapat tiga baris: apa yang dipilih, kenapa, dan kapan boleh dibongkar.') +
        anatomy('Satu entri di MENGAPA.md', 'Tiga potong kalimat, masing-masing menjawab pertanyaan yang berbeda dari pembacanya.',
          ['Tagihan dibuat pukul 04.00.', 'Supaya pembaca yakin sedang melihat keputusan yang ia cari.'],
          ['Pencadangan data berjalan tengah malam dan pernah bertabrakan.', 'Supaya ia bisa menilai apakah sebabnya masih ada.'],
          ['Boleh diubah kalau jadwal pencadangan pindah.', 'Supaya ia berani bertindak tanpa harus mencarimu.']) +
        p('Tahan diri dari menulis sejarah lengkap. Pembacanya kemungkinan datang dengan terburu-buru, membawa satu keluhan. Tiga baris yang tepat lebih menolong daripada tiga halaman yang harus disaring.') },
      { id: 'pilih', title: 'Memilih tempat untuk setiap alasan', body:
        table(['Jenis alasan', 'Tempat yang pas'],
          ['Pengecualian untuk satu orang, kamar, atau produk', 'Data, dengan isian alasan'],
          ['Satu angka atau satu baris yang tampak ganjil', 'Komentar tepat di atasnya'],
          ['Pilihan yang memengaruhi banyak bagian', 'Berkas keputusan'],
          ['Pekerjaan tangan yang rutin', 'Kalender bersama dan panduan singkat'],
          ['Akun atas nama pribadi', 'Daftar tugas, sampai selesai dipindahkan']) +
        p('Baris terakhir sengaja tidak ditulis sebagai dokumentasi. Akun pribadi adalah pekerjaan yang belum selesai. Memindahkannya butuh waktu, karena pemilik kos harus mendaftar dengan namanya sendiri, jadi mulailah lebih awal dan pantau.') },
      { id: 'ongkos', title: 'Akui ongkosnya', body:
        p('Pekerjaan ini memakan waktu yang bisa dirasakan orang lain. Misalkan dua hari habis untuk memindahkan pengecualian dan menulis catatan, sementara pengelola menunggu laporan bulanan. Laporannya mundur, dan ia berhak tahu sebabnya.',
          'Jangan bersembunyi di balik istilah teknis. Jelaskan apa yang ia dapat: pengaturan kamar yang bisa ia ubah sendiri, dan tagihan yang tidak akan salah alamat. Kalau tenggat laporannya memang tidak bisa bergeser, kecilkan catatannya menjadi tiga keputusan terpenting. ' + b('Sedikit yang selesai lebih berguna daripada rencana dokumentasi yang lengkap.')) },
      { id: 'rawat', title: 'Kebiasaan yang menjaganya tetap hidup', body:
        p('Catatan juga bisa menua. Jadwal pencadangan akan berpindah suatu hari nanti, dan kalau berkasnya tidak ikut berubah, ia akan menyesatkan orang dengan sangat meyakinkan.') +
        cycle('Merawat alasan', 'Putaran kecil yang menempel pada pekerjaan sehari-hari, tanpa jadwal khusus.', 'Alasan',
          ['Lahir', 'Pengecualian baru membawa alasannya di hari yang sama'],
          ['Terbaca', 'Berkasnya tersimpan di samping kode'],
          ['Diperiksa', 'Saat kodenya disentuh, alasannya ikut dibaca'],
          ['Dicabut', 'Kalau syaratnya terpenuhi, hapus aturan dan catatannya']) +
        p('Terakhir, tunjukkan berkas itu kepada pemilik lama. Membaca catatanmu akan memancing satu atau dua hal yang baru ia ingat. Kalau ia menambahkan sesuatu, kamu tahu bentuk catatannya sudah tepat: cukup jelas untuk dikoreksi, dan cukup pendek untuk selesai dibaca.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w27-26-ini-lebih-penting-dari-laporan',
    title: '“Ini Lebih Penting dari Laporan Saya?”',
    excerpt: 'Kamu sedang menulis catatan alasan, sementara orang lain menunggu hasil yang bisa ia lihat. Cara menjawabnya tanpa istilah teknis dan tanpa membela diri.',
    tags: ['Komunikasi', 'Prioritas'],
    lead: 'Pertanyaannya sopan, nadanya tidak. Di layarmu baru ada tiga keputusan yang tercatat, dan di ujung telepon ada orang yang laporannya belum juga jadi.',
    sections: [
      { id: 'situasi', title: 'Situasinya', body:
        p('Kamu baru mengambil alih aplikasi penjadwalan sebuah klinik hewan. Pengelolanya menunggu laporan kunjungan bulanan untuk dibawa ke pemilik klinik. Kamu bilang akan mundur beberapa hari karena sedang merapikan catatan tentang aturan-aturan lama.',
          'Ia diam sebentar, lalu bertanya, “Itu lebih penting dari laporan saya?”',
          'Kamu tahu jawabannya. Kemarin kamu menemukan bahwa slot pukul dua siang sengaja dikunci, dan tidak seorang pun ingat kenapa. Tetapi bagaimana menerangkan nilai sebuah berkas teks kepada orang yang tidak pernah membuka kode?') },
      { id: 'dengar', title: 'Apa yang sebenarnya ia tanyakan', body:
        p('Kalimat itu mudah terdengar sebagai serangan. Coba dengar sebagai informasi. Ia punya pertemuan, ada orang yang akan menagihnya, dan kamu baru saja memindahkan masalahmu ke mejanya tanpa memberi bahan untuk menjelaskan.') +
        vs('Terjemahan pertanyaannya', 'Yang terucap', 'Yang mungkin dimaksud',
          ['Itu lebih penting dari laporan saya?', 'Apa yang harus kukatakan ke pemilik klinik?'],
          ['Kapan selesainya?', 'Apakah tanggal kali ini bisa dipegang?'],
          ['Dulu cepat, kok', 'Apakah kamu sanggup menggantikan yang lama?']) +
        p('Baris ketiga jarang diucapkan terang-terangan. Kamu orang baru, dan kepercayaan kepadamu belum terbentuk. Kemunduran pertama dibaca sebagai petunjuk tentang kemunduran berikutnya.') },
      { id: 'salah', title: 'Jawaban yang memperburuk', body:
        ul('“Ini penting untuk ' + 'jangka panjang.” Benar, dan tidak memberi tahu apa-apa. Pertemuannya hari Jumat.',
          '“Kodenya berantakan, harus dibereskan dulu.” Ia mendengar bahwa sistem yang ia andalkan rusak, dan orang lama ikut tercoreng.',
          '“Ya sudah, laporannya saya kerjakan dulu.” Kamu menyerah tanpa menyebut risikonya. Kalau nanti slot pukul dua terbuka dan bentrok, ia berhak bertanya kenapa tidak diperingatkan.') +
        p('Ketiganya punya kesamaan: kamu memutuskan sendirian, entah untuk maju atau mundur, dan ia tidak diberi bahan untuk ikut menimbang.') },
      { id: 'sepuluh', title: 'Sepuluh menit untuk menyusun jawaban', body:
        story('Dari terpojok ke pilihan bersama', 'Waktunya contoh. Kamu boleh menutup telepon dulu dan berjanji menelepon balik.',
          { at: 'Menit 0–2', title: 'Tanyakan kebutuhannya', text: '“Laporannya dipakai kapan, dan angka mana yang wajib ada?”', tag: 'mulai di sini' },
          { at: 'Menit 2–5', title: 'Cari satu contoh nyata', text: 'Pilih keanehan yang akibatnya bisa ia bayangkan, misalnya slot pukul dua.' },
          { at: 'Menit 5–7', title: 'Potong catatanmu', text: 'Mana yang harus ditulis sekarang supaya laporannya sendiri tidak salah?' },
          { at: 'Menit 7–10', title: 'Tawarkan dua pilihan', text: 'Masing-masing dengan tanggal dan akibatnya.', mood: 'up' }) +
        p('Menit pertama sering sudah menyelesaikan setengah persoalan. Bisa jadi ia hanya membutuhkan satu angka, jumlah kunjungan, yang bisa kamu ambil dalam lima menit. Laporan lengkapnya ternyata baru dipakai akhir bulan.') },
      { id: 'kalimat', title: 'Kalimat yang bisa ia pakai', body:
        p('Hindari kata dokumentasi, refaktor, dan utang teknis. Ceritakan kejadian di dunianya:') +
        quote('“Kemarin saya menemukan jam dua siang sengaja dikunci di sistem, dan tidak ada yang mencatat sebabnya. Kalau saya buat laporan tanpa tahu, angkanya bisa menunjukkan klinik sepi di jam itu, padahal sengaja ditutup.”',
          '“Pilihannya begini. Jumlah kunjungan saja, sore ini. Atau laporan lengkap hari Selasa, setelah saya pastikan tiga aturan lama. Yang mana yang lebih menolong untuk pertemuan Ibu?”') +
        p('Sekarang catatanmu punya arti baginya. Ia berhubungan langsung dengan benar atau tidaknya laporan yang ia tunggu. Ia juga memegang kendali atas pilihan, dan punya kalimat untuk diteruskan ke pemilik klinik.') },
      { id: 'jujur', title: 'Kalau jawabannya memang “tidak lebih penting”', body:
        p('Ada kalanya ia benar. Kalau laporannya menentukan gaji dokter hewan hari Jumat, catatanmu harus menunggu. Kerjakan laporannya, sisihkan lima belas menit untuk menulis tiga keputusan secara kasar, lalu rapikan setelahnya. Catatan kasar yang ada hari ini tetap menyelamatkan ingatanmu.',
          'Bisa juga pertanyaannya menyadarkanmu bahwa kamu sedang bersembunyi di pekerjaan yang nyaman. Merapikan catatan terasa tenang, sementara laporan menuntutmu masuk ke bagian yang belum kamu pahami. Periksa dengan jujur: catatan mana yang benar-benar melindungi seseorang, dan mana yang hanya membuat berkasnya terlihat indah?',
          'Apa pun hasilnya, telepon itu memberi satu kebiasaan baik. Kabari kemunduran sebelum ditanya, dalam bahasa orang yang menunggu, lengkap dengan pilihan yang bisa ia ambil.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w27-27-tulis-kapan-boleh-dibongkar',
    title: 'Tulis Juga Kapan Aturannya Boleh Dibongkar',
    excerpt: 'Alasan menjelaskan kenapa sebuah aturan lahir. Syarat pembongkaran memberi tahu kapan ia boleh mati, dan itulah yang membuat orang berani menghapus.',
    tags: ['Keputusan teknis', 'Dokumentasi'],
    lead: '“Sementara” adalah kata yang umurnya bisa bertahun-tahun. Yang kurang di sampingnya hanya satu keterangan: sementara sampai kapan, dan siapa yang akan tahu.',
    sections: [
      { id: 'prinsip', title: 'Alasan saja belum membuat orang berani', body:
        p('Bayangkan kamu bekerja di toko pakaian daring dan menemukan catatan: “Ongkos kirim ke pulau tertentu dimatikan karena kurirnya bermasalah.” Bagus, alasannya ada. Tetapi apakah kurirnya masih bermasalah? Siapa yang memutuskan ia sudah beres? Kamu tahu sebabnya dan tetap tidak berani menyentuhnya.',
          'Tambahkan satu kalimat: “Nyalakan lagi setelah kontrak kurir baru berjalan.” Sekarang catatan itu menjadi petunjuk kerja. Kamu tinggal memeriksa apakah kontraknya sudah berjalan. ' + b('Alasan menerangkan masa lalu, syarat pembongkaran membuka masa depan.')) },
      { id: 'kenapa', title: 'Kenapa aturan jarang mati sendiri', body:
        p('Menambah aturan punya pendorong yang kuat: ada keluhan, ada tenggat, ada orang yang menunggu. Menghapusnya tidak punya pendorong apa pun. Tidak ada pelanggan yang menelepon untuk berkata bahwa sebuah pengecualian sudah tidak diperlukan.',
          'Risikonya juga timpang di mata orang yang bertugas. Kalau ia membiarkan aturan basi, hampir tidak ada yang tahu. Kalau ia menghapus dan ternyata masih dipakai, namanya yang disebut. Orang yang waras akan memilih membiarkan. Karena itu aturan menumpuk bahkan di tim yang isinya orang-orang rajin.',
          'Syarat pembongkaran mengubah timbangan itu. Penulis aturan memberi izin lebih dulu, tertulis, kepada siapa pun yang datang belakangan.') },
      { id: 'bentuk', title: 'Empat bentuk syarat yang bisa diperiksa', body:
        table(['Bentuk', 'Contoh', 'Cara memeriksa'],
          ['Tanggal', 'Berlaku sampai 31 Januari', 'Lihat kalender'],
          ['Kejadian', 'Sampai kontrak kurir baru berjalan', 'Tanya satu orang yang disebut'],
          ['Angka', 'Sampai pesanan dari pulau itu lewat 50 sebulan', 'Buka laporan'],
          ['Pengganti', 'Sampai layanan alamat baru dipakai', 'Lihat apakah penggantinya sudah hidup']) +
        p('Yang tidak termasuk: “sampai keadaan membaik”, “nanti kalau sudah stabil”, “sampai ada waktu”. Kalimat seperti itu terdengar seperti syarat, tetapi dua orang bisa membacanya dan menyimpulkan hal berbeda. Ujiannya mudah. Kalau orang yang tidak kenal denganmu bisa menjawab ya atau tidak, syaratnya cukup jelas.') },
      { id: 'lapisan', title: 'Yang terjadi kalau satu lapis hilang', body:
        stack('Catatan yang membuat aturan bisa dihapus', 'Dibaca dari bawah: tiap lapis bersandar pada yang di bawahnya.',
          { name: 'Pemeriksa', does: 'Nama atau peran yang bisa memastikan', without: 'semua orang menunggu orang lain' },
          { name: 'Syarat bongkar', does: 'Keadaan yang mengakhiri aturan', without: 'aturan menjadi abadi' },
          { name: 'Alasan', does: 'Sebab aturan dibuat', without: 'syaratnya tidak bisa dinilai' },
          { name: 'Keputusan', does: 'Apa yang berlaku sekarang', without: 'pembaca tidak tahu sedang membahas apa' }) +
        p('Lapisan teratas boleh dihilangkan kalau syaratnya berupa tanggal. Untuk syarat berupa kejadian, sebut perannya, misalnya “bagian pengiriman”, supaya tetap berlaku setelah orangnya berganti.') },
      { id: 'lain', title: 'Gagasan lama di tempat lain', body:
        p('Dunia di luar kode sudah lama memakai cara ini. Rambu “jalan ditutup” yang baik menyebut tanggal selesai. Perancah di gedung dipasang dengan rencana melepasnya. Surat izin punya masa berlaku, dan karena itu tidak perlu ada rapat untuk mengakhirinya.',
          'Bandingkan dengan pengumuman lama di papan kantor RT yang meminta warga tidak parkir di depan pos. Tidak ada tanggal, tidak ada sebab. Bertahun-tahun kemudian orang masih memutar mobilnya, dan tidak ada yang tahu bahwa posnya dulu sedang dicat.') },
      { id: 'batas', title: 'Ketika syaratnya “tidak pernah”', body:
        p('Sebagian aturan memang tidak menunggu dibongkar. Kewajiban menyamarkan nomor kartu, misalnya, berlaku selama toko menerima kartu. Tulis itu dengan terang: “Tidak boleh dihapus. Kalau ada yang meminta, bicarakan dengan [peran].” Pernyataan seperti ini juga menghemat perdebatan.',
          'Hati-hati pula dengan syarat yang berjalan otomatis. Aturan yang mati sendiri pada tanggal tertentu terdengar rapi, sampai kontrak kurirnya mundur sebulan dan pesanan ke pulau itu mulai masuk tanpa ada yang mengantar. Untuk hal yang menyentuh pelanggan, lebih aman kalau tanggalnya memunculkan pengingat, dan manusia yang memutuskan.',
          'Kebiasaan yang bisa kamu mulai hari ini kecil saja. Setiap kali mengetik kata “sementara”, jangan beri titik dulu. Lanjutkan dengan “sampai”, lalu isi dengan sesuatu yang bisa diperiksa orang lain.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w27-28-dokumentasi-nanti-kalau-longgar',
    title: 'Mitos “Dokumentasi Ditulis Nanti Kalau Sudah Longgar”',
    excerpt: 'Waktu longgar jarang datang, dan ingatan pergi lebih dulu. Dua kalimat pada hari kejadian mengalahkan dua halaman yang direncanakan bulan depan.',
    tags: ['Dokumentasi', 'Mitos kerja'],
    lead: 'Kamu baru saja menambahkan pengecualian yang membuatmu kesal. Kamu tahu persis kenapa. Besok kekesalannya hilang, dan bersamanya hilang pula penjelasan terbaik yang pernah ada.',
    sections: [
      { id: 'janji', title: 'Janji yang selalu tulus', body:
        p('Hampir setiap proyek punya tugas bernama “rapikan dokumentasi” yang berpindah dari satu papan ke papan berikutnya. Yang membuatnya berniat sungguh-sungguh. Setelah rilis ini selesai, setelah musim ramai lewat, setelah orang baru masuk, ia akan duduk dan menulis semuanya dengan baik.',
          'Bayangkan aplikasi pemesanan sebuah penyewaan tenda. Menjelang musim pernikahan, kamu menambahkan aturan: pesanan dari satu gedung tertentu tidak dikenai uang jaminan. Kamu sedang dikejar, jadi alasannya disimpan untuk nanti. Nanti itu tidak pernah punya tanggal.') },
      { id: 'terasa', title: 'Kenapa menunda terasa bijak', body:
        ul(b('Menulis dianggap pekerjaan besar.') + ' Kata “dokumentasi” memunculkan bayangan halaman panjang dengan daftar isi, sehingga menyelipkannya di hari sibuk terasa mustahil.',
          b('Kamu masih ingat semuanya.') + ' Pada hari kejadian, alasannya begitu jelas sampai mencatatnya terasa konyol.',
          b('Kualitas jadi dalih.') + ' “Daripada asal, lebih baik nanti sekalian bagus.” Kalimat itu terdengar bertanggung jawab.',
          b('Tidak ada yang rusak hari ini.') + ' Kerugiannya jatuh pada orang lain, di waktu yang belum kelihatan.') },
      { id: 'pudar', title: 'Apa yang hilang lebih dulu', body:
        p('Ingatan tidak menghilang sekaligus. Yang paling cepat pergi adalah bagian yang paling sulit ditemukan kembali.') +
        dots('Sisa ingatan sebulan kemudian', 'Gambaran umum untuk membandingkan, tanpa pengukuran.',
          ['Aturannya apa', 5, 'Masih terbaca di kode.'],
          ['Siapa yang meminta', 3, 'Kira-kira ingat bagiannya.'],
          ['Pilihan lain yang ditolak', 1, 'Sudah kabur.'],
          ['Kapan boleh dicabut', 0, 'Tidak pernah diucapkan ulang.']) +
        p('Ironisnya, yang bertahan paling lama adalah hal yang tidak perlu ditulis karena sudah ada di kode. Waktu longgar yang kamu tunggu akan tiba dengan membawa sisa yang paling tidak berharga. Kamu duduk rapi di depan halaman kosong, lalu menulis ulang apa yang bisa dibaca siapa pun.') },
      { id: 'murah', title: 'Hari termurah adalah hari ini', body:
        p('Pada hari pengecualian dibuat, semua bahan sudah terbuka di layarmu: pesan dari pemintanya, baris yang berubah, bahkan kekesalanmu. Kekesalan itu berguna. Ia menunjukkan bagian mana yang tidak wajar, dan bagian itulah yang akan membingungkan orang.') +
        screens('Catatan yang sama di tiga waktu', 'Panjangnya boleh pendek. Yang menentukan adalah kapan ditulis.',
          { name: 'Hari ini', state: 'ok', text: 'Gedung ini bayar jaminan tahunan. Cabut kalau kontraknya habis.' },
          { name: 'Bulan depan', state: 'loading', text: 'Kayaknya ada perjanjian, cari dulu...' },
          { name: 'Tahun depan', state: 'empty', text: 'Tidak ada yang tahu' }) +
        p('Dua kalimat di layar pertama butuh kurang dari satu menit. Bulan depan, informasi yang sama membutuhkan percakapan. Tahun depan, ia mungkin membutuhkan perselisihan dengan pihak gedung.') },
      { id: 'ganti', title: 'Kebiasaan penggantinya', body:
        p('Ganti janji besar dengan syarat kecil yang menempel pada pekerjaan:') +
        ol(b('Tidak ada pengecualian tanpa “karena”.') + ' Kalau kamu menulis syarat khusus, tulis sebabnya di baris atasnya sebelum menyimpan.',
          b('Jelek boleh, kosong jangan.') + ' “Gedung A gratis jaminan, permintaan pemilik, tanya bagian kontrak” sudah cukup.',
          b('Jadikan bagian dari tinjauan.') + ' Peninjau cukup bertanya satu hal: “Alasannya tertulis di mana?”',
          b('Rapikan saat lewat.') + ' Ketika suatu hari kamu membuka bagian itu lagi, perbaiki kalimatnya dua menit.') +
        p('Dengan cara ini waktu longgar tidak lagi menjadi syarat. Kalau suatu hari ia datang, kamu tinggal mengumpulkan kalimat yang sudah ada menjadi halaman yang enak dibaca. Kamu menyusun, tidak lagi mengarang ulang.') },
      { id: 'benar', title: 'Kapan menunda memang tepat', body:
        p('Menunda tidak selalu malas. Di tengah gangguan, ketika pelanggan tidak bisa memesan, pulihkan dulu layanannya. Cukup simpan satu baris kasar di mana saja, lalu lengkapi sebelum hari berakhir.',
          'Panduan untuk pengguna juga lebih baik menunggu sampai bentuk fiturnya tenang. Menulis petunjuk lengkap untuk layar yang masih berubah setiap hari hanya menghasilkan pekerjaan dua kali. Hal yang sama berlaku untuk percobaan yang kemungkinan besar dibuang minggu ini juga.',
          'Bedakan keduanya dengan bertanya: ' + b('kalau kutunda, apakah bahannya masih ada?') + ' Untuk panduan pengguna, layarnya masih bisa dilihat bulan depan. Untuk alasan sebuah pengecualian, bahannya hanya ada di kepalamu, dan sudah mulai menipis sejak kamu menutup laptop.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w27-29-catatan-keputusan-tiga-baris',
    title: 'Membuat Catatan Keputusan Tiga Baris di Dalam Proyek',
    excerpt: 'Keputusan, alasan, dan kapan boleh diubah. Pola pendek untuk menyelamatkan pilihan penting, lengkap dengan contoh lemah dan versi yang diperbaiki.',
    tags: ['Dokumentasi', 'Catatan kerja'],
    lead: 'Kalau sebuah format butuh pelatihan untuk mengisinya, orang akan berhenti pada entri kedua. Tiga baris cukup ringan untuk diisi sambil menunggu air mendidih.',
    sections: [
      { id: 'pola', title: 'Polanya', body:
        p('Buat satu berkas teks di folder utama proyek. Namanya bebas, asal mudah ditebak: ' + c('MENGAPA.md') + ' atau ' + c('KEPUTUSAN.md') + '. Setiap entri berisi tiga baris:') +
        pre('## Pesanan ditutup pukul 15.00\n- Keputusan: pesanan untuk besok ditutup pukul 15.00.\n- Alasan: pasar sayur langganan tutup pukul 16.30,\n  dan belanja butuh satu jam.\n- Boleh diubah kalau: kita punya pemasok yang\n  mengantar malam hari.') +
        p('Contoh ini dari aplikasi katering kantor, dan akan kita pakai sampai akhir. Judulnya ditulis sebagai kalimat, supaya orang bisa menemukan jawabannya hanya dengan menggulir. Tambahkan tanggal bila perlu, walaupun riwayat perubahan biasanya sudah menyimpannya.') },
      { id: 'pilih', title: 'Langkah 1: pilih tiga keputusan pertama', body:
        p('Jangan mulai dari daftar lengkap. Ambil tiga yang paling sering ditanyakan. Cara menemukannya: buka percakapan tim dan cari pertanyaan yang sudah kamu jawab lebih dari sekali.') +
        fig('Layakkah masuk berkas?', 'Satu jawaban ya sudah cukup.',
          ask('Pernah ditanyakan dua kali, menyentuh uang atau janji, atau tampak seperti kesalahan?'),
          row(node('Ya', 'Tulis tiga barisnya', true), node('Tidak', 'Biarkan kode yang menjelaskan'))) +
        p('Untuk katering itu, tiga yang terpilih adalah jam tutup pesanan, menu Jumat yang tidak bisa diubah, dan batas minimal sepuluh porsi. Warna tombol dan pilihan pustaka tidak masuk, karena tidak ada yang akan celaka kalau salah menebaknya.') },
      { id: 'isi', title: 'Langkah 2: isi, lalu uji kalimatnya', body:
        p('Draf pertama hampir selalu terlalu kabur. Bandingkan:') +
        table(['Baris', 'Lemah', 'Lebih baik'],
          ['Keputusan', 'Ada batas porsi', 'Pesanan minimal 10 porsi per alamat'],
          ['Alasan', 'Supaya efisien', 'Satu kurir hanya sanggup empat alamat sebelum jam makan siang'],
          ['Boleh diubah', 'Kalau perlu', 'Kalau kurir bertambah jadi tiga orang']) +
        p('Ada tiga ujian cepat. Untuk keputusan: apakah orang bisa mencocokkannya dengan kode? Untuk alasan: apakah ia menyebut kejadian atau keadaan nyata? Kata seperti efisien, aman, dan konsisten biasanya menutupi alasan yang belum digali. Untuk syarat: apakah orang lain bisa menjawab ya atau tidak tanpa bertanya kepadamu?',
          'Kalau kamu tidak tahu alasannya, tulis itu dengan jujur: “Alasan: tidak diketahui, sudah ditanyakan pada [tanggal].” Baris ini tetap berguna karena menghentikan pencarian berulang.') },
      { id: 'tempat', title: 'Langkah 3: letakkan di samping kode', body:
        p('Simpan berkasnya di dalam proyek, jangan di folder bersama yang terpisah. Ada dua keuntungan. Catatan ikut berpindah ketika proyeknya diserahkan, dan perubahan pada aturan bisa dikirim bersama perubahan pada catatannya.',
          'Lalu beri penunjuk arah dari kode:') +
        pre('// Alasan jam 15.00: lihat MENGAPA.md, "Pesanan ditutup"\nconst ORDER_CUTOFF = "15:00";') +
        p('Penunjuk ini penting. Orang yang sedang mengubah angka itu membuka kode, dan mungkin tidak tahu berkasmu ada. Satu baris komentar mengantarnya ke sana tepat saat dibutuhkan.') },
      { id: 'ubah', title: 'Langkah 4: ketika keputusannya berubah', body:
        p('Suatu hari pemasok malam ditemukan dan jam tutup mundur ke pukul 19.00. Jangan menambah entri baru dan membiarkan yang lama. Pembaca akan menemukan dua aturan yang bertentangan.') +
        ol('Ubah baris keputusan dan alasannya dalam perubahan yang sama dengan kodenya.',
          'Tinggalkan satu kalimat jejak bila berguna: “Dulu 15.00, saat masih belanja sendiri.”',
          'Kalau aturannya hilang seluruhnya, hapus entrinya. Riwayat perubahan tetap menyimpannya.') +
        p('Sebagian tim memilih berkas terpisah untuk setiap keputusan dan tidak pernah menghapus yang lama. Praktik itu dikenal sebagai architecture decision record, dan cocok untuk sistem besar dengan banyak pengambil keputusan. Untuk proyek kecil, satu berkas biasanya lebih sering dibaca.') },
      { id: 'jaga', title: 'Menjaganya tetap pendek', body:
        checks('Sebelum menyimpan sebuah entri',
          'Tiga barisnya terisi, termasuk kapan boleh diubah',
          'Alasannya menyebut keadaan nyata, tanpa kata sifat kosong',
          'Judulnya bisa dipahami tanpa membaca isinya',
          'Ada penunjuk dari kode ke entri ini',
          'Tidak ada kata sandi, kunci, atau data pribadi di dalamnya') +
        p('Kalau berkasmu mulai melewati dua layar, periksa isinya. Mungkin ada keputusan yang sudah tidak berlaku, atau catatan rapat yang ikut terselip. Pindahkan yang panjang ke tempat lain dan sisakan tautannya.',
          'Mulailah sekarang dengan satu entri saja. Pilih pertanyaan terakhir yang kamu jawab di grup tim, salin jawabanmu, dan pecah menjadi tiga baris. Lain kali pertanyaan itu muncul, balas dengan tautan.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w27-30-catatan-yang-menyelamatkanmu',
    title: 'Catatan Pendek yang Pernah Menyelamatkan Harimu',
    excerpt: 'Komentar di kode, pesan lama, atau kertas tempel di mesin cetak. Tinjau kenapa catatan itu berhasil, lalu tiru sifatnya untuk orang lain.',
    tags: ['Refleksi', 'Dokumentasi'],
    lead: 'Seseorang yang mungkin tidak kamu kenal pernah menulis satu kalimat, lalu pergi. Bertahun-tahun kemudian kalimat itu menghematmu satu sore. Apa yang ia lakukan dengan benar?',
    sections: [
      { id: 'ingat', title: 'Cari catatannya dulu', body:
        p('Ingat satu catatan pendek yang benar-benar menolongmu. Tidak perlu dari dunia kode. Kertas di printer kantor bertuliskan “kalau macet, buka tutup belakang, jangan ditarik dari depan” termasuk. Label di toples dapur ibumu termasuk. Balasan orang asing di forum, bertanggal sepuluh tahun lalu, sangat termasuk.',
          'Tulis bunyinya sedekat mungkin dengan aslinya. Perhatikan panjangnya. Kebanyakan orang menemukan bahwa catatan yang paling mereka ingat bisa dibaca dalam satu tarikan napas.') },
      { id: 'dimana', title: 'Di mana kamu menemukannya?', body:
        p('Ini pertanyaan yang paling banyak mengungkap. Apakah kamu mencarinya, atau catatan itu sudah berada tepat di depan matamu saat dibutuhkan?',
          'Kalau ' + b('sudah ada di depan mata') + ', penulisnya memikirkan tempat. Kertas di printer bekerja karena ditempel di printer. Isi yang sama di buku panduan lantai dua tidak akan menolong siapa pun.',
          'Kalau ' + b('kamu mencarinya') + ', penulisnya memakai kata-kata yang juga kamu pakai. Ia menyalin pesan galatnya utuh, atau menyebut gejalanya dengan bahasa orang yang sedang bingung.',
          'Kalau ' + b('seseorang menunjukkannya') + ', berarti catatannya bagus dan letaknya buruk. Kamu beruntung ada orang yang tahu. Orang berikutnya mungkin tidak.') },
      { id: 'isi', title: 'Bagian mana yang membuatnya bekerja?', body:
        p('Cocokkan catatanmu dengan ciri di bawah. Jarang ada yang punya semuanya, dan biasanya satu ciri terasa paling menentukan.') +
        table(['Ciri', 'Bunyinya', 'Yang diberikannya kepadamu'],
          ['Peringatan', '“Jangan tarik dari depan”', 'Mencegah reaksi pertama yang keliru'],
          ['Sebab', '“...karena rodanya patah”', 'Kamu bisa menilai sendiri'],
          ['Jalan keluar', '“Buka tutup belakang”', 'Langkah yang langsung bisa dicoba'],
          ['Penenang', '“Bunyi keras itu normal”', 'Kamu berhenti panik'],
          ['Penunjuk', '“Tanya bagian umum, meja 4”', 'Tahu harus ke siapa']) +
        p('Ciri keempat sering dilupakan ketika orang menulis panduan. Padahal di tengah kebingungan, mengetahui bahwa sesuatu memang seharusnya begitu bisa lebih menolong daripada lima langkah perbaikan.') },
      { id: 'penulis', title: 'Apakah penulisnya tahu?', body:
        chat('Pesan yang jarang dikirim', 'Butuh satu menit untuk menulisnya, dan sering tersimpan lama di ingatan penerimanya.',
          { who: 'Kamu', text: 'Komentar yang kamu tulis soal zona waktu di laporan absensi barusan menyelamatkanku. Makasih ya.', me: true },
          { who: 'Penulisnya', text: 'Hah, itu masih ada? Aku nulisnya sambil ngomel, haha.' }) +
        p('Hampir selalu jawabannya tidak. Penulis catatan bekerja tanpa penonton. Ia tidak mendapat kabar ketika tulisannya terpakai, sehingga mudah menyimpulkan bahwa menulis itu sia-sia dan berhenti melakukannya.',
          'Kalau di timmu orang jarang menulis, mungkin sebabnya di sini. Catatan yang buruk dikeluhkan, catatan yang bagus dilewati dalam diam. Satu ucapan terima kasih yang spesifik memberi tahu penulisnya jenis kalimat apa yang layak ia ulangi.') },
      { id: 'sebaliknya', title: 'Catatan apa yang waktu itu kamu harapkan ada?', body:
        p('Sekarang ingat hari yang berlawanan, saat kamu berputar-putar dan akhirnya menemukan jawabannya sendiri. Bayangkan ada secarik kertas di tempat kamu pertama kali tersandung. Apa bunyinya?',
          'Kalau kamu bisa mengucapkannya sekarang, kamu memegang catatan yang belum ditulis siapa pun. Kamu juga tahu persis di mana harus menempelkannya, karena kamu masih ingat di mana kamu berdiri waktu itu.',
          'Kalau kamu sudah tidak ingat rinciannya, itu pun pelajaran. Jarak antara tersandung dan lupa ternyata pendek. Lain kali, menulislah sebelum rasa leganya datang, sebab begitu lega, kejadian itu berubah menjadi hal biasa.') },
      { id: 'langkah', title: 'Dua kiriman kecil', body:
        ol('Ucapkan terima kasih kepada satu penulis catatan yang masih bisa kamu hubungi. Sebut catatannya, dan sebut apa yang berhasil ia hemat untukmu.',
          'Tulis satu catatan untuk orang berikutnya, di tempat kamu terakhir kali tersandung.') +
        checks('Catatan yang layak ditinggalkan',
          'Muat dalam satu tarikan napas',
          'Diletakkan di tempat orang akan tersandung',
          'Memakai kata yang akan dipakai orang yang bingung',
          'Memuat satu “karena”') +
        p('Kamu mungkin tidak akan pernah tahu siapa yang memakainya. Penulis kertas di printer itu juga tidak tahu tentang kamu. Rantai kecil semacam ini berjalan tanpa tepuk tangan, dan sekarang giliranmu memegang satu mata rantainya.') },
    ],
  },
];
