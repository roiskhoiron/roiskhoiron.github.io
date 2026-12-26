import { p, ul, ol, b, c, pre, quote, table, checks, story, stack, chat, iceberg, screens, dots, receipt, fig, row, node, arr, ask, anatomy, vs } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w02-25-mencegah-permintaan-ganda',
    title: 'Mencegah Permintaan Ganda Tanpa Mengandalkan Keberuntungan',
    excerpt: 'Mengunci tombol selesai dalam satu jam, tetapi lubangnya masih ada. Pelajari penjagaan di layar, server, dan pesan, berikut harga masing-masing.',
    tags: ['Idempotensi', 'Backend'],
    lead: 'Permintaan yang sama akan datang lebih dari sekali. Rancangan yang baik menerima kenyataan itu, lalu memastikan hasilnya tetap satu.',
    sections: [
      { id: 'mudah', title: 'Perbaikan pertama memang mudah', body:
        p('Sebuah layanan bus antarkota menerima keluhan: satu penumpang memegang dua kursi untuk keberangkatan yang sama. Kamu menemukan penyebabnya di tombol Pesan Kursi yang diam selama permintaan berjalan.',
          'Kamu memperbaikinya sebelum makan siang. Begitu disentuh, tombol terkunci dan tulisannya berubah menjadi “Memesan kursi...”. Ketukan beruntun tidak lagi menghasilkan apa-apa. Orang pun tahu ada yang sedang dikerjakan.',
          'Perbaikan itu layak dirilis hari itu juga. Ia menghapus sebagian besar alasan orang mengulang. Hanya saja, ia belum menjawab pertanyaan yang lebih dalam: apa yang terjadi kalau permintaan kedua tetap sampai ke server?') },
      { id: 'lubang', title: 'Lubang yang tertinggal', body:
        p('Kunci tadi hidup di ingatan aplikasi. Kalau aplikasinya ditutup, halamannya dimuat ulang, atau ponselnya kehabisan baterai, kunci itu ikut hilang. Penumpang membuka lagi, mendapati tombol yang segar, dan menekannya.',
          'Ada juga pengulangan yang tidak melibatkan jari sama sekali. Sebagian pustaka jaringan mencoba kembali ketika koneksinya putus. Antrean pesan bisa mengantarkan satu tugas lebih dari sekali. Dari sisi server, semuanya tampak sama: permintaan yang sah, lengkap, dan sudah pernah ia kerjakan.') +
        fig('Permintaan kedua tetap menemukan jalan', 'Kotak yang disorot adalah satu-satunya tempat yang dilewati semua jalan.',
          row(node('Buka ulang aplikasi', 'kunci hilang'), arr(), node('Server', 'harus mengenali', true), arr(), node('Data kursi', 'tetap satu')),
          row(node('Jaringan mencoba lagi', 'tanpa sentuhan'), arr(), node('Server', 'pintu yang sama', true))) },
      { id: 'nomor', title: 'Beri nomor pada setiap niat', body:
        p('Server tidak bisa menebak apakah dua permintaan berasal dari satu niat. Dua kursi di bus yang sama bisa jadi untuk penumpang dan ibunya. Karena itu aplikasi perlu memberi tahu.',
          'Caranya, saat penumpang mulai memesan, aplikasi membuat satu nomor acak yang unik dan menyimpannya. Nomor itu dikirim bersama permintaan. Kalau permintaan yang sama harus diulang, nomornya tetap yang lama. Para pengembang menyebutnya ' + b('idempotency key') + '.',
          'Server mencatat nomor tersebut bersama hasilnya. Ketika nomor yang sudah dikenal datang lagi, ia tidak memesan kursi baru. Ia mengirim ulang jawaban yang dulu. Penumpang yang tadinya melihat layar kosong akhirnya mendapat kabar: kursi 7A, berhasil.') +
        table(['Keadaan', 'Yang dilakukan server'],
          ['Nomor baru', 'Kerjakan, simpan hasilnya bersama nomor'],
          ['Nomor lama, sudah selesai', 'Kirim ulang jawaban yang tersimpan'],
          ['Nomor lama, masih dikerjakan', 'Minta menunggu, jangan mulai lagi'],
          ['Nomor lama, isinya berbeda', 'Tolak, karena ada yang salah di aplikasi']) },
      { id: 'harga', title: 'Harganya lebih dari satu jam', body:
        p('Baris ketiga dan keempat pada tabel itu menjelaskan kenapa pekerjaan ini tidak selesai sebelum makan siang.') +
        receipt('Struk penjagaan di server', 'Contoh rincian untuk satu tombol. Besarnya berbeda di setiap sistem.', 'beberapa hari kerja',
          ['Tempat menyimpan nomor dan hasil', 'tabel baru'],
          ['Menjaga dua permintaan bersamaan', 'aturan unik di basis data'],
          ['Menentukan umur nomor', 'satu keputusan bersama'],
          ['Menyimpan nomor di ponsel', 'perubahan aplikasi'],
          ['Menguji semua keadaan', 'jangan dilewati']) +
        p('Umur nomor perlu disepakati kedua sisi. Kalau server melupakannya setelah satu jam sementara ponsel masih mengulang keesokan harinya, permintaan lama akan dianggap baru. Kalau disimpan selamanya, tempat penyimpanannya terus tumbuh.') },
      { id: 'pesan', title: 'Lapisan yang berupa kalimat', body:
        p('Sekuat apa pun dua penjagaan itu, akan ada saat ketika jawaban tidak kunjung datang. Di situ layar harus berbicara dengan hati-hati. Menulis “Pemesanan gagal” akan mendorong orang memesan ulang dari awal, dengan niat dan nomor yang baru.') +
        quote('“Kami belum menerima kepastian. Buka Tiket Saya untuk memeriksa sebelum memesan lagi.”') +
        p('Kalimat itu jujur, dan ia menunjukkan tempat memeriksa. Pastikan halaman Tiket Saya memang menampilkan data terbaru dari server. Kalau tidak, kamu hanya memindahkan kebingungannya.') },
      { id: 'pilih', title: 'Seberapa jauh kamu perlu melangkah', body:
        p('Tidak semua tombol pantas mendapat ketiganya. Mengubah nama profil dua kali dengan isi yang sama menghasilkan nama yang sama, jadi pengulangannya tidak berbahaya. Kadang aturan sederhana di basis data sudah cukup, misalnya satu kursi hanya boleh dimiliki satu pemesanan.',
          'Untuk uang, persediaan terbatas, dan pengajuan resmi, jangan berhenti di kunci tombol. Rilis dulu perbaikan satu jamnya supaya kerusakan berkurang, lalu biarkan pekerjaannya tetap terbuka sampai penjagaan di server selesai. Dua perbaikan itu saling melengkapi, dan hanya satu yang benar-benar menutup pintunya.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w02-26-hampir-menutup-tiket',
    title: 'Tiketnya Hampir Ditutup, Lalu Kamu Mencoba Satu Hal Lagi',
    excerpt: 'Tombol sudah terkunci, tiket tinggal digeser ke “selesai”. Kenali momen ketika perbaikan baru menutup gejala, dan lakukan satu percobaan tambahan.',
    tags: ['Pengujian', 'Kebiasaan kerja'],
    lead: 'Kursor sudah berada di atas tulisan “Selesai”. Satu percobaan kecil sebelum mengekliknya bisa mengubah seluruh isi tiket.',
    sections: [
      { id: 'momen', title: 'Rasa beres yang datang lebih dulu', body:
        p('Tiketnya berbunyi: “Lapangan futsal terpesan dua kali.” Kamu mengunci tombol setelah ditekan, mencobanya sepuluh kali, dan setiap percobaan menghasilkan satu pesanan. Baru satu jam berlalu. Harimu mendadak terasa lapang.',
          'Sebelum menggeser tiket, terlintas satu hal. Kamu menekan Pesan, menutup aplikasi, membukanya lagi, lalu menekan Pesan sekali lagi.',
          'Dua pesanan. Lapangan yang sama, jam yang berdekatan, akun yang sama.',
          'Kecewanya wajar. Namun lihat dari sisi lain: bug itu baru saja ditemukan oleh orang yang bisa memperbaikinya, di tempat yang tidak merugikan siapa pun.') },
      { id: 'terjadi', title: 'Apa yang sebenarnya kamu perbaiki', body:
        p('Laporannya berbicara tentang data: lapangan terpesan dua kali. Perbaikanmu berbicara tentang tombol. Keduanya berhubungan, tetapi tidak sama. Kamu sudah menutup ' + b('satu jalan') + ' menuju kerusakan, sementara laporan meminta kerusakannya tidak terjadi lagi.') +
        chat('Percakapan dengan tiketmu sendiri', 'Pertanyaannya sederhana, dan jawabannya memisahkan gejala dari sebab.',
          { who: 'Tiket', text: 'Lapangan terpesan dua kali.' },
          { who: 'Kamu', text: 'Tombolnya sudah kukunci.', me: true },
          { who: 'Tiket', text: 'Kalau permintaannya datang lewat jalan lain?' },
          { who: 'Kamu', text: 'Hmm. Masih dua.', me: true }) +
        p('Sepuluh percobaanmu tadi juga tidak seberagam yang terasa. Semuanya menguji hal yang sama, yaitu tombol yang ditekan beruntun pada halaman yang tetap terbuka. Mengulang jalan yang sama sepuluh kali memberi rasa yakin, tanpa menambah pengetahuan.') },
      { id: 'tanda', title: 'Tanda kamu berhenti terlalu cepat', body:
        ul('Perbaikanmu hanya ada di layar, sementara keluhannya tentang data.',
          'Kamu bisa menjelaskan apa yang diubah, tetapi belum bisa menjelaskan kenapa kerusakannya mustahil terulang.',
          'Kamu menguji dengan cara persis seperti yang ada di kepalamu saat menulis kode.',
          'Ada kalimat “harusnya sudah aman” di komentar tiketmu.') +
        p('Kata “harusnya” pantas mendapat perhatian khusus. Biasanya ia muncul tepat di tempat yang belum diperiksa.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah menemukan lubangnya', body:
        p('Jangan membuang perbaikan pertamamu. Ia tetap berguna dan bisa membantu orang hari ini. Yang perlu diubah adalah cerita di sekelilingnya.') +
        story('Dari kecewa ke rencana', 'Pembagian waktu ini contoh. Yang penting, temuanmu tertulis sebelum kamu mulai mengetik kode lagi.',
          { at: 'Menit 0–2', title: 'Tulis langkahnya', text: 'Tekan, tutup, buka, tekan. Hasil: dua pesanan.' },
          { at: 'Menit 2–4', title: 'Ulangi sekali', text: 'Pastikan kejadiannya tetap dan tidak kebetulan.' },
          { at: 'Menit 4–6', title: 'Buka lagi tiketnya', text: 'Tambahkan temuan dan bukti datanya.', tag: 'jangan disimpan sendiri' },
          { at: 'Menit 6–8', title: 'Pisahkan dua pekerjaan', text: 'Kunci tombol dirilis sekarang. Penjagaan server menyusul.', mood: 'up' },
          { at: 'Menit 8–10', title: 'Ajak orang backend', text: 'Tunjukkan rekaman pendek dan tanyakan pilihan yang ada.', mood: 'up' }) +
        p('Pesan ke rekan backend tidak perlu panjang. “Kunci tombol menutup ketukan beruntun. Kalau aplikasinya dibuka ulang, pesanan kedua masih lolos. Bisa kita jaga di server?” sudah memuat keadaan, batas, dan permintaannya.') },
      { id: 'kabar', title: 'Mengabari orang yang menunggu', body:
        p('Mungkin pengelola lapangan sudah mendengar bahwa bug-nya beres. Sampaikan keadaan yang sebenarnya dengan bahasa mereka: kejadian akan jauh berkurang mulai hari ini, tetapi belum hilang sepenuhnya, dan perbaikan lanjutannya butuh beberapa hari.',
          'Beri mereka sesuatu yang bisa dilakukan sementara itu. Misalnya, memeriksa daftar pesanan dari akun yang sama setiap sore. Kabar buruk yang disertai langkah lebih mudah diterima daripada kabar baik yang nanti terbukti keliru.') },
      { id: 'cukup', title: 'Kapan boleh berhenti mencari', body:
        p('Selalu ada satu percobaan lagi yang bisa dilakukan, dan kamu tidak bisa mencoba semuanya. Ukurannya kira-kira begini: berhentilah ketika kamu bisa menyebut apa yang menjaga datanya, tanpa menyebut kebiasaan pengguna.',
          '“Orang tidak mungkin menutup aplikasi secepat itu” adalah harapan tentang perilaku. “Basis data menolak dua pesanan untuk lapangan dan jam yang sama” adalah penjagaan. Untuk tiket kecil yang tidak menyentuh data, satu percobaan tambahan sudah lebih dari cukup. Geser tiketnya dan nikmati sorenya.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w02-27-nomor-antrean-untuk-sebuah-niat',
    title: 'Idempotency Key: Nomor Antrean untuk Sebuah Niat',
    excerpt: 'Istilahnya terdengar berat, idenya setua loket pelayanan. Pahami bedanya niat dan sentuhan, kapan nomor dibuat, dan di mana cara ini bisa gagal.',
    tags: ['Idempotensi', 'API'],
    lead: 'Bayangkan loket yang petugasnya mencatat nomor antreanmu. Kamu boleh datang tiga kali dengan nomor yang sama, dan urusanmu tetap dihitung satu.',
    sections: [
      { id: 'loket', title: 'Loket yang punya ingatan', body:
        p('Kamu datang ke kantor kelurahan untuk meminta surat pengantar dan memegang nomor 42. Petugas mengerjakan suratnya. Sebelum sempat menerima, kamu keluar mengangkat telepon. Ketika kembali, kamu tidak yakin apakah permintaanmu tadi diproses.',
          'Kamu menunjukkan nomor 42 lagi. Petugas melihat catatannya dan berkata, “Sudah jadi, ini suratnya.” Ia tidak membuat surat kedua. Nomor itu mengubah pertanyaan “apakah orang ini meminta sesuatu?” menjadi “apakah permintaan ini sudah pernah kukerjakan?”',
          'Di dunia backend, nomor tersebut bernama ' + b('idempotency key') + '. Sebuah operasi disebut idempoten bila menjalankannya berkali-kali memberi akibat yang sama dengan menjalankannya sekali.') },
      { id: 'niat', title: 'Sekali per niat, jangan sekali per sentuhan', body:
        p('Seluruh kekuatan cara ini bergantung pada kapan nomornya dibuat. Kalau aplikasi membuat nomor baru setiap kali tombol disentuh, tiga sentuhan membawa tiga nomor. Server akan melihat tiga urusan berbeda, dan penjagaannya tidak berguna.',
          'Nomor yang benar lahir ketika niatnya lahir, misalnya saat halaman konfirmasi dibuka. Ia bertahan selama niat itu belum selesai, melewati sentuhan berulang dan aplikasi yang tertutup.') +
        story('Umur satu nomor', 'Contoh untuk seorang pedagang yang membayar tagihan listrik kiosnya.',
          { at: 'Mulai', title: 'Halaman konfirmasi dibuka', text: 'Nomor A dibuat dan disimpan di ponsel.', tag: 'niat lahir' },
          { at: 'Coba 1', title: 'Bayar ditekan', text: 'Nomor A dikirim. Jawabannya hilang di jalan.', mood: 'down' },
          { at: 'Coba 2', title: 'Bayar ditekan lagi', text: 'Tetap nomor A. Server mengirim ulang jawaban.', mood: 'up' },
          { at: 'Selesai', title: 'Bukti diterima', text: 'Nomor A boleh dilepas dari ponsel.' },
          { at: 'Bulan depan', title: 'Tagihan baru', text: 'Niat baru, jadi nomor B.' }) +
        p('Kalau pedagang itu mengubah jumlah pembayaran, niatnya sudah berbeda. Buat nomor baru. Mengirim isi yang berbeda dengan nomor lama seharusnya ditolak oleh server, sebab tidak jelas permintaan mana yang dimaksud.') },
      { id: 'server', title: 'Apa yang harus diingat server', body:
        p('Mengingat nomor saja belum cukup. Pedagang tadi membutuhkan jawabannya, jadi server menyimpan hasilnya juga. Ada satu jebakan di sini: pekerjaan dan catatan nomor harus tersimpan bersama-sama. Kalau pembayaran sudah tercatat tetapi nomornya belum sempat disimpan ketika server mati, permintaan ulang akan dikerjakan lagi.',
          'Jika keduanya berada di basis data yang sama, bungkus dalam satu transaksi. Lalu pasang aturan unik pada kolom nomor, supaya dua permintaan yang datang bersamaan tidak sama-sama merasa menjadi yang pertama.') +
        pre('buat tabel permintaan (\n  pengguna   teks,\n  nomor      teks,\n  sidik_isi  teks,\n  jawaban    teks,\n  UNIK (pengguna, nomor)\n)') +
        p('Potongan di atas hanya kerangka, bukan perintah basis data sungguhan. Nomornya dipasangkan dengan pengguna supaya jawaban milik satu orang tidak pernah terkirim ke orang lain. Kolom ' + c('sidik_isi') + ' menyimpan ringkasan isi permintaan untuk mendeteksi nomor lama yang membawa isi berbeda.') },
      { id: 'alami', title: 'Ada operasi yang sudah idempoten sejak lahir', body:
        p('Bandingkan dua perintah kepada orang di dekat sakelar. “Nyalakan lampunya” boleh diulang lima kali, lampunya tetap menyala. “Tekan sakelarnya” yang diulang lima kali akan membuat ruangan berkedip.') +
        table(['Aman diulang', 'Berbahaya diulang'],
          ['Atur jumlah pesanan menjadi 3', 'Tambah jumlah pesanan 1'],
          ['Tandai tagihan sebagai lunas', 'Potong saldo Rp50.000'],
          ['Hapus alamat nomor 12', 'Hapus alamat paling atas']) +
        p('Kadang kamu bisa mengubah perintah dari kolom kanan ke kolom kiri dan tidak membutuhkan nomor sama sekali. Coba itu dulu. Tetap hati-hati dengan urutan: “atur menjadi 3” yang terlambat datang bisa menimpa perubahan yang lebih baru.') },
      { id: 'retak', title: 'Di mana ide ini retak', body:
        ul(b('Pihak luar tidak mengenal nomormu.') + ' Kalau server memanggil layanan pembayaran lain, pengulangan ke sana butuh penjagaan sendiri. Banyak layanan menyediakan nomor serupa, jadi baca dokumentasinya.',
          b('Dua niat yang memang sama.') + ' Dua orang dalam satu keluarga membayar tagihan yang sama dari dua ponsel. Nomornya berbeda. Yang bisa menahan adalah aturan bisnis: tagihan yang sudah lunas tidak bisa dibayar lagi.',
          b('Nomor yang sudah dilupakan.') + ' Server biasanya menghapus catatan lama. Pengulangan yang datang setelah itu tampak seperti permintaan baru.') +
        p('Jadi nomor ini menjawab satu pertanyaan saja, yaitu apakah permintaan tersebut pengulangan. Pertanyaan apakah permintaan itu ' + b('masuk akal') + ' tetap harus dijawab oleh aturan bisnismu.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w02-28-mitos-tombol-dikunci-pasti-aman',
    title: 'Mitos: Tombol Sudah Dikunci, Data Ganda Mustahil',
    excerpt: 'Tombol yang mati setelah ditekan terlihat seperti bukti keamanan. Kenali empat jalan yang melewatinya, dan tempatkan kunci itu pada tugas yang tepat.',
    tags: ['Backend', 'Data ganda'],
    lead: 'Mengunci tombol sama seperti mengunci pintu depan. Berguna, wajib, dan tidak banyak berarti kalau rumahnya punya empat pintu lain.',
    sections: [
      { id: 'terasa', title: 'Kenapa terasa meyakinkan', body:
        p('Kamu mengerjakan halaman donasi untuk sebuah lembaga sosial. Setelah tombol Donasi dikunci, kamu menekannya berkali-kali dengan semangat. Tidak terjadi apa-apa. Kamu melihat sendiri bahwa sentuhan kedua mati di tempat.',
          'Bukti yang bisa dilihat mata memang kuat. Masalahnya, yang kamu saksikan hanya satu tombol, di satu layar, selama satu kali halaman terbuka. Kata “mustahil” membutuhkan lebih banyak daripada itu.',
          'Kebiasaan bahasa ikut berperan. Kita bilang “permintaannya dari tombol itu”, seolah tombol adalah satu-satunya asal. Server tidak mengenal tombol. Ia hanya menerima permintaan lewat jaringan, dan siapa pun atau apa pun yang memegang izin bisa mengirimnya.') },
      { id: 'jalan', title: 'Empat jalan yang tidak melewati kunci', body:
        ul(b('Aplikasi dibuka ulang.') + ' Donatur menutup paksa halaman yang terasa macet. Saat dibuka lagi, tombolnya kembali hidup.',
          b('Dua layar, satu akun.') + ' Halaman donasi terbuka di ponsel dan di laptop. Masing-masing punya kunci sendiri dan tidak saling tahu.',
          b('Pengulangan otomatis.') + ' Pustaka jaringan, perantara, atau antrean tugas bisa mengirim kembali permintaan yang dianggap belum sampai.',
          b('Dua sentuhan sebelum kunci terpasang.') + ' Kalau penguncian menunggu gambar ulang layar, dua ketukan yang sangat rapat bisa lolos bersamaan.') +
        iceberg('Pandangan dari layar donasi', 'Kunci tombol hanya menjaga bagian yang berada di atas air.', 'Tombol Donasi yang terkunci',
          'Halaman yang dimuat ulang', 'Perangkat kedua', 'Kiriman ulang otomatis', 'Ketukan yang sangat rapat') +
        p('Jalan keempat bisa dipersempit dengan memeriksa sebuah penanda di awal fungsi, sebelum permintaan dikirim. Tiga jalan lainnya tidak bisa ditutup dari layar, serapi apa pun kodenya.') },
      { id: 'biaya', title: 'Apa ongkosnya kalau dipercaya', body:
        p('Ongkos pertama adalah data. Donatur terpotong dua kali, lalu lembaga harus mengembalikan uang yang mungkin sudah disalurkan. Rasa percaya yang hilang lebih sulit dikembalikan daripada uangnya.',
          'Ongkos kedua lebih halus. Karena semua orang yakin hal itu mustahil, laporan berikutnya tidak akan dipercaya. “Coba cek lagi, sistem kami sudah mencegahnya” adalah kalimat yang menyakitkan bagi orang yang saldonya baru berkurang dua kali.',
          'Ada pula ongkos bagi donatur ketika kuncinya sendiri yang bermasalah. Permintaan gagal, tetapi tombolnya tetap mati selamanya. Orang yang berniat baik akhirnya pergi karena tidak ada lagi yang bisa ditekan.') },
      { id: 'ganti', title: 'Bagi tugasnya dengan jelas', body:
        p('Keyakinan pengganti yang lebih tepat: ' + b('kunci tombol melayani kenyamanan orang, sedangkan keunikan data dijaga di server.') + ' Keduanya perlu, dan yang satu tidak bisa menggantikan yang lain.') +
        dots('Seberapa kuat tiap penjagaan', 'Titik ini untuk membandingkan, tanpa pengukuran.',
          ['Tulisan “tekan sekali saja”', 1, 'Bergantung pada orang yang membacanya.'],
          ['Kunci tombol', 2, 'Menahan ketukan pada satu layar.'],
          ['Pemeriksaan di kode server', 3, 'Bisa kecolongan oleh dua permintaan bersamaan.'],
          ['Nomor unik yang dijaga basis data', 5, 'Berlaku untuk semua jalan masuk.']) +
        p('Baris ketiga sering mengejutkan. Kode yang mencari dulu, lalu menyimpan kalau belum ada, tampak aman saat dibaca. Dua permintaan yang tiba bersamaan bisa sama-sama mencari, sama-sama tidak menemukan, lalu sama-sama menyimpan. Aturan unik di basis data menutup celah itu, karena salah satu penyimpanan pasti ditolak.') },
      { id: 'benar', title: 'Kapan mitos ini cukup benar', body:
        p('Ada situasi ketika kunci tombol memang memadai. Kalau pengulangannya tidak mengubah apa pun, misalnya menyimpan pengaturan bahasa, kunci itu sudah menjadi bonus. Kalau akibatnya ringan dan mudah dihapus, seperti catatan pribadi yang kembar, biaya penjagaan server mungkin tidak sepadan.',
          'Prototipe yang hanya dipakai timmu juga boleh berhenti di sana. Tulis saja batasnya dengan terang, supaya tidak ada yang membawanya ke pengguna sungguhan sambil mengira pekerjaan itu sudah selesai.') +
        quote('Cara cepat mengujinya: bayangkan tombolnya tidak pernah ada, lalu dua permintaan yang sama tiba di server. Siapa yang menahannya?') +
        p('Kalau jawabannya “tidak ada”, kamu tahu pekerjaan berikutnya. Kalau jawabannya sebuah aturan yang bisa kamu tunjuk di basis data, silakan kunci tombolnya dan tidurlah dengan tenang.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w02-29-tiga-lapis-untuk-isi-saldo',
    title: 'Tiga Lapis Penjagaan, Dikerjakan pada Tombol Isi Saldo',
    excerpt: 'Panduan bertahap dari layar, server, sampai kalimat saat jawaban tidak datang. Lengkap dengan contoh kode, urutan kerja, dan daftar periksa rilis.',
    tags: ['Idempotensi', 'Panduan'],
    lead: 'Satu tombol, tiga penjaga. Kita kerjakan semuanya pada kartu makan karyawan, dari sentuhan pertama sampai kalimat yang muncul ketika sinyal hilang.',
    sections: [
      { id: 'gambaran', title: 'Yang akan kita bangun', body:
        p('Sebuah kantin karyawan memakai saldo digital. Karyawan memilih jumlah, menekan Isi Saldo, lalu saldonya bertambah dan gajinya dipotong di akhir bulan. Kalau tercatat dua kali, potongannya juga dua kali.') +
        stack('Tiga lapis, dibaca dari yang paling terlihat', 'Kalau waktumu hanya cukup untuk satu lapis pada urusan uang, dahulukan yang paling bawah.',
          { name: 'Pesan', does: 'Mengarahkan orang memeriksa sebelum mengulang.', without: 'orang menebak dan mulai dari awal.' },
          { name: 'Layar', does: 'Mengunci tombol dan memberi kabar.', without: 'ketukan beruntun dan rasa cemas.' },
          { name: 'Server', does: 'Mengenali permintaan yang sama lewat nomor unik.', without: 'saldo bertambah setiap kali permintaan tiba.' }) },
      { id: 'layar', title: 'Lapis layar: kunci, kabar, dan nomor', body:
        p('Buat nomornya saat halaman konfirmasi dibuka, lalu simpan bersama jumlahnya. Tempat penyimpanannya harus bertahan ketika aplikasi ditutup. Kemudian tulis fungsi pengirimnya:') +
        pre('async function isiSaldo(niat) {\n  if (sedangKirim) return;\n  sedangKirim = true;\n  tampilkan("Mengisi saldo...");\n  try {\n    const r = await fetch("/isi-saldo", {\n      method: "POST",\n      headers: {\n        "Content-Type": "application/json",\n        "Idempotency-Key": niat.nomor,\n      },\n      body: JSON.stringify({ jumlah: niat.jumlah }),\n      signal: AbortSignal.timeout(15000),\n    });\n    await tampilkanHasil(r, niat);\n  } catch {\n    tampilkanBelumPasti(niat);\n  } finally {\n    sedangKirim = false;\n  }\n}') +
        p('Penanda ' + c('sedangKirim') + ' diperiksa di baris pertama, sebelum layar sempat digambar ulang. Bagian ' + c('finally') + ' memastikan tombol tidak terkunci selamanya. Angka 15 detik hanya contoh. Sesuaikan dengan lama proses yang wajar di sistemmu.',
          'Nomornya jangan dibuat di dalam fungsi ini. Kalau dibuat di sana, setiap percobaan akan membawa nomor baru dan lapis server kehilangan pegangan.') },
      { id: 'server', title: 'Lapis server: kenali, kerjakan, ingat', body:
        p('Semua langkah berikut berada dalam satu transaksi basis data:') +
        ol('Coba simpan nomor bersama ID karyawan. Kolom keduanya dijaga aturan unik.',
          'Kalau berhasil, tambahkan catatan isi saldo, perbarui saldonya, simpan jawabannya, lalu selesaikan transaksi.',
          'Kalau ditolak karena nomornya sudah ada, ambil catatan lama dan bandingkan jumlahnya.',
          'Jumlah sama: kirim ulang jawaban yang tersimpan.',
          'Jumlah berbeda: tolak dengan pesan yang jelas untuk pengembang.') +
        p('Bagaimana dengan dua permintaan yang tiba bersamaan? Pada basis data relasional yang umum, penyimpanan kedua akan menunggu transaksi pertama selesai, lalu ditolak oleh aturan unik. Perilaku rincinya bergantung pada basis data dan pengaturannya, jadi buktikan dengan pengujian.',
          'Tentukan juga umur nomornya. Pilih waktu yang lebih panjang daripada kemungkinan orang mengulang, misalnya beberapa hari untuk kartu kantin.') },
      { id: 'pesan', title: 'Lapis pesan: jujur saat tidak tahu', body:
        p('Fungsi ' + c('tampilkanBelumPasti') + ' berjalan ketika jawaban tidak datang. Saat itu aplikasi tidak tahu apakah saldo sudah bertambah. Biarkan kalimatnya mengatakan demikian.') +
        screens('Tiga akhir yang berbeda', 'Hanya layar ketiga yang boleh berkata gagal, karena server sudah menyatakannya.',
          { name: 'Berhasil', state: 'ok', text: 'Saldo bertambah Rp50.000', button: 'Lihat riwayat' },
          { name: 'Belum pasti', state: 'loading', text: 'Belum ada kepastian. Periksa dulu.', button: 'Periksa status' },
          { name: 'Ditolak', state: 'error', text: 'Batas isi bulan ini tercapai.', button: 'Ubah jumlah' }) +
        p('Tombol Periksa Status mengirim ulang permintaan dengan nomor yang sama, atau membaca riwayat terbaru dari server. Keduanya aman berkat lapis server.') },
      { id: 'rilis', title: 'Urutan kerja dan daftar periksa', body:
        p('Rilis lapis server lebih dulu, dengan nomor yang masih bersifat pilihan. Aplikasi versi lama tetap jalan. Setelah itu rilis aplikasi yang mengirim nomor. Kalau urutannya dibalik, tidak ada yang rusak, tetapi nomornya akan diabaikan.') +
        checks('Sebelum menyatakan selesai',
          'Lima ketukan cepat menghasilkan satu catatan.',
          'Tutup paksa lalu ulangi niat yang sama: tetap satu catatan.',
          'Dua permintaan bersamaan dengan nomor sama: tetap satu catatan.',
          'Nomor lama dengan jumlah berbeda ditolak.',
          'Dua niat berbeda dengan jumlah sama menghasilkan dua catatan.',
          'Tombol hidup lagi setelah gagal.') +
        p('Periksa butir kelima dengan sungguh-sungguh. Penjagaan yang terlalu galak akan menolak orang yang memang ingin mengisi dua kali, dan itu sama menyebalkannya dengan saldo ganda.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w02-30-di-lapis-mana-kamu-berhenti',
    title: 'Satu Jam atau Empat Hari: Di Lapis Mana Kamu Berhenti?',
    excerpt: 'Perbaikan cepat dan perbaikan akar sama-sama punya tempat. Lima pertanyaan untuk memeriksa kenapa kamu berhenti, dan apakah alasannya masih berlaku.',
    tags: ['Refleksi', 'Pengambilan keputusan'],
    lead: 'Berhenti di perbaikan satu jam bisa menjadi keputusan yang matang. Bisa juga sekadar kelelahan yang menyamar. Dari luar, keduanya tampak sama.',
    sections: [
      { id: 'ambil', title: 'Ambil satu perbaikan terakhirmu', body:
        p('Pilih satu perbaikan yang kamu kerjakan belakangan ini dan yang masih menyisakan rasa “sebetulnya belum tuntas”. Bisa berupa tombol yang dikunci, data yang dibetulkan manual, atau pemeriksaan tambahan di satu halaman.',
          'Tuliskan dua hal: berapa lama kamu mengerjakannya, dan berapa lama kira-kira kalau dikerjakan sampai akarnya. Contohnya satu jam dan empat hari. Selisih itu bukan ukuran kesalahanmu. Ia hanya menunjukkan besarnya keputusan yang pernah kamu ambil, mungkin tanpa menyadarinya.') },
      { id: 'alasan', title: 'Kenapa kamu berhenti di situ?', body:
        p('Lengkapi kalimat “aku berhenti karena...” dengan jujur. Tidak ada yang akan membacanya selain kamu.') +
        table(['Jawabanmu', 'Yang terungkap'],
          ['“Akibatnya ringan dan mudah dibatalkan”', 'Keputusan sehat, selama anggapannya pernah diperiksa'],
          ['“Harus segera menahan kerusakan”', 'Tepat untuk hari itu. Tanyakan apakah lanjutannya terjadwal'],
          ['“Lapis berikutnya bukan bagianku”', 'Pekerjaannya berhenti di batas tim. Mungkin tidak ada yang tahu'],
          ['“Aku tidak tahu caranya”', 'Kamu butuh teman bicara, bukan tambahan waktu'],
          ['“Sudah, pokoknya jalan”', 'Belum ada keputusan. Kamu hanya berhenti']) +
        p('Jawaban ketiga layak dicermati. Penjagaan data sering jatuh tepat di antara dua orang. Pembuat layar mengira server sudah menanganinya, pembuat server mengira layarnya sudah dikunci. Keduanya benar tentang bagiannya sendiri, dan tidak ada yang memegang keseluruhannya.') },
      { id: 'taruhan', title: 'Siapa yang membayar kalau tebakanmu keliru?', body:
        p('Kecepatan dan ketuntasan mudah diperdebatkan kalau dibahas sebagai prinsip. Pembahasannya menjadi lebih terang ketika kamu menyebut korbannya.',
          'Pada aplikasi catatan belanja, daftar yang kembar membuat orang menghapus satu baris. Pada pendaftaran sekolah, dua pengajuan bisa membuat seorang anak ditolak karena dianggap curang. Pada layanan gadai, pembayaran ganda memotong uang orang yang sedang kesulitan.') +
        dots('Seberapa kuat alasan untuk turun ke akarnya', 'Contoh penilaian. Ganti barisnya dengan keadaanmu.',
          ['Uang orang ikut bergerak', 5, 'Jangan berhenti di layar.'],
          ['Jatah terbatas terpakai', 4, 'Orang lain yang kehilangan.'],
          ['Pengajuan resmi', 4, 'Sulit dijelaskan setelah terjadi.'],
          ['Pemberitahuan terkirim dua kali', 2, 'Mengganggu, bisa dijadwalkan.'],
          ['Catatan pribadi kembar', 1, 'Perbaikan cepat memadai.']) +
        p('Kalau pembayarnya orang yang tidak ikut memutuskan, beri bobot lebih pada akarnya. Mereka tidak pernah menyetujui risiko yang kamu ambil.') },
      { id: 'tahu', title: 'Kalau terjadi lagi, dari mana kamu tahu?', body:
        p('Perbaikan cepat yang punya alarm jauh lebih aman daripada yang dibiarkan sendirian. Bayangkan kerusakan itu terulang malam nanti. Siapa yang pertama kali mengetahuinya?') +
        ul(b('“Aku, dari pemeriksaan harian.”') + ' Kamu boleh menunda akarnya dengan tenang, sebab ada yang memberi tahu ketika keadaannya memburuk.',
          b('“Pengguna, lewat keluhan.”') + ' Kamu meminjam ketelitian orang lain. Pasang penghitung sederhana untuk catatan kembar.',
          b('“Mungkin tidak ada.”') + ' Ini jawaban yang paling mendesak. Buat dulu cara mengetahuinya, bahkan sebelum menambah penjagaan.') },
      { id: 'tulis', title: 'Apakah keputusannya tertulis?', body:
        p('Setengah tahun lagi, seseorang akan membuka kode itu dan bertanya kenapa hanya layarnya yang dijaga. Orang itu bisa saja kamu. Tanpa catatan, ia akan menyimpulkan pembuatnya ceroboh, atau lebih buruk, mengira semuanya memang sudah aman.') +
        anatomy('Catatan keputusan dalam tiga potong', 'Cukup ditulis di tiket. Yang penting ada pemicu untuk meninjaunya kembali.',
          ['Baru tombolnya yang dikunci.', 'Keadaan sekarang, tanpa dilebihkan.'],
          ['Pesanan ganda masih mungkin saat aplikasi dibuka ulang.', 'Risiko yang diterima dengan sadar.'],
          ['Tinjau lagi kalau ada lebih dari tiga kejadian sebulan.', 'Pemicu yang bisa dihitung. Angkanya contoh.']) },
      { id: 'langkah', title: 'Langkah berikutnya, cukup satu', body:
        p('Kalau perbaikan yang kamu pilih tadi menyangkut uang dan baru dijaga di layar, langkahmu jelas: buka percakapan dengan orang yang memegang server, hari ini. Bawa contoh kejadian, jangan bawa tuduhan.',
          'Kalau taruhannya kecil, tulis catatan tiga potong itu dan lanjutkan hidup. Kamu tidak berutang kesempurnaan pada setiap tombol.',
          'Dan kalau kamu menyadari tidak pernah benar-benar memutuskan, tidak perlu menyesalinya terlalu lama. Mulai sekarang, setiap kali berhenti, tambahkan satu kata: “karena”. Kata itu yang mengubah berhenti menjadi pilihan.') },
    ],
  },
];
