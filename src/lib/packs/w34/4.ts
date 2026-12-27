import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, fig, node, arr, row, stack, iceberg } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w34-19-merapikan-sambil-lewat',
    title: 'Merapikan Sambil Lewat, Tanpa Menghentikan Siapa Pun',
    excerpt: 'Sebuah tiket biasa bisa membawa satu perapian kecil di depannya. Lihat bagaimana huruf misterius berubah menjadi nama tanpa menunda fiturnya.',
    tags: ['Refactoring', 'Kebiasaan kerja'],
    lead: 'Orang yang menyapu halaman sambil berjalan ke pagar tidak pernah menjadwalkan hari menyapu. Halamannya memang tidak pernah bersih sempurna, tetapi jalan ke pagarnya selalu bisa dilewati.',
    sections: [
      { id: 'tiket', title: 'Tiket kecil di tempat yang kusut', body:
        p('Sebuah laboratorium klinik meminta satu status baru di aplikasinya: “perlu diulang”, untuk sampel darah yang tidak bisa dibaca mesin. Terdengar seperti pekerjaan setengah hari.',
          'Kamu membuka kodenya. Status sampel disimpan sebagai huruf: T, P, S, B. Huruf itu ditulis langsung di lebih dari dua puluh tempat. T mungkin berarti “terima”, atau “tunda”. B pada satu layar tampaknya “batal”, dan pada layar lain diperlakukan seperti “baru”.',
          'Jalan tercepat sudah jelas: tambahkan huruf U di tempat yang perlu, lalu kirim. Fiturnya akan berjalan. Orang berikutnya akan menebak lima huruf, bukan empat.') },
      { id: 'urutan', title: 'Balik urutannya', body:
        p('Ada jalan lain yang sedikit lebih panjang di awal. Sebelum menyentuh fitur, siapkan dulu tempatnya. Buat satu daftar status dengan nama yang bisa dibaca, lalu pakai di layar yang memang akan kamu ubah.') +
        pre(`// status-sampel.ts: satu-satunya tempat huruf ini dijelaskan
export const StatusSampel = {
  DITERIMA: 'T',
  DIPROSES: 'P',
  SELESAI: 'S',
  DIBATALKAN: 'B',
} as const;`) +
        p('Nilai yang tersimpan di basis data tetap huruf yang sama. Tidak ada data yang dipindahkan, tidak ada laporan yang berubah, dan aplikasi lain yang membaca tabel itu tidak merasakan apa-apa. Yang berubah hanya cara kode menyebutnya.',
          'Setelah perubahan itu dikirim dan diperiksa, barulah fiturnya dikerjakan. Menambah ' + c("PERLU_DIULANG: 'U'") + ' sekarang hanya satu baris di satu tempat, ditambah tampilannya di layar petugas.') },
      { id: 'batas', title: 'Hanya layar yang dilewati', body:
        p('Dua puluh tempat itu menggoda untuk dibereskan sekaligus. Tahan. Tiketmu melewati layar petugas dan layar dokter, jadi dua layar itulah yang dirapikan. Laporan bulanan, cetak label, dan layar kasir dibiarkan memakai huruf untuk sementara.') +
        fig('Satu tiket, dua kiriman', 'Perapian berjalan di depan, fitur menyusul di tempat yang sudah siap.',
          row(node('Tiket', 'Status perlu diulang'), arr(), node('Kiriman 1', 'Beri nama di dua layar', true), arr(), node('Kiriman 2', 'Tambah status baru'))) +
        p('Batas itu punya dua alasan. Pertama, kamu akan menguji dua layar tersebut karena fiturnya, sehingga perapiannya ikut terperiksa. Layar kasir tidak akan kamu buka hari ini, dan kesalahan di sana baru ketahuan oleh orang lain. Kedua, batas membuat waktunya bisa ditebak. Dua layar selesai dalam satu jam. Dua puluh tempat bisa memakan dua hari.') },
      { id: 'menular', title: 'Bagaimana kerapian itu menyebar', body:
        p('Beberapa hari kemudian rekanmu mengerjakan tiket cetak label. Ia mencari cara memeriksa status, menemukan daftar bernama itu, dan memakainya. Sekalian ia mengganti huruf di berkas label. Tidak ada rapat, tidak ada pengumuman.',
          'Itulah keuntungan terbesar dari potongan kecil yang utuh. Ia menjadi contoh. Orang cenderung meniru pola yang paling dekat dan paling mudah, dan sekarang pola yang baik ada di dalam jangkauan. Tanpa daftar itu, yang ditiru adalah huruf.',
          'Supaya mudah ditemukan, tempatkan daftarnya di lokasi yang wajar dan sebutkan sekali di pesan perubahanmu. Satu kalimat cukup: “Status sampel sekarang punya nama di ' + c('status-sampel.ts') + ', silakan pakai kalau lewat.”') },
      { id: 'harga', title: 'Harga dan risikonya', body:
        p('Selama beberapa waktu akan ada layar yang memakai nama dan layar yang memakai huruf. Pembaca baru harus tahu keduanya. Ini harga yang wajar selama arahnya satu dan jelas.',
          'Risiko lainnya adalah salah mengartikan huruf. Pada contoh ini, B punya dua tafsir. Jangan memutuskan dari ingatan. Cari data yang benar-benar berstatus B, lihat di layar apa ia muncul, lalu tanyakan kepada petugas laboratorium. Memberi nama yang salah lebih berbahaya daripada membiarkan huruf, sebab nama akan dipercaya orang.',
          'Kalau setelah ditelusuri ternyata B memang dipakai untuk dua arti, kamu telah menemukan masalah yang lebih besar daripada penamaan. Hentikan perapian, tulis temuannya, dan jadikan tiket tersendiri.') },
      { id: 'mulai', title: 'Coba pada tiket yang sudah ada', body:
        p('Buka tiket yang akan kamu ambil berikutnya. Sebelum menulis fiturnya, tanyakan: ' + b('apa satu hal di jalur ini yang membuat fitur tersebut lebih sulit ditulis?') + ' Mungkin nama, mungkin fungsi yang terlalu panjang, mungkin salinan.',
          'Perbaiki yang satu itu, kirim terpisah, lalu lanjutkan. Kalau kamu tidak menemukan apa pun, kerjakan fiturnya langsung. Merapikan sambil lewat bekerja karena ia ringan. Begitu dijadikan kewajiban untuk setiap tiket tanpa melihat keadaan, ia akan terasa seperti sprint bersih-bersih dalam ukuran mini.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w34-20-huruf-terakhir-sebelum-makan-siang',
    title: 'Tinggal Menambah Satu Huruf Sebelum Makan Siang',
    excerpt: 'Jalan cepatnya sudah terketik di layar dan perutmu lapar. Kenali momen ini, lalu pakai sepuluh menit untuk memutuskan dengan mata terbuka.',
    tags: ['Refactoring', 'Kebiasaan kerja'],
    lead: 'Satu huruf, dua tanda kutip, simpan. Kamu bahkan sudah mengetiknya. Lalu matamu naik sedikit dan melihat huruf-huruf lain yang ditulis orang sebelum kamu dengan alasan yang persis sama.',
    sections: [
      { id: 'layar', title: 'Yang terbuka di layar', body:
        p('Tiketnya dari pengelola rumah kos: kamar yang sudah dibayar uang mukanya harus tampil sebagai “dipesan”. Di kode, status kamar ditulis sebagai huruf.') +
        pre(`if (kamar.status == "K" || kamar.status == "R") {
  tampilkan(kamar);
}
if (kamar.status == "I") sembunyikan(kamar);`) +
        p('K kosong, I isi. R mungkin renovasi, walaupun aneh sekali kamar yang direnovasi ikut ditampilkan. Kamu tinggal menambahkan D. Jam menunjukkan 11.40.') },
      { id: 'tarik', title: 'Dua tarikan yang sama-sama wajar', body:
        p('Tarikan pertama ingin selesai. Fiturnya kecil, pengelola kos menunggu, dan satu huruf lagi tidak akan membuat perbedaan besar. Setiap orang sebelum kamu mungkin berpikir begitu, dan masing-masing benar untuk hurufnya sendiri. Kekusutan di layar adalah jumlah dari banyak keputusan kecil yang wajar.',
          'Tarikan kedua ingin membereskan semuanya. Kamu mencari huruf-huruf itu di seluruh proyek, melihat puluhan hasil, dan membayangkan sore yang panjang. Tarikan ini juga berbahaya, sebab ia membuat pilihan pertama terlihat lebih masuk akal.',
          'Yang jarang terpikir adalah pilihan di tengah: rapikan berkas yang sedang terbuka, tinggalkan sisanya.') },
      { id: 'tanda', title: 'Tanda bahwa kamu perlu berhenti sebentar', body:
        ul('Kamu harus membuka berkas lain untuk mengetahui arti nilai di depanmu.',
          'Kamu sudah menebak artinya, dan tebakanmu punya kata “mungkin”.',
          'Perubahan yang sama akan kamu ketik di lebih dari dua tempat.',
          'Kamu mulai menulis komentar untuk menjelaskan huruf yang baru kamu tambahkan.') +
        p('Tanda keempat paling lucu sekaligus paling jelas. Kalau sebuah huruf butuh penjelasan di sampingnya, penjelasan itulah yang seharusnya menjadi namanya.',
          'Satu tanda saja belum mewajibkan apa pun. Dua tanda atau lebih berarti orang berikutnya hampir pasti akan mengalami kebingungan yang sama, dan orang itu bisa jadi kamu sendiri tiga bulan lagi.') },
      { id: 'sepuluh', title: 'Sepuluh menit sebelum memutuskan', body:
        story('Dari huruf ke keputusan', 'Waktu hanya contoh. Kamu boleh berhenti di langkah mana pun kalau jawabannya sudah jelas.',
          { at: '11.40', title: 'Hapus huruf yang tadi diketik', text: 'Supaya kamu tidak merasa sudah setengah selesai.' },
          { at: '11.42', title: 'Hitung di berkas ini saja', text: 'Ada berapa perbandingan huruf? Contohnya enam.' },
          { at: '11.45', title: 'Cari arti yang diragukan', text: 'Lihat satu kamar berstatus R di data uji, lalu tanya pengelola.', tag: 'ternyata: reservasi lama', mood: 'down' },
          { at: '11.50', title: 'Putuskan', text: 'Satu jam cukup untuk enam tempat? Kerjakan setelah makan.', mood: 'up' }) +
        p('Pada contoh ini, menit kelima menemukan sesuatu yang penting. R ternyata berarti reservasi dari cara lama yang sudah tidak dipakai. Fitur yang diminta sebetulnya sudah pernah ada dengan nama lain. Menambah D begitu saja akan menghasilkan dua status untuk satu keadaan.') },
      { id: 'makan', title: 'Pergilah makan siang', body:
        p('Memutuskan sebelum makan dan mengerjakan sesudahnya adalah urutan yang baik. Keputusan yang diambil dengan perut lapar cenderung memilih yang tercepat. Tinggalkan satu catatan supaya kamu bisa langsung mulai:') +
        quote('“Setelah makan: beri nama status di daftar kamar saja (6 tempat). Nilai di basis data jangan diubah. R = reservasi lama, tanya pengelola apakah masih ada datanya. Baru tambahkan dipesan.”') +
        p('Catatan ini juga berguna kalau siang nanti kamu dipanggil untuk urusan lain. Rekanmu bisa melanjutkannya tanpa mengulang penyelidikan, dan kamu sendiri tidak perlu mengingat apa arti R.') },
      { id: 'kapan', title: 'Saat satu huruf memang cukup', body:
        p('Ada hari ketika menambah D adalah pilihan yang tepat. Calon penyewa sedang berdiri di depan pengelola dan kamar yang sama hampir disewakan dua kali. Tambahkan hurufnya, selamatkan keadaan, lalu tulis tiket kecil untuk kembali besok.',
          'Begitu pula kalau halaman itu akan dihapus dalam hitungan hari dan penggantinya sudah berjalan. Yang membedakan keputusan ini dari kebiasaan adalah alasannya bisa kamu sebutkan. “Sedang darurat” adalah alasan. “Semua orang juga begitu” hanya menjelaskan kenapa hurufnya sudah sebanyak ini.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w34-21-siapkan-tempat-lalu-tambah-fitur',
    title: 'Siapkan Tempatnya Dulu, Baru Tambahkan Fiturnya',
    excerpt: 'Merapikan sebelum menambah membuat fitur lebih mudah ditulis dan diperiksa. Kenali alasan di balik urutan itu serta batas pemakaiannya.',
    tags: ['Refactoring', 'Prinsip kerja'],
    lead: 'Meletakkan panci panas di meja yang penuh piring kotor selalu berakhir dengan satu tangan memegang panci dan tangan lain menggeser piring. Lebih enak kalau mejanya dikosongkan sebelum panci diangkat.',
    sections: [
      { id: 'prinsip', title: 'Dua pekerjaan, dua topi', body:
        p('Mengubah kode punya dua jenis tujuan. Ada perubahan yang membuat aplikasi melakukan sesuatu yang baru. Ada pula perubahan yang membuat kode lebih mudah diubah, sementara perilakunya tetap. Yang kedua inilah yang disebut refactoring.',
          'Prinsipnya: ' + b('kalau fitur sulit ditambahkan, ubah dulu kodenya supaya mudah, baru tambahkan fiturnya.') + ' Kerjakan bergantian, jangan bersamaan. Selama memakai topi pertama kamu menambah perilaku. Selama memakai topi kedua, perilaku tidak boleh bergeser sedikit pun. Istilah yang sering dipakai untuk langkah persiapan ini adalah preparatory refactoring.') },
      { id: 'alasan', title: 'Kenapa urutannya penting', body:
        p('Alasan pertama soal kepala. Saat dua tujuan bercampur, setiap baris yang berubah punya dua kemungkinan maksud. Ketika hasilnya salah, kamu tidak tahu apakah salahnya di perapian atau di fitur.',
          'Alasan kedua soal bukti. Perapian punya ujian yang sangat sederhana: hasil sebelum dan sesudahnya harus sama. Ujian itu hanya berlaku kalau tidak ada fitur baru di dalamnya. Begitu keduanya digabung, perbedaan hasil menjadi wajar, dan kesalahan bisa bersembunyi di balik kewajaran tersebut.',
          'Alasan ketiga soal manfaat. Kalau dirapikan setelah fitur jadi, fiturnya sudah terlanjur ditulis dengan cara yang sulit. Dan setelah fitur jadi, dorongan untuk pindah ke tiket berikutnya sangat besar.') +
        vs('Ongkos kirim gratis untuk pelanggan setia', 'Langsung ditambah', 'Disiapkan dulu',
          ['Syarat baru disisipkan di empat tempat', 'Hitungan ongkir disatukan di satu fungsi'],
          ['Hasil lama dan baru sulit dibandingkan', 'Hasil sebelum dan sesudah harus sama persis'],
          ['Satu tempat terlewat', 'Syarat baru ditulis sekali'],
          ['Tiket berikutnya mengulang kesulitan', 'Tiket berikutnya mulai dari tempat rapi'])) },
      { id: 'kecil', title: 'Persiapan secukupnya', body:
        p('Kata “siapkan” mudah melebar. Batasnya: ubah hanya bagian yang benar-benar akan dilewati fitur ini. Untuk ongkir gratis, yang perlu disatukan adalah hitungan ongkir. Cara menyimpan alamat, nama kolom kurir, dan tata letak halaman pembayaran boleh jelek sampai ada tiket yang melewatinya.',
          'Pertanyaan penguji yang bisa dipakai: apakah fitur ini tetap sulit ditulis kalau perapian itu tidak dilakukan? Kalau jawabannya tidak, berarti perapian tersebut sedang melayani seleramu. Simpan untuk lain waktu.',
          'Persiapan juga sebaiknya tidak menebak masa depan. Menyatukan hitungan ongkir untuk kebutuhan hari ini masuk akal. Membangun mesin aturan promo yang bisa menampung segala kemungkinan adalah fitur baru yang tidak diminta siapa pun.') },
      { id: 'lain', title: 'Contoh di dapur dan bengkel', body:
        p('Juru masak menyiapkan semua bahan sebelum menyalakan api: bawang sudah diiris, bumbu sudah ditakar, wajan sudah kosong. Persiapan itu tidak menghasilkan makanan apa pun. Namun ketika api menyala, setiap gerakan menjadi pendek dan jarang ada yang gosong.',
          'Tukang cat bekerja dengan pola serupa. Dinding diamplas dan ditambal dahulu, kemudian dicat. Mengecat sambil menambal menghasilkan debu di cat yang masih basah, dan keduanya harus diulang. Perhatikan juga bahwa mereka hanya mengamplas dinding yang akan dicat hari itu, tidak seluruh rumah.') },
      { id: 'patah', title: 'Di mana prinsip ini tidak berlaku', body:
        ul(b('Kamu belum paham fiturnya.') + ' Persiapan akan mengarah ke bentuk yang salah. Buat dulu versi kasar untuk belajar, buang, lalu siapkan tempat yang sesuai.',
          b('Tidak ada cara memeriksa hasil lama.') + ' Tanpa tes atau contoh keluaran yang bisa dibandingkan, kata “perilakunya tetap” hanya harapan. Buat pembandingnya terlebih dahulu.',
          b('Sedang ada gangguan.') + ' Pulihkan layanan. Topi kedua dipakai setelah keadaan tenang.',
          b('Fiturnya memang mudah ditambahkan.') + ' Tidak perlu mencari-cari yang dirapikan.') +
        p('Butir pertama sering dilupakan oleh orang yang baru menyukai prinsip ini. Kode yang disiapkan untuk fitur yang salah dipahami tetap harus dibongkar, dan kali ini dengan rasa sayang karena sudah susah payah dibuat rapi.') },
      { id: 'ingat', title: 'Cara mengingatnya saat bekerja', body:
        p('Sebelum mengetik, sebutkan topi mana yang sedang dipakai. Boleh dalam hati, boleh ditulis di judul perubahan: “siapkan: satukan hitungan ongkir” lalu “fitur: ongkir gratis pelanggan setia”.',
          'Kalau di tengah persiapan kamu tergoda menambahkan syarat baru, tulis di kertas dan lanjutkan. Kalau di tengah fitur kamu menemukan nama yang buruk, tulis juga. Pergantian topi boleh sering, asalkan setiap kali berganti, pekerjaan sebelumnya sudah tersimpan dan aplikasinya masih berjalan.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w34-22-mitos-harus-seragam-sekaligus',
    title: 'Mitos: Kalau Belum Seragam, Berarti Berantakan',
    excerpt: 'Dua gaya kode yang hidup berdampingan memang kurang nyaman. Pelajari kapan keadaan campuran itu aman dan kapan ia sungguh berbahaya.',
    tags: ['Refactoring', 'Tim'],
    lead: 'Satu layar sudah memakai cara baru, sembilan belas masih memakai cara lama. Seseorang di tim menghela napas: “Mending seragam jelek daripada setengah-setengah.” Ada benarnya, dan ada yang terlewat.',
    sections: [
      { id: 'benar-sebagian', title: 'Kekhawatiran di balik kalimat itu', body:
        p('Keseragaman memang membantu. Kalau semua layar menulis tanggal dengan cara sama, kamu cukup belajar sekali. Orang baru bisa menebak isi berkas yang belum pernah ia buka. Jadi ketika satu layar tampil berbeda, wajar kalau ada yang merasa keadaan memburuk.',
          'Ada juga trauma yang sah. Banyak tim pernah memulai cara baru dengan semangat, lalu berhenti di tengah. Beberapa tahun kemudian proyeknya memuat sisa dari beberapa semangat yang berbeda, dan tidak ada yang tahu mana yang terbaru.') },
      { id: 'pilihan', title: 'Pilihan sebenarnya hanya tiga', body:
        p('Ambil aplikasi bank sampah. Tanggal setoran ditulis sebagai teks biasa di dua puluh layar, kadang hari dahulu, kadang bulan dahulu. Kalau keadaan campuran ditolak, yang tersisa hanya mengganti semuanya sekaligus atau membiarkannya.') +
        table(['Pilihan', 'Yang didapat', 'Yang dibayar'],
          ['Biarkan semuanya', 'Seragam jelek', 'Tanggal tertukar terus terjadi'],
          ['Ganti sekaligus', 'Seragam bagus', 'Perubahan besar, sulit diperiksa'],
          ['Bertahap satu arah', 'Membaik tiap tiket', 'Campuran untuk sementara']) +
        p('Mitos ini menyembunyikan baris ketiga dengan menyebutnya berantakan. Akibatnya, karena baris kedua terlalu menakutkan, orang selalu mendarat di baris pertama. Semangat menjaga keseragaman berakhir dengan menjaga masalahnya. Perhatikan pula bahwa keadaan lama pun sebenarnya tidak seragam. Hari dan bulan sudah tertukar-tukar sejak dulu, hanya saja tidak ada yang pernah menyebutnya campuran.') },
      { id: 'aman', title: 'Campuran yang aman punya arah', body:
        p('Pertanyaan yang membedakan aman dan berbahaya cukup satu: ' + b('kalau orang baru masuk hari ini, apakah ia tahu gaya mana yang harus ditiru?')) +
        fig('Satu arah', 'Setiap layar hanya boleh bergerak ke kanan, dan hanya ketika ada tiket yang lewat.',
          row(node('Cara lama', 'Tidak ditambah lagi'), arr('saat ada tiket'), node('Cara baru', 'Satu contoh yang ditunjuk', true))) +
        p('Supaya arahnya jelas, lakukan tiga hal. Tunjuk satu berkas sebagai contoh. Tulis satu kalimat di panduan proyek: “Tanggal baru memakai ' + c('formatTanggal()') + '. Cara lama tidak ditambah.” Lalu tegakkan saat meninjau kode, dengan ramah dan konsisten. Kalau alat pemeriksamu bisa memberi peringatan otomatis untuk cara lama pada kode baru, lebih baik lagi.') },
      { id: 'bahaya', title: 'Campuran yang berbahaya', body:
        p('Yang patut ditakuti adalah banyak arah sekaligus. Satu orang memakai pustaka tanggal A, yang lain menulis fungsi sendiri, yang ketiga menyimpan angka detik. Masing-masing lebih baik daripada cara lama. Digabungkan, keadaannya lebih buruk.') +
        ul('Ada tiga cara atau lebih untuk hal yang sama.',
          'Dua orang di tim memberi jawaban berbeda soal cara yang dianjurkan.',
          'Cara lama masih ditambah di kode yang ditulis kemarin.',
          'Tidak ada yang tahu berapa layar yang tersisa.') +
        p('Obatnya sederhana untuk diucapkan: selesaikan satu arah sebelum memulai arah lain. Kalau ternyata pilihan pertama salah, putuskan bersama untuk menggantinya dan perlakukan pilihan pertama sebagai cara lama. Yang dihindari adalah pergantian diam-diam.') },
      { id: 'mitos-benar', title: 'Kapan harus serentak', body:
        p('Pada beberapa hal, campuran memang tidak bisa diterima. Contohnya nilai yang disimpan bersama. Kalau satu layar mulai menyimpan berat sampah dalam gram sementara layar lain membacanya sebagai kilogram, kerusakannya terjadi saat itu juga.',
          'Karena itu, bedakan cara kode ditulis dengan arti data yang dibagikan. Gaya penulisan boleh bercampur sementara. Arti data harus sama bagi semua yang membacanya, atau diubah dengan rencana perpindahan yang terbuka.',
          'Hal yang mudah diganti secara otomatis juga lebih baik diselesaikan sekaligus. Kalau alat bisa merapikan spasi dan tanda kutip di seluruh proyek dalam satu perintah tanpa mengubah perilaku, tidak ada gunanya mencicil selama setahun.') },
      { id: 'ganti', title: 'Kalimat yang lebih berguna', body:
        p('Lain kali ada yang berkata “jadi tidak seragam”, setujui dulu, karena memang benar. Lalu tambahkan: “Sementara, dan arahnya ke sini.” Tunjukkan berkas contohnya.',
          'Kalau kamu tidak bisa menunjuk satu berkas contoh, kekhawatiran rekanmu tepat. Buat contohnya dulu, sepakati, baru sebarkan pelan-pelan lewat tiket yang datang.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w34-23-beri-nama-nilai-misterius',
    title: 'Beri Nama pada Nilai Misterius dalam Lima Langkah',
    excerpt: 'Panduan mengganti kode seperti status "A" menjadi nama yang jelas, lengkap dengan contoh aplikasi kurir dan cara membuktikan hasilnya tetap sama.',
    tags: ['Refactoring', 'Clean code'],
    lead: 'Mengganti huruf dengan nama termasuk perapian paling kecil dan paling cepat terasa. Kalau kamu belum pernah mencicil utang teknis, ini tempat latihan yang bagus.',
    sections: [
      { id: 'cari', title: 'Kode sebelum disentuh', body:
        p('Aplikasi kurir paket mendapat tiket: paket yang ditolak penerima harus bisa dijadwalkan ulang. Berkas yang akan diubah berisi ini:') +
        pre(`function bolehKirimUlang(paket) {
  if (paket.status == "A") return true;
  if (paket.status == "G" && paket.coba < 3) return true;
  return false;
}`) +
        p('Ada dua huruf dan satu angka yang artinya harus ditebak. Kumpulkan artinya sebelum mengubah apa pun. Lihat layar yang menampilkannya, cari di dokumen basis data, dan tanyakan pada orang yang paling lama memegang bagian ini. Hasil contoh: A berarti alamat tidak ditemukan, G berarti gagal karena penerima tidak ada, dan 3 adalah batas percobaan antar.') },
      { id: 'nama', title: 'Langkah 1 dan 2: buat nama, pakai di satu berkas', body:
        p('Buat satu tempat untuk nama, lalu ganti pemakaiannya hanya di berkas yang akan kamu ubah untuk tiket ini.') +
        pre(`export const STATUS = {
  ALAMAT_TIDAK_KETEMU: "A",
  PENERIMA_TIDAK_ADA: "G",
} as const;
export const BATAS_PERCOBAAN = 3;

function bolehKirimUlang(paket) {
  if (paket.status == STATUS.ALAMAT_TIDAK_KETEMU) return true;
  return paket.status == STATUS.PENERIMA_TIDAK_ADA
    && paket.coba < BATAS_PERCOBAAN;
}`) +
        p('Pilih nama dari kata yang dipakai kurir sehari-hari. Kalau mereka berkata “penerima kosong”, pertimbangkan nama itu. Hindari nama yang hanya mengulang nilainya, seperti ' + c('STATUS_A') + ', karena pembaca tetap harus bertanya. Hindari pula singkatan baru yang hanya kamu pahami.',
          'Tulis hanya nama untuk nilai yang sudah kamu pastikan. Nilai lain yang belum jelas biarkan di tempatnya.') },
      { id: 'data', title: 'Langkah 3: biarkan data tetap', body:
        p('Nilai di basis data masih A dan G. Menggantinya menjadi kata lengkap memang tampak lebih rapi, tetapi itu pekerjaan yang jauh berbeda. Ribuan baris lama harus diubah, laporan yang membaca tabel yang sama harus ikut berubah, dan versi aplikasi yang belum diperbarui di ponsel kurir masih mengirim huruf.') +
        table(['Bagian', 'Berubah?', 'Alasan'],
          ['Kode di berkas ini', 'Ya', 'Dilewati tiket'],
          ['Kode di berkas lain', 'Belum', 'Menunggu tiketnya'],
          ['Nilai di basis data', 'Tidak', 'Dibaca banyak pihak'],
          ['Tampilan untuk kurir', 'Tidak', 'Perilaku harus sama']) },
      { id: 'uji', title: 'Langkah 4: buktikan hasilnya sama', body:
        p('Tulis keadaan yang mungkin terjadi dan bandingkan hasil sebelum dan sesudah. Untuk fungsi ini, lima keadaan sudah mencakup semua cabangnya, termasuk tepat di batas.') +
        pre(`A, coba 0  -> true
G, coba 2  -> true
G, coba 3  -> false
S, coba 0  -> false
kosong     -> false`) +
        p('Kalau proyekmu punya tes, tulis kelimanya sebagai tes sebelum mengubah kode, jalankan, ubah, lalu jalankan lagi. Kalau belum punya, siapkan lima paket di data uji dan buka layarnya dua kali. Catat hasilnya dengan tangan. Cara manual ini lambat tetapi jauh lebih baik daripada perasaan “kayaknya sama”.') },
      { id: 'kirim', title: 'Langkah 5: kirim sendiri, lalu fiturnya', body:
        p('Kirim sebagai perubahan terpisah dengan judul yang menyebut maksudnya. Peninjau akan tahu apa yang harus diperiksa.') +
        quote('Judul: “Beri nama status paket di kirim ulang, tanpa ubah perilaku.”',
          'Isi: “Nilai di basis data tetap. Lima keadaan sudah dibandingkan sebelum dan sesudah. Setelah ini, status ditolak penerima ditambahkan di kiriman berikutnya.”') +
        p('Sekarang tiketnya. Tambahkan ' + c('DITOLAK_PENERIMA') + ' ke daftar, tambahkan aturannya, tulis tes baru. Perubahannya pendek dan bisa dibaca seperti kalimat. Bandingkan dengan menyisipkan ' + c('"X"') + ' di antara dua huruf yang belum jelas artinya.') +
        checks('Sebelum menekan tombol kirim',
          'Arti setiap nilai sudah dipastikan dari data atau orang, tidak ditebak.',
          'Hanya berkas yang dilewati tiket yang berubah.',
          'Nilai tersimpan tidak berubah.',
          'Hasil sebelum dan sesudah sudah dibandingkan, termasuk di batasnya.',
          'Fitur baru belum ikut di dalam kiriman ini.') },
      { id: 'batas', title: 'Tidak semua angka butuh nama', body:
        p('Angka 0 untuk memulai hitungan, 1 untuk menambah satu, dan 100 pada perhitungan persen biasanya sudah jelas dari konteksnya. Memberi nama seperti ' + c('SERATUS') + ' hanya menambah yang harus dibaca.',
          'Ukurannya: kalau nilai itu bisa berubah karena keputusan orang, beri nama. Batas tiga percobaan ditentukan perusahaan dan bisa menjadi empat. Jumlah menit dalam satu jam tidak akan berubah. Nilai yang sama tetapi artinya berbeda juga perlu nama masing-masing. Tiga percobaan antar dan tiga hari penyimpanan kebetulan sama angkanya hari ini, dan belum tentu sama tahun depan.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w34-24-angka-yang-hanya-satu-orang-tahu',
    title: 'Angka 99 yang Artinya Hanya Diketahui Satu Orang',
    excerpt: 'Status 7, tipe X, angka 99. Telusuri nilai paling misterius di proyekmu dan lihat apa yang diceritakannya tentang cara tim menyimpan pengetahuan.',
    tags: ['Refleksi', 'Pengetahuan tim'],
    lead: 'Hampir setiap proyek punya satu nilai yang membuat semua orang menoleh ke meja yang sama. “Tanya dia saja,” kata mereka. Nilai apa yang begitu di tempatmu?',
    sections: [
      { id: 'temukan', title: 'Nilai apa yang pertama muncul di kepala?', body:
        p('Tulis nilainya, lalu tempat kamu menemukannya. Kalau tidak ada yang langsung terlintas, buka berkas yang paling sering kamu ubah dan cari perbandingan dengan angka atau huruf tunggal. Satu atau dua menit biasanya cukup.',
          'Sebagai gambaran, bayangkan sistem pendaftaran kursus yang memuat ' + c('jumlahPeserta = 99') + ' pada beberapa kelas. Ruangannya hanya memuat dua puluh orang. Tidak ada komentar. Apakah itu salah ketik, kelas daring, atau tanda bahwa pendaftarannya ditutup?') },
      { id: 'cara-tahu', title: 'Bagaimana kamu akhirnya tahu artinya?', body:
        p('Jalan yang kamu tempuh untuk menemukan jawabannya memberi tahu di mana timmu menyimpan pengetahuan.') +
        table(['Kamu tahu dari...', 'Artinya bagi tim'],
          ['Bertanya kepada satu orang', 'Pengetahuannya ikut cuti bersama orang itu'],
          ['Riwayat perubahan kode', 'Ada jejak, asal pesannya ditulis baik'],
          ['Dokumen', 'Bagus, periksa apakah masih benar'],
          ['Menebak lalu mencoba', 'Kamu punya dugaan, belum punya jawaban'],
          ['Kejadian yang merugikan', 'Pelajarannya mahal, sayang kalau tidak ditulis'],
          ['Belum tahu sampai sekarang', 'Kode berjalan di atas sesuatu yang gelap']) +
        p('Jawaban “menebak lalu mencoba” perlu diwaspadai. Kode berjalan setelah kamu ubah, sehingga tebakanmu terasa benar. Bisa jadi keadaan yang membuktikannya salah belum pernah muncul.') },
      { id: 'dampak', title: 'Apa yang terjadi kalau orang salah menebak?', body:
        iceberg('Satu angka 99', 'Contoh dari sistem kursus. Bagian bawah hanya diketahui orang yang pernah mengalaminya.', 'jumlahPeserta = 99',
          'Berarti kelas daring tanpa batas kursi', 'Laporan ruangan harus melewatkannya', 'Rata-rata peserta tidak boleh menghitungnya', 'Kelas dengan 99 orang sungguhan akan salah dibaca') +
        p('Sekarang isi versi milikmu. Siapa yang akan pertama kali merasakan akibatnya: pengguna, bagian keuangan, atau rekan yang baru masuk? Kalau akibat terburuknya hanya kebingungan lima menit, nilai itu boleh menunggu. Kalau bisa membuat tagihan salah, ia pantas mendapat giliran lebih cepat.') },
      { id: 'nama', title: 'Apakah sekarang ia sudah punya nama?', body:
        p('Banyak orang berhenti setelah tahu artinya. Rasa penasaran sudah terjawab, tiket sudah selesai, dan pengetahuan itu menetap di kepala satu orang lagi. Sekarang ada dua orang yang bisa ditanya. Itu kemajuan kecil, dan orang ketiga tetap harus bertanya.',
          'Kalau jawabanmu “belum”, tanyakan apa yang menahanmu waktu itu. Tidak sempat? Takut merusak? Merasa bukan bagianmu? Alasan pertama selesai dengan memberi nama di berkas yang sedang terbuka. Alasan kedua selesai dengan membandingkan hasil sebelum dan sesudah. Alasan ketiga patut dibicarakan, karena kode bersama yang tidak dirasa milik siapa pun cenderung mengumpulkan angka semacam ini.') },
      { id: 'sendiri', title: 'Nilai misterius buatanmu sendiri', body:
        p('Pertanyaan yang agak tidak nyaman: adakah yang kamu tulis sendiri? Mungkin angka batas yang kamu pilih karena “sepertinya cukup”, atau status sementara yang ternyata masih hidup.',
          'Tidak ada yang perlu disesali. Saat menulisnya, artinya terang benderang bagimu, dan justru di situlah jebakannya. Nilai menjadi misterius bukan pada hari ia ditulis. Ia berubah pelan-pelan, seiring orang yang ingat berkurang satu demi satu.') +
        p(b('Kabar baiknya:') + ' kamu adalah orang yang paling murah untuk memperbaikinya. Tidak perlu penyelidikan, tidak perlu bertanya. Cukup sebuah nama dan satu baris alasan.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Pilih satu nilai dari jawabanmu. Kalau artinya sudah kamu tahu, beri nama saat tiket berikutnya melewati berkas itu. Kalau belum, kirim satu pertanyaan kepada orang yang paling mungkin tahu, dan simpan jawabannya di dekat kode, jangan hanya di kotak pesan.',
          'Lalu perhatikan pertanyaan yang muncul di timmu selama beberapa hari. Setiap kali ada yang bertanya “ini artinya apa ya?”, kamu baru saja menemukan calon berikutnya. Pertanyaan itu mengurutkan sendiri mana yang paling sering membingungkan orang.') },
    ],
  },
];
