import { p, ul, ol, b, c, quote, table, vs, checks, story, chat, fig, node, ask, arr, row, halve, dots, anatomy } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w14-31-keadaan-ini-bisa-kucoba-di-mana',
    title: '“Keadaan Ini Bisa Kucoba di Mana?”',
    excerpt: 'Satu pertanyaan pengganti “di tempatku normal” yang selalu punya langkah lanjutan: mencari perangkat serupa, meniru setelan, atau melihat layar bersama.',
    tags: ['Debugging', 'Kebiasaan kerja'],
    lead: 'Aplikasimu akan tetap sering berjalan baik di HP sendiri. Yang bisa kamu ubah adalah kalimat berikutnya yang keluar setelah kamu melihat centang hijau itu.',
    sections: [
      { id: 'jujur', title: 'Kalimat jujur yang berhenti terlalu cepat', body:
        p('Seorang pedagang memakai aplikasi kasir untuk warung kopinya. Ia melapor bahwa total belanja kadang tidak muncul. Kamu membuka aplikasi yang sama, memasukkan dua kopi dan satu roti, dan totalnya tampil.',
          'Sampai di sini semuanya wajar. Hasil percobaanmu benar, dan laporan pedagang itu juga benar. Yang menentukan adalah apa yang kamu lakukan dengan dua kebenaran tersebut.',
          'Kalau kamu menulis “di tempatku normal”, percakapan selesai dan bugnya tetap tinggal di warung. Kalau kamu bertanya ' + b('“keadaan ini bisa kucoba di mana?”') + ', kamu baru saja memberi dirimu sendiri tugas berikutnya.') },
      { id: 'jalan', title: 'Pertanyaan yang selalu punya jalan', body:
        p('Kata “di mana” memaksamu membayangkan tempat yang nyata. Ada tiga tempat yang biasanya tersedia, dari yang paling dekat ke yang paling jauh.') +
        fig('Dari meja ke layar pelapor', 'Mulai dari kiri. Pindah ke kanan hanya ketika tempat sebelumnya tidak menunjukkan masalahnya.',
          row(node('HP uji', 'Tiru setelannya', true), arr('belum muncul'), node('HP serupa', 'Pinjam rekan atau emulator'), arr('belum muncul'), node('HP pelapor', 'Lihat layarnya bersama'))) +
        p('Untuk kasir tadi, kamu menanyakan dua hal: ukuran huruf dan jumlah barang saat totalnya hilang. Jawabannya, huruf besar dan belasan barang. Kamu menirunya di HP uji, dan baris total terdorong ke bawah tombol Bayar. Lima menit di meja, tanpa perjalanan.') +
        p('Ketiga tempat itu bisa dipakai bergantian. Kadang kamu perlu melihat layar pelapor selama satu menit, lalu kembali ke HP uji karena sekarang kamu tahu apa yang harus ditiru. Yang dihindari hanya satu: berhenti di tempat pertama dan menganggap pencariannya sudah lengkap.') },
      { id: 'lima', title: 'Lima baris untuk memulai', body:
        p('Kalau belum tahu harus meniru apa, buat dua kolom. Satu untuk HP-mu, satu untuk HP pelapor. Lima baris sudah cukup sebagai pembuka.') +
        table(['Baris', 'HP-mu', 'HP pelapor'],
          ['Versi aplikasi', '4.1', '4.1'],
          ['Versi sistem', 'Android 14', '?'],
          ['Bahasa', 'Indonesia', 'Indonesia'],
          ['Format jam', '24 jam', '24 jam'],
          ['Ukuran huruf', 'Biasa', 'Terbesar']) +
        p('Ada dua jenis baris yang menarik. Baris yang isinya berbeda adalah dugaan. Baris bertanda tanya adalah pengetahuan yang belum kamu punya, dan sering lebih berharga karena selama ini kamu mengisinya dengan anggapan “pasti sama”.',
          'Coba satu baris pada satu waktu. Mulai dari yang bisa diubah dalam hitungan detik, seperti ukuran huruf, sebelum mencari HP dengan versi sistem tertentu.') +
        p('Tulis juga hasil setiap percobaan, termasuk yang gagal memunculkan bug. Baris yang sudah dicoret melindungimu dari mengulang hal yang sama besok pagi.') },
      { id: 'lewati', title: 'Kapan pertanyaan ini boleh dilewati', body:
        p('Meniru keadaan adalah alat, dan alat punya tempatnya. Ada dua keadaan ketika kamu sebaiknya langsung mengerjakan hal lain.') +
        ul(b('Catatan error sudah menunjuk satu baris yang salah untuk semua orang.') + ' Perbaiki, tulis pengujiannya, selesai. Mencari HP serupa hanya menunda.',
          b('Semua pengguna terkena sekaligus.') + ' Perbedaan antar-HP kemungkinan besar tidak menjelaskan apa-apa. Lihat server, rilis terakhir, dan layanan pihak ketiga lebih dulu.') +
        p('Pertanyaan ini paling tajam untuk bug yang memilih-milih korban: satu warung dari seratus, satu petugas dari satu gedung, satu keluarga dengan HP yang sama. Di sana, perbedaan adalah petunjuk utamanya.') },
      { id: 'tidak-bisa', title: 'Kalau tetap tidak bisa dicoba', body:
        p('Kadang tempatnya memang tidak terjangkau. Pelapornya tidak membalas, HP-nya sudah dijual, atau kejadiannya hanya sekali. Katakan apa adanya, dan tinggalkan sesuatu yang membuat kejadian berikutnya lebih mudah dibaca.') +
        quote('“Saya sudah mencoba dengan huruf besar dan lima belas barang, dan belum berhasil memunculkannya. Di versi berikutnya saya menambahkan catatan saat total kosong. Kalau terjadi lagi, tolong kirim tangkapan layar utuh dan jam kejadiannya, ya.”') +
        p('Pesan itu mengakui bahwa kamu belum tahu. Bedanya dengan “di tempatku normal”, pelapor bisa melihat apa yang sudah dikerjakan dan tahu apa yang perlu ia lakukan kalau masalahnya kembali.') },
      { id: 'kebiasaan', title: 'Menjadikannya kebiasaan', body:
        p('Kalimat lama akan tetap muncul di kepala, terutama saat lelah. Tidak perlu melawannya. Biarkan ia selesai di kepala, lalu tambahkan sambungannya sebelum jarimu mengetik: “Di HP-ku normal, jadi keadaan yang mana yang belum kucoba?”',
          'Kamu juga bisa menaruh pertanyaan itu di templat tiket, tepat di sebelah pilihan “tidak bisa ditiru”. Siapa pun yang ingin menutup laporan perlu menulis di mana ia sudah mencobanya. Satu baris itu sering cukup untuk membuat orang mencoba sekali lagi.',
          'Kata “normal” milikmu baru menjelaskan satu HP. HP pelapor masih menunggu seseorang yang mau menjelaskannya.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w14-32-menghapus-kalimat-sebelum-terkirim',
    title: 'Saat Kamu Menghapus “Di HP-ku Nor...” Sebelum Terkirim',
    excerpt: 'Laporan tombol terpotong masuk, dan di HP-mu tombolnya utuh. Sepuluh menit antara dorongan membalas dan balasan yang benar-benar menolong pelapornya.',
    tags: ['Komunikasi', 'Debugging'],
    lead: 'Kalimatnya sudah setengah jadi. Jarimu tinggal menyelesaikan tiga huruf terakhir, dan laporan itu akan hilang dari daftar hari ini.',
    sections: [
      { id: 'laporan', title: 'Tombol yang tinggal separuh', body:
        p('Sore menjelang tutup, masuk laporan dari petugas parkir sebuah gedung. Tombol Keluar di aplikasi parkirnya terpotong. Yang terlihat hanya “Kelu”, dan menekannya sulit karena separuh tombol berada di balik tepi layar.',
          'Kamu membuka aplikasi yang sama. Tombolnya utuh, rapi, dan langsung bereaksi. Jarimu mulai mengetik, “Di HP-ku nor...”',
          'Lalu berhenti. Kalimat itu kamu hapus. Tidak ada yang melihat keputusan kecil tersebut, padahal di situlah nasib laporan ini ditentukan.') +
        p('Kalau kalimat itu terkirim, petugas akan menjawab “oh, ya sudah”, dan kamu akan merasa urusannya beres. Tidak ada pertengkaran, tidak ada keluhan lanjutan. Laporan yang hilang hampir selalu hilang dengan sopan.') },
      { id: 'terjadi', title: 'Apa yang hampir kamu kirim', body:
        p('Dorongan membalas cepat punya alasan yang baik. Kamu ingin petugas itu tahu laporannya dibaca. Kamu juga ingin menyampaikan fakta yang baru kamu lihat sendiri.',
          'Masalahnya, fakta itu tidak bisa ia gunakan. Di depannya ada mobil yang menunggu palang dibuka. Mendengar bahwa tombol di HP orang lain baik-baik saja tidak membuat palangnya terangkat.') +
        chat('Dua balasan untuk laporan yang sama', 'Balasan kedua hanya sedikit lebih panjang, dan memberi petugas sesuatu untuk dikerjakan.',
          { who: 'Petugas', text: 'Tombol Keluar kepotong, susah dipencet.' },
          { who: 'Draf pertama', text: 'Di HP-ku normal kok.', me: true },
          { who: 'Yang dikirim', text: 'Makasih, lagi kucoba tiru. Sementara, coba putar HP-nya mendatar ya. Hurufnya di HP Bapak disetel besar?', me: true }) +
        p('Balasan kedua juga lebih mudah kamu tulis daripada kelihatannya. Kamu belum tahu penyebabnya dan tidak perlu berpura-pura tahu. Kamu cukup menyebut apa yang sedang kamu lakukan, satu hal yang bisa dicoba, dan satu hal yang ingin kamu ketahui.') },
      { id: 'tanda', title: 'Sinyal bahwa kamu perlu berhenti mengetik', body:
        ul('Balasanmu hanya bercerita tentang HP-mu, tanpa satu kata pun tentang HP pelapor.',
          'Kamu merasa lega ketika percobaanmu berhasil, seolah tugasnya berpindah ke orang lain.',
          'Kamu sudah mengarahkan kursor ke tombol Tutup Tiket.',
          'Laporannya menyebut hal yang berhubungan dengan tampilan, dan kamu mencobanya hanya di satu ukuran layar.',
          'Kalimatmu mengandung “kok” atau “harusnya”.') +
        p('Tanda terakhir terdengar sepele. Dua kata itu biasanya muncul ketika kita sedang membela sesuatu, dan saat ini belum ada yang menyerang.') +
        p('Satu tanda cukup untuk mengangkat tangan dari papan ketik. Kamu tidak harus langsung tahu balasan yang benar. Kamu hanya perlu menunda balasan yang salah.') },
      { id: 'sepuluh', title: 'Isi sepuluh menitnya', body:
        story('Dari kalimat terhapus ke balasan berguna', 'Pembagian menitnya contoh. Kabar singkat dikirim lebih dulu supaya pelapor tidak menunggu dalam gelap.',
          { at: 'Menit 0–1', title: 'Kirim tanda terima', text: '“Sudah kubaca, lagi kucoba tiru.”' },
          { at: 'Menit 1–3', title: 'Lihat gambarnya lagi', text: 'Teks lain di layar tampak lebih besar daripada di HP-mu.' },
          { at: 'Menit 3–5', title: 'Ambil HP uji', text: 'Buka Setelan, perbesar huruf dan tampilan.' },
          { at: 'Menit 5–7', title: 'Buka layar yang sama', text: 'Tombol Keluar terdorong ke tepi.', tag: 'muncul', mood: 'up' },
          { at: 'Menit 7–9', title: 'Pastikan', text: 'Kembalikan ukuran huruf. Tombolnya utuh lagi.', mood: 'up' },
          { at: 'Menit 10', title: 'Kabari', text: 'Sebut penyebab, jalan sementara, dan waktu kabar berikutnya.' }) +
        p('Kalau sampai menit kesepuluh bugnya belum muncul, kabari juga. “Sudah kucoba dengan huruf besar, belum muncul. Boleh minta tangkapan layar halaman setelan tampilan?” adalah balasan yang baik, walaupun belum berisi jawaban.') +
        p('Simpan juga cara memunculkannya di tiket: tipe layar, ukuran huruf, dan langkah menuju tombol. Saat rekanmu yang mengerjakan perbaikannya besok, ia bisa melihat tombol terpotong itu dalam satu menit.') },
      { id: 'jalan-sementara', title: 'Petugas itu masih berdiri di palang', body:
        p('Sambil mencari penyebab, jangan lupa keadaan orangnya. Jalan sementara sering bisa ditemukan sebelum penyebabnya jelas: memutar layar, menggulir, memakai HP rekan, atau membuka palang secara manual sesuai aturan gedung.',
          'Pastikan jalan sementaranya aman. Meminta petugas mengecilkan huruf mungkin menyelesaikan tombolnya, tetapi ia memperbesar huruf karena suatu alasan. Kalau ia jadi kesulitan membaca nomor kendaraan, kamu baru saja memindahkan masalah. Tawarkan sebagai pilihan, dan katakan bahwa aplikasinya yang akan diperbaiki.') },
      { id: 'terkirim', title: 'Kalau kalimat lamanya sudah telanjur terkirim', body:
        p('Tidak apa-apa, sambung saja. “Di HP-ku memang tidak muncul, jadi kemungkinan ada setelan yang berbeda. Boleh kulihat tangkapan layar utuhnya?” Satu kalimat tambahan mengubah penutup menjadi pembuka.',
          'Lakukan secepatnya. Orang yang sudah merasa ditolak cenderung tidak membalas lagi, lalu mencari caranya sendiri. Kamu akan menganggap masalahnya selesai karena sepi, sementara di gerbang gedung itu petugas menekan separuh tombol setiap malam.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w14-33-jawaban-penutup-dan-pertanyaan-pembuka',
    title: 'Jawaban yang Menutup, Pertanyaan yang Membuka',
    excerpt: 'Fakta yang sama bisa menghentikan percakapan atau menggerakkannya. Pelajari ciri kalimat yang membuka pekerjaan berikutnya, dan batas pemakaiannya.',
    tags: ['Komunikasi', 'Pemecahan masalah'],
    lead: '“Kulkasnya kosong.” “Kulkasnya kosong, mau beli apa?” Isinya sama. Setelah kalimat pertama orang berdiri diam di dapur. Setelah kalimat kedua, seseorang mengambil kunci motor.',
    sections: [
      { id: 'prinsip', title: 'Fakta saja belum menentukan langkah', body:
        p('Saat menerima laporan bug dan tidak menemukannya, kamu memegang satu fakta: percobaanmu berhasil. Fakta itu bisa dikemas dalam dua cara, dan kemasannya menentukan apa yang terjadi sesudahnya.',
          'Kalimat penutup berhenti pada fakta. Kalimat pembuka menyertakan apa yang belum diketahui dan siapa yang bergerak berikutnya. ' + b('Sebuah jawaban menolong sejauh ia menunjukkan langkah lanjutannya.')) +
        anatomy('Kalimat pembuka, diurai', 'Tiga potongan ini cukup. Potongan kedua dan ketiga yang hilang dari “di tempatku normal”.',
          ['Di HP-ku transfernya berhasil.', 'Fakta, disampaikan apa adanya.'],
          ['Berarti ada keadaan yang belum kutiru.', 'Yang belum diketahui, diletakkan di pihakmu.'],
          ['Kucoba dengan bahasa Inggris dulu, sore ini kukabari.', 'Langkah berikutnya, pemiliknya, dan waktunya.']) },
      { id: 'kenapa', title: 'Kenapa penutup terasa seperti jawaban', body:
        p('Otak menyukai urusan yang selesai. Laporan datang sebagai pertanyaan, dan kamu punya sesuatu untuk dikatakan, jadi rasanya sudah dijawab. Padahal pelapor tidak bertanya apakah transfer berhasil di HP-mu. Ia ingin tahu kapan transfernya sendiri berhasil.',
          'Ada juga pembagian tanggung jawab yang terselip. “Di tempatku normal” diam-diam menaruh beban di pihak pelapor: sekarang giliran dia membuktikan. Sebagai nasabah bank, misalnya, ia tidak punya alat untuk itu. Ia tidak bisa membuka catatan server atau membandingkan dua versi.',
          'Kamu juga kehilangan sesuatu. Kalimat penutup membuatmu berhenti belajar tepat di titik ketika kenyataan menunjukkan ada keadaan yang tidak kamu perhitungkan.') +
        p('Karena itu, kalimat penutup sering dianggap kasar walaupun tidak ada kata yang kasar di dalamnya. Yang terasa oleh penerimanya adalah pintu yang dirapatkan, sedangkan pengirimnya merasa hanya menyampaikan keterangan.') },
      { id: 'ubah', title: 'Mengubah yang satu menjadi yang lain', body:
        p('Kamu tidak perlu menghafal kalimat baru. Ambil kalimat penutupnya, lalu tanyakan “jadi, apa berikutnya?” sampai ada tindakan yang muncul.') +
        vs('Fakta sama, akibat berbeda', 'Menutup', 'Membuka',
          ['“Di tempatku normal.”', '“Keadaan ini bisa kucoba di mana?”'],
          ['“Datanya memang begitu.”', '“Baris mana yang menurutmu keliru?”'],
          ['“Itu dari pihak bank.”', '“Kuteruskan ke bank, besok kukabari.”'],
          ['“Belum pernah ada yang lapor.”', '“Kamu yang pertama, kapan mulainya?”']) +
        p('Perhatikan bahwa bentuk tanda tanya tidak wajib. Baris ketiga berupa pernyataan dan tetap membuka, sebab ada tindakan dan waktu di dalamnya. Sebaliknya, “sudah coba dipasang ulang?” berbentuk pertanyaan, tetapi sering hanya cara halus untuk mengembalikan pekerjaan.') },
      { id: 'lain', title: 'Contoh dari ruang kelas', body:
        p('Seorang murid berkata, “Bu, saya tidak mengerti pecahan.” Guru yang menjawab “kemarin sudah dijelaskan” menyampaikan fakta yang benar. Teman-temannya mungkin memang mengerti. Murid itu pulang dengan kebingungan yang sama, ditambah rasa malu.',
          'Guru lain menjawab, “Coba kerjakan satu soal di sini, Ibu mau lihat berhentinya di langkah mana.” Ia tidak membantah bahwa materinya sudah dijelaskan. Ia mencari tempat untuk melihat kesulitan itu terjadi, persis seperti kamu mencari HP untuk memunculkan bug.') +
        p('Kedua guru itu sama-sama tahu bahwa materinya sudah diberikan. Bedanya, guru kedua menganggap penjelasan kemarin sebagai satu percobaan yang belum berhasil pada satu anak. Ia masih punya percobaan berikutnya, dan muridnya bisa melihat itu.') },
      { id: 'batas', title: 'Saat menutup justru lebih baik', body:
        p('Percakapan yang selalu dibuka akan melelahkan semua orang. Ada kalanya kalimat penutup adalah bentuk hormat.') +
        ul('Permintaannya memang tidak akan dikerjakan. Katakan “tidak” dengan alasannya. Pertanyaan basa-basi hanya memberi harapan palsu.',
          'Masalahnya sudah ditemukan dan diperbaiki. Sampaikan versinya, minta pelapor mencoba, lalu akhiri.',
          'Tiga percobaan sudah dilakukan dan tidak ada petunjuk baru. Tutup dengan catatan apa yang sudah dicoba dan apa yang akan membukanya lagi.') +
        p('Pertanyaan pembuka juga menuntut tindak lanjut. Bertanya “bisa kucoba di mana?” lalu menghilang lebih mengecewakan daripada menutup sejak awal. Jadi buka hanya sebanyak yang sanggup kamu kerjakan.') },
      { id: 'uji', title: 'Uji satu kalimat', body:
        p('Sebelum menekan Kirim, baca balasanmu dan cari kata kerjanya. Siapa yang akan melakukan apa, dan kapan? Kalau tidak ada kata kerja yang mengarah ke depan, tambahkan satu. “Kucoba”, “kuteruskan”, “kukabari”, atau “tolong kirimkan” sudah mengubah arahnya.',
          'Uji yang sama berlaku ketika kamu menerima jawaban. Bila rekan menulis “di laptopku jalan”, kamu bisa menolongnya membuka: “Oke, apa yang berbeda dari punyaku? Kita cocokkan versinya dulu?” Percakapan yang hampir berhenti pun bergerak lagi, tanpa ada yang perlu merasa kalah.') +
        p('Kalimat pembuka yang baik juga pendek. Kalau kamu butuh satu halaman untuk menjelaskan langkah berikutnya, kemungkinan langkahnya terlalu besar. Kecilkan sampai muat dalam satu kalimat dan satu sore.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w14-34-bug-harus-ditiru-di-hp-yang-sama',
    title: 'Mitos: Bug Harus Ditiru di HP yang Persis Sama',
    excerpt: 'Tanpa perangkat yang sama, bug konon tidak bisa dikerjakan. Padahal sering kali cukup meniru satu setelan, dan kadang tidak perlu meniru apa pun.',
    tags: ['Debugging', 'Prioritas'],
    lead: 'Tiketnya berhenti di kolom “menunggu perangkat”. Sudah dua pekan di sana. Tidak ada yang tahu kapan HP itu akan datang, dan tidak ada yang bertanya apakah ia memang dibutuhkan.',
    sections: [
      { id: 'asal', title: 'Dari kebiasaan baik menjadi syarat mutlak', body:
        p('Memunculkan bug sebelum memperbaikinya adalah kebiasaan yang sehat. Kamu tahu apa yang sedang kamu perbaiki, dan kamu bisa membuktikan bahwa perbaikannya bekerja. Dari situ mudah sekali melompat ke aturan yang lebih keras: kalau perangkatnya tidak sama, jangan disentuh.',
          'Aturan keras itu terasa teliti. Ia juga nyaman, karena memberi alasan yang sopan untuk menunda. “Kami belum punya HP tipe itu” sulit dibantah siapa pun.') +
        p('Lama-lama aturan itu ikut mengubah cara tim membaca laporan. Hal pertama yang dicari adalah tipe HP, dan begitu tipenya tidak ada di laci, pembacaannya berhenti. Keterangan lain di laporan yang sama tidak sempat dilihat.') },
      { id: 'harga', title: 'Yang terjadi selama menunggu', body:
        p('Ambil aplikasi tiket bioskop. Beberapa orang tidak bisa memilih kursi di baris belakang. Mereka kebetulan memakai tipe HP yang sama, jadi tim memesan HP itu dan menunggu.',
          'Selama menunggu, tidak ada yang membuka catatan error. Padahal di sana tertulis jelas bahwa denah kursi gagal digambar ketika lebar layarnya di bawah ukuran tertentu. Bugnya bisa dimunculkan di HP mana pun dengan memperbesar tampilan, atau di jendela peramban yang disempitkan.',
          'Tipe HP itu memang petunjuk. Hanya saja, yang berperan adalah lebar layarnya, dan lebar layar bisa ditiru tanpa membeli apa-apa.') +
        p('Bagi calon penonton, dua pekan itu berarti film yang sudah turun layar. Mereka membeli tiket di tempat lain, dan laporan yang tersisa hanya berasal dari orang yang paling sabar.') },
      { id: 'cukup', title: 'Tiru sifatnya, biarkan sisanya', body:
        p('Sebuah HP punya ratusan sifat. Bug umumnya bergantung pada satu atau dua di antaranya. Maka pertanyaan yang lebih berguna adalah sifat mana yang ikut campur, lalu di mana sifat itu bisa ditiru dengan murah.') +
        dots('Yang biasanya cukup ditiru', 'Titik menggambarkan betapa mudahnya, secara kasar dan tanpa pengukuran.',
          ['Bahasa, format jam, huruf', 5, 'Ubah di HP uji, beberapa detik.'],
          ['Zona waktu dan tanggal', 5, 'Matikan pengaturan otomatis di HP uji.'],
          ['Ukuran layar, versi sistem', 4, 'Emulator sering sudah memadai.'],
          ['Jaringan lambat', 3, 'Batasi lewat alat pengembang.'],
          ['Kamera, sensor, ubahan pabrikan', 1, 'Di sini HP aslinya berharga.']) +
        p('Mulailah dari atas. Kalau bugnya muncul setelah satu setelan diganti, perangkat yang persis sama tidak lagi diperlukan untuk menemukan penyebabnya. Ia hanya berguna sebagai pemeriksaan terakhir, dan pemeriksaan itu bisa dilakukan oleh pelapornya sendiri.') +
        p('Kalau setelah semua yang mudah dicoba bugnya belum juga muncul, gabungkan dua sifat sekaligus. Huruf besar saja mungkin aman, layar sempit saja mungkin aman, dan keduanya bersama-sama baru mendorong tombol keluar dari tempatnya.') },
      { id: 'tanpa', title: 'Dua keadaan yang tidak butuh tiruan', body:
        fig('Sebelum mencari HP', 'Dua pertanyaan ini hanya memakan waktu sebentar, dan bisa menghemat pencarian yang panjang.',
          row(ask('Semua orang terkena?'), arr('ya'), node('Periksa server', 'Rilis dan layanan luar')),
          row(ask('Error menunjuk baris yang jelas salah?'), arr('ya'), node('Perbaiki kodenya', 'Sertakan pengujian')),
          row(ask('Hanya sebagian orang?'), arr('ya'), node('Tiru satu sifat', 'Mulai dari setelan', true))) +
        p('Contoh keadaan kedua: catatan error menunjukkan kode membaca nama film dari jadwal yang kosong. Siapa pun yang membuka bioskop tanpa jadwal akan mengalaminya. Tulis pengujian dengan jadwal kosong, lihat gagal, perbaiki, lihat berhasil. Itu juga sebuah tiruan, hanya saja kamu meniru datanya.') },
      { id: 'benar', title: 'Saat perangkat asli memang diperlukan', body:
        p('Ada bug yang hidup dari hal yang sulit ditiru: driver kamera, pemindai sidik jari, perilaku penghemat baterai buatan pabrikan tertentu, atau panas yang membuat HP melambat. Emulator tidak punya semua itu.',
          'Kalau sudah sampai di sana, pinjam lebih dulu sebelum membeli. Pelapornya, rekan kantor, atau layanan yang menyewakan akses ke perangkat sungguhan dari jauh bisa menjadi pilihan. Tetapkan batas waktu supaya menunggu perangkat tidak berubah menjadi melupakan tiket.',
          'Hati-hati juga dengan kebalikannya. Memperbaiki tanpa pernah memunculkan bugnya berarti kamu belum tahu apakah perbaikannya tepat. Kalau terpaksa, tuliskan bahwa itu dugaan, dan minta pelapor memastikan setelah versi barunya terpasang.') },
      { id: 'papan', title: 'Bersihkan kolom “menunggu perangkat”', body:
        p('Buka tiket yang berhenti karena alasan ini. Untuk setiap tiket, tulis satu kalimat: “Kami menunggu HP ini karena menduga ... berperan.” Kalau titik-titiknya tidak bisa diisi, tiket itu sebenarnya sedang menunggu dugaan.',
          'Kalau bisa diisi, periksa apakah sifat tersebut bisa ditiru dengan cara yang lebih murah. Tiket yang tersisa sesudah itu memang pantas menunggu, dan sekarang kamu bisa menjelaskan alasannya kepada siapa pun yang bertanya.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w14-35-buka-lagi-satu-laporan-tertutup',
    title: 'Lima Belas Menit Membuka Lagi Laporan yang Ditutup',
    excerpt: 'Latihan singkat untuk satu laporan berlabel “tidak bisa ditiru”: isi lima baris, tanyakan satu yang kosong, tiru, lalu putuskan dengan catatan yang jelas.',
    tags: ['Debugging', 'Latihan'],
    lead: 'Di daftar laporan yang sudah ditutup, ada yang selesai dan ada yang ditinggalkan. Dari luar keduanya tampak sama: abu-abu, tercoret, tidak lagi mengganggu.',
    sections: [
      { id: 'pilih', title: 'Menit 0–3: pilih satu laporan', body:
        p('Cari dengan kata “tidak bisa ditiru”, “normal”, atau “tidak ada balasan”. Dahulukan yang memenuhi dua syarat: pelapornya masih bisa dihubungi, dan alur yang rusak masih ada di aplikasi.',
          'Untuk panduan ini kita memakai aplikasi pengelola rumah kos. Seorang penghuni pernah melapor, “Tagihan bulan Mei tidak bisa dibuka.” Jawaban saat itu: “Sudah dicek, normal.” Tiketnya ditutup dua hari kemudian.',
          'Batasi diri pada satu laporan. Membuka dua puluh sekaligus akan terasa produktif selama sepuluh menit, lalu semuanya tertutup lagi.') +
        p('Pasang pengatur waktu. Batas lima belas menit membuat latihan ini mudah dimulai, dan mencegahnya menelan sore. Kalau waktunya habis di tengah jalan, tulis sampai mana kamu berhenti lalu lanjutkan besok.') },
      { id: 'baris', title: 'Menit 3–6: isi lima baris', body:
        p('Kumpulkan keterangan pelapor dari laporan, tangkapan layar, dan percakapan lama. Tulis hanya yang benar-benar tertulis di sana. Yang kamu kira-kira harus tetap kosong.') +
        table(['Keterangan', 'Pelapor', 'Sumber'],
          ['Versi aplikasi', '1.9', 'Isi laporan'],
          ['Versi sistem', 'Kosong', 'Tidak ada'],
          ['Bahasa', 'Kosong', 'Tidak ada'],
          ['Format jam', '24 jam', 'Pojok gambar'],
          ['Ukuran huruf', 'Biasa', 'Dari gambar']) +
        p('Kolom sumber mencegahmu menipu diri sendiri. Tanpa kolom itu, “bahasa Indonesia” akan terisi otomatis, karena penghuninya menulis laporan dalam bahasa Indonesia.') +
        p('Tangkapan layar lama sering menolong lebih banyak daripada yang kamu kira. Lihat bahasa di menu sistem, bentuk angka, dan nama bulan yang tampil. Pada kasus kos ini gambarnya hanya memperlihatkan halaman kosong, jadi bahasa tetap belum diketahui.') },
      { id: 'tanya', title: 'Menit 6–8: tanyakan satu baris kosong', body:
        p('Pilih baris kosong yang paling mungkin berhubungan dengan gejalanya. Yang gagal adalah tagihan bulan tertentu, sedangkan bulan lain bisa dibuka. Nama bulan bergantung pada bahasa, jadi baris itu didahulukan.') +
        quote('“Halo [nama], saya membuka lagi laporan soal tagihan Mei. Maaf, waktu itu terlalu cepat kami tutup. Boleh tahu bahasa yang dipakai di HP-nya, Indonesia atau Inggris? Kalau lebih mudah, kirim saja tangkapan layar halaman tagihannya.”') +
        p('Satu pertanyaan lebih mungkin dijawab daripada enam. Permintaan maafnya pendek dan tidak berlebihan, cukup untuk menunjukkan bahwa kali ini laporannya sungguh dibaca.',
          'Sambil menunggu, kamu bisa langsung mencoba kemungkinannya. Tidak ada alasan berhenti di sini.') },
      { id: 'tiru', title: 'Menit 8–13: tiru, satu perubahan saja', body:
        p('Ganti bahasa HP uji ke Inggris, sisanya biarkan. Buka tagihan April: tampil. Buka tagihan Mei: halaman kosong. Bugnya muncul.',
          'Kenapa hanya Mei? Aplikasi mengirim nama bulan sebagai teks singkat. “Apr” sama dalam kedua bahasa, sedangkan “Mei” berubah menjadi “May”, dan server tidak mengenalnya. Agustus, Oktober, dan Desember akan gagal dengan cara yang sama, tetapi tagihannya belum terbit saat laporan itu dibuat.') +
        halve('Dugaan yang menyusut', 'Jumlahnya contoh. Dua petunjuk dari laporan lama sudah memangkas banyak kemungkinan.',
          [12, 'Semua hal yang bisa membuat tagihan kosong'], [6, 'Bulan lain bisa dibuka: akun dan jaringan dicoret'], [2, 'Hanya Mei: tinggal nama bulan atau data bulan itu'], [1, 'Bahasa diganti, bug muncul: nama bulan']) +
        p('Kembalikan bahasa ke Indonesia dan pastikan tagihan Mei terbuka lagi. Dengan begitu kamu yakin bahasanya yang berperan. Perbaikannya, kirim bulan sebagai angka, misalnya ' + c('2027-05') + ', dan biarkan namanya hanya untuk layar.') },
      { id: 'putuskan', title: 'Menit 13–15: putuskan dan catat', body:
        ol(b('Bugnya muncul.') + ' Buka kembali tiketnya, tulis cara memunculkannya, dan kabari pelapor.',
          b('Belum muncul, masih ada baris kosong.') + ' Tunggu jawaban sampai tanggal yang kamu tentukan.',
          b('Belum muncul, semua baris terisi.') + ' Tutup lagi dengan daftar yang sudah dicoba. Kali ini penutupannya punya isi.') +
        p('Ketiga hasil sama-sama sah. Latihan ini tidak menjanjikan bug pada setiap laporan lama. Ia mengganti “normal” dengan keterangan yang bisa dipakai orang berikutnya.') +
        checks('Sebelum laporan ditutup lagi',
          'Kelima baris terisi, atau yang kosong sudah ditanyakan.',
          'Setiap isian punya sumber.',
          'Aku mengubah satu setelan pada satu waktu.',
          'Yang sudah dicoba tertulis di tiket.',
          'Pelapor mendapat kabar, apa pun hasilnya.') +
        p('Kabari penghuni itu dengan hasil yang ia rasakan: tagihannya bisa dibuka di versi berikutnya, dan sampai saat itu pengelola akan mengirim rinciannya lewat pesan. Penjelasan tentang nama bulan boleh disertakan dalam satu kalimat kalau ia tertarik.',
          'Setelah selesai, catat berapa baris yang tadinya kosong. Kalau hampir semuanya kosong, persoalan yang lebih besar ada di cara laporan diterima. Keterangan dasar sebaiknya sudah ikut sejak awal, supaya latihan ini makin jarang diperlukan.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w14-36-balasan-yang-ingin-kamu-terima',
    title: 'Kalau Kamu Pelapornya, Balasan Apa yang Kamu Mau?',
    excerpt: 'Pindah ke kursi pelapor, ingat rasanya tidak dipercaya, lalu susun satu kalimat pengganti “di tempatku normal” yang jujur dan tetap menghargai orang.',
    tags: ['Komunikasi', 'Refleksi'],
    lead: 'Internet di rumahmu putus setiap malam. Kamu menelepon layanan pelanggan, dan jawabannya: “Dari sistem kami jaringannya normal, Kak.” Ingat apa yang kamu rasakan saat itu?',
    sections: [
      { id: 'kursi', title: 'Duduk sebentar di kursi seberang', body:
        p('Petugas itu mungkin tidak berbohong. Di layarnya semua lampu hijau. Ia menyampaikan apa yang ia lihat, sama seperti kamu ketika mencoba aplikasi di HP sendiri.',
          'Namun di rumahmu, rapat terputus tiga malam berturut-turut. Kata “normal” terdengar seperti “kamu mengada-ada”. Kamu mulai mengumpulkan bukti: tangkapan layar, hasil tes kecepatan, jam kejadian. Tenaga yang seharusnya dipakai untuk memperbaiki masalah habis untuk membuktikan bahwa masalahnya ada.',
          'Pegang perasaan itu selama membaca pertanyaan berikutnya. Kamu akan memakainya sebagai alat ukur.') },
      { id: 'kapan', title: 'Kapan kalimat itu biasanya keluar darimu?', body:
        p('Ingat dua atau tiga kejadian terakhir, lalu cari yang paling mirip.') +
        table(['Saat itu kamu...', 'Yang mungkin sedang terjadi'],
          ['Lelah di ujung hari', 'Kamu butuh menunda, dan “normal” terasa seperti selesai'],
          ['Sudah mencoba serius', 'Kamu punya bahan, tetapi tidak menuliskannya'],
          ['Merasa kodemu diserang', 'Kamu membela pekerjaan, belum membaca laporan'],
          ['Ragu pada pelapornya', 'Kamu menilai orangnya lebih dulu'],
          ['Tidak tahu harus apa', 'Kamu mengganti “belum tahu” dengan “normal”']) +
        p('Baris kedua paling mudah diperbaiki. Kerjamu sudah ada, pelapor hanya tidak melihatnya. Baris terakhir paling umum, dan kita jarang mengakuinya karena “belum tahu” terasa seperti kelemahan.') +
        p('Kalau kamu menemukan lebih dari satu baris yang cocok, itu wajar. Lelah dan tidak tahu harus apa sering datang bersamaan, terutama pada laporan terakhir sebelum pulang.') },
      { id: 'butuh', title: 'Apa yang sebenarnya kamu butuhkan sebagai pelapor?', body:
        p('Kembali ke internet yang putus. Coba urutkan kebutuhanmu saat menelepon. Banyak orang akan menemukan bahwa perbaikan seketika tidak harus berada di urutan pertama.') +
        ul(b('Dipercaya.') + ' “Berarti ada gangguan di jam-jam itu.” Satu kalimat, dan kamu berhenti mengumpulkan bukti.',
          b('Tahu apa yang sudah diperiksa.') + ' Supaya kamu tidak disuruh mengulang hal yang sama.',
          b('Tahu apa yang terjadi berikutnya.') + ' Siapa yang bergerak dan kapan ada kabar.',
          b('Punya pegangan sementara.') + ' Sesuatu untuk malam ini, walaupun belum sempurna.') +
        p('Kalau kebutuhan pertamamu berbeda, catat. Lalu periksa balasan yang biasa kamu kirim: apakah ia memenuhi kebutuhan yang kamu sendiri taruh di urutan teratas?') +
        p('Tanyakan juga hal ini kepada satu orang di luar tim, misalnya anggota keluarga yang pernah mengeluh soal sebuah aplikasi. Jawabannya mungkin berbeda dari dugaanmu, dan biasanya lebih sederhana.') },
      { id: 'jujur', title: 'Bisakah jujur tanpa mengabaikan?', body:
        p('Sebagian orang khawatir kalimat yang lebih ramah berarti berpura-pura. Padahal kamu tidak diminta mengaku menemukan sesuatu yang belum ditemukan. Bandingkan tiga jawaban ini.') +
        chat('Satu laporan, tiga balasan', 'Yang pertama jujur tetapi menutup. Yang kedua ramah tetapi menjanjikan terlalu banyak. Yang ketiga jujur dan bergerak.',
          { who: 'Pelapor', text: 'Notifikasi pengingat obat saya tidak bunyi lagi.' },
          { who: 'Balasan 1', text: 'Di HP saya bunyi, Kak.', me: true },
          { who: 'Balasan 2', text: 'Siap, besok pasti beres!', me: true },
          { who: 'Balasan 3', text: 'Terima kasih sudah melapor. Di HP saya bunyi, jadi saya belum menemukan bedanya. Malam ini saya coba dengan mode hening. Sementara itu, pasang alarm biasa dulu ya.', me: true }) +
        p('Balasan ketiga tetap menyebut bahwa di HP-nya normal. Fakta itu tidak perlu disembunyikan. Ia hanya diberi teman: pengakuan bahwa penyebabnya belum ditemukan, rencana, dan pegangan untuk malam ini. Untuk pengingat obat, pegangan itulah yang paling mendesak.') },
      { id: 'tulis', title: 'Susun kalimatmu sendiri', body:
        p('Pakai kerangka ini, lalu ubah sampai terdengar seperti dirimu. Kalimat yang terasa pinjaman tidak akan kamu pakai saat lelah.') +
        quote('“Terima kasih, laporannya sudah kubaca. Aku sudah mencoba [keadaan] dan belum berhasil memunculkannya. Berikutnya kucoba [keadaan lain]. Kukabari lagi [waktu]. Sementara itu, kamu bisa [jalan sementara].”') +
        p('Periksa hasilnya dari kursi seberang. Kalau kamu menerima kalimat itu dari penyedia internetmu, apakah kamu akan menutup telepon dengan lebih tenang? Kalau belum, bagian mana yang kurang?',
          'Kalau kalimatnya terasa terlalu panjang untuk laporan kecil, sisakan dua hal yang paling penting bagimu tadi. Pesan pendek pun bisa menghargai orang.') },
      { id: 'simpan', title: 'Satu langkah: simpan di tempat yang terjangkau', body:
        p('Taruh kalimat itu di balasan cepat aplikasi obrolanmu, atau di catatan yang bisa dibuka dengan satu ketukan. Orang jarang menulis dengan baik pada pukul lima sore, jadi biarkan versi dirimu yang segar membantu versi yang lelah.',
          'Kemudian pilih satu orang yang pernah menerima “normal” darimu dan belum pernah mendapat kabar lagi. Kirimkan kalimat barumu. Mungkin masalahnya sudah lama hilang. Mungkin ia masih mengalaminya setiap malam dan sudah berhenti berharap ada yang bertanya.') },
    ],
  },
];
