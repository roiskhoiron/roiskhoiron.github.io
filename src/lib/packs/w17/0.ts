import { p, ul, ol, b, c, pre, table, fig, node, arr, row, loop, story, vs, checks, chat, screens } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w17-prolog-akhirnya-bug-itu-muncul',
    title: 'Akhirnya Bug Itu Muncul',
    excerpt: 'Puluhan percobaan berjalan mulus, lalu satu undangan terkirim ke nama yang salah. Prolog tentang mencari langkah yang tidak sadar kamu lakukan.',
    tags: ['Debugging', 'Testing'],
    lead: 'Ada bug yang datang ketika dipanggil. Ada juga yang duduk diam sepanjang hari, menunggu kamu menguap, lalu lewat satu kali di depan matamu.',
    sections: [
      { id: 'keempat-puluh', title: 'Percobaan keempat puluh', body:
        p('Seorang ibu menyiapkan pernikahan anaknya dan mengirim tiga ratus undangan lewat aplikasi buatan timmu. Dua di antaranya salah nama. Seorang paman menerima undangan yang ditujukan kepada orang lain, dan tersinggung. “Saya yakin memilih nama yang benar,” kata si ibu di telepon. “Saya lihat sendiri.”',
          'Kamu percaya. Masalahnya, sejak pagi aplikasi itu bersikap manis kepadamu. Pilih tamu, tekan Kirim, nama benar. Di kertasmu sudah ada tiga puluh sembilan garis kecil, semuanya berarti “benar”.',
          'Pukul lima sore, ruangan mulai kosong. Kamu memilih tamu bernama Rahmat dan menekan Kirim.') +
        screens('Tiga layar dari sore itu', 'Contoh. Layar kedua dan ketiga terasa berasal dari langkah yang sama.',
          { name: 'Percobaan 39', state: 'ok', text: 'Undangan untuk Rahmat terkirim.' },
          { name: 'Percobaan 40', state: 'error', text: 'Undangan untuk Agus Salim terkirim.' },
          { name: 'Percobaan 41', state: 'ok', text: 'Undangan untuk Rahmat terkirim.' }) +
        p('Kamu tidak pernah menyentuh nama Agus Salim. Bugnya muncul tepat di depanmu, dan kamu tidak tahu apa yang barusan kamu lakukan dengan cara berbeda.',
          'Garis hitungan di kertas juga tidak membantu. Ia tahu berapa kali kamu mencoba, dan tidak tahu bagaimana. Untungnya, sejak beberapa percobaan sebelumnya, perekam layar sudah menyala.') +
        story('Peta perjalanan', 'Enam gagasan mengikuti satu undangan yang salah nama. Masing-masing punya artikel lanjutan.',
          { at: '1', title: 'Percobaan yang berhasil', text: 'Bersiap merekam sebelum bugnya datang.' },
          { at: '2', title: '“Hilang sendiri”', text: 'Godaan menutup tiket yang belum terjawab.', tag: 'hampir pulang', mood: 'down' },
          { at: '3', title: 'Urutan', text: 'Isi yang sama, urutan berbeda, hasil berbeda.' },
          { at: '4', title: 'Sentuhan yang terlewat', text: 'Rekaman menunjukkan gerakan yang tidak kamu ingat.', tag: 'titik balik', mood: 'up' },
          { at: '5', title: 'Menjadi tes', text: 'Merah dulu, baru dibetulkan.', mood: 'up' },
          { at: '6', title: 'Separuh selesai', text: 'Kapan memburu, dan kapan berhenti.' }) },
      { id: 'sembuh', title: 'Tawaran untuk pulang', body:
        p('Kamu mengulang sampai percobaan keempat puluh lima. Tidak ada lagi Agus Salim. Rekan di sebelah sudah memakai jaket.') +
        chat('Pukul 17.20', 'Tawarannya ramah, dan tidak akan ada yang menyalahkanmu kalau menerimanya.',
          { who: 'Rekan', text: 'Mungkin sudah hilang sendiri. Tadi servernya lagi aneh kali.' },
          { who: 'Kamu', text: 'Mungkin. Aku tulis “tidak bisa ditiru” dulu ya.', me: true },
          { who: 'Kamu', text: 'Eh, tunggu. Dua bulan lalu ada tiket yang sama.', me: true }) +
        p('Tiket lama itu tentang undangan khitanan, satu nama tertukar. Kalimat penutupnya: “Sudah dicoba, normal. Mungkin hilang sendiri.” Ternyata bugnya tidak pernah pergi. Ia menunggu orang lain yang bekerja dengan cara yang memicunya.',
          'Kodenya tidak berubah sejak pagi, sedangkan hasilnya berubah. Berarti ada hal lain yang berbeda: datanya, waktunya, urutan langkahnya, atau keadaan sistem di sekitarnya. Itu kabar baik. Pencarian yang tadinya “bisa apa saja” kini punya empat pintu.',
          'Jadi kamu melepas jaket yang sudah setengah terpakai. Kalaupun malam ini tidak ketemu, tiketnya akan berisi “penyebab belum diketahui”, lengkap dengan apa yang sudah dicoba. Orang berikutnya tidak perlu mengulang tiga puluh sembilan garismu.') },
      { id: 'urutan', title: 'Kartu-kartu di atas meja', body:
        p('Kamu mengganti satu hal setiap kali. Jaringan diperlambat: benar. Kirim ditekan dua kali: benar. Data diganti dengan salinan sebesar milik si ibu, tiga ratus nama: masih benar. Tersisa satu kecurigaan, yaitu urutannya.',
          'Setiap tindakan ditulis di secarik kertas: buka daftar, cari, pilih, kirim. Kertas-kertas itu digeser seperti kartu. Sebagian urutan memang tidak masuk akal, tetapi di atas kertas empat kartu sudah punya dua puluh empat susunan. Tambah satu kartu, jumlahnya menjadi seratus dua puluh.',
          'Orang biasa menguji isi: angka kosong, teks panjang, tanggal salah. Urutan sering luput, padahal layar mengingat apa yang terjadi sebelumnya. Memilih lalu menyaring bisa berakhir berbeda dari menyaring lalu memilih.',
          'Dan pelan-pelan kamu mulai yakin ada kartu kelima. Sesuatu yang begitu kecil sampai tanganmu melakukannya tanpa memberi tahu kepalamu.') },
      { id: 'rekaman', title: 'Seperempat kecepatan', body:
        p('Rekaman percobaan keempat puluh diputar pelan. Kata “rah” diketik, daftar menyusut menjadi tiga nama, Rahmat di urutan kedua. Jempolmu memilihnya, centang muncul. Lalu, sebelum menekan Kirim, jempol itu bergerak ke tanda silang kecil dan menghapus pencarian.',
          'Kamu tidak ingat melakukannya. Itu cuma kebiasaan merapikan, seperti menutup laci. Kamu ulangi dengan sentuhan itu: Agus Salim. Lima kali dicoba, lima kali salah.') +
        fig('Arti “urutan kedua” berubah di tengah jalan', 'Aplikasi mengingat nomor baris. Setelah pencarian dihapus, baris itu diisi orang lain.',
          row(node('Cari “rah”', '3 nama tampil'), arr(), node('Pilih Rahmat', 'Diingat: baris ke-2'), arr(), node('Hapus pencarian', '300 nama tampil', true), arr(), node('Kirim', 'Baris ke-2: Agus Salim'))) +
        p('Sekarang terang pula mengapa pagi tadi semuanya baik-baik saja. Data ujimu hanya lima nama, jadi tidak ada yang perlu dicari, dan tidak ada pencarian yang perlu dihapus. Si ibu punya tiga ratus tamu. Baginya, mencari adalah satu-satunya cara bekerja.',
          'Si ibu juga tidak salah bercerita. Ia memang memilih nama yang benar. Ia hanya tidak menyebut gerakan yang tidak ia sadari, persis seperti kamu.') },
      { id: 'tes', title: 'Merah yang ditunggu', body:
        p('Pembetulannya sepuluh menit: ingat ID tamu, tanda pengenal yang tidak berubah walaupun daftarnya disaring. Kamu menahan diri dan menulis tes lebih dulu. Isinya menirukan jempolmu.') +
        pre(`cari('rah')
pilih('Rahmat')
hapusPencarian()
kirim()
// harus: undangan untuk Rahmat`) +
        p('Tes itu dijalankan sebelum kode lain disentuh. Merah. Untuk pertama kalinya hari itu kegagalan terasa menyenangkan, karena ia membuktikan bahwa tesmu benar-benar menangkap bugnya. Setelah kodenya dibetulkan, hijau.',
          'Pekerjaannya lalu melebar. Cara berpikir “ingat nomor barisnya” ternyata dipakai juga di tombol Hapus dan tombol Tandai Hadir. Masing-masing mendapat tes dan pembetulan. Sepuluh menit tadi berakhir menjadi dua hari.',
          'Tes seperti ini juga menagih perawatan. Ketika tampilan daftar dirombak, ia bisa ikut patah walaupun tidak ada bug, dan seseorang harus merapikannya. Untuk kesalahan yang menyentuh nama tamu, harga itu pantas dibayar.',
          'Ada bagian yang tidak bisa diselesaikan oleh kode. Dua undangan sudah telanjur terkirim. Kamu menelepon si ibu, menjelaskan penyebabnya, dan meminta maaf.') },
      { id: 'separuh', title: 'Separuh pekerjaan yang tidak kelihatan', body:
        p('Mencari langkahnya memakan satu hari. Mengubah kodenya sepuluh menit. Perbandingan ini layak mengubah kebiasaan: selama sebuah bug belum bisa diulang, tahan dulu tanganmu dari kode. Tanpa langkah yang pasti, kamu mengubah sesuatu, bugnya tidak muncul, dan kamu tidak tahu apakah itu berkat perubahanmu.') +
        vs('Dua cara menghabiskan hari yang sama', 'Menebak obatnya', 'Mencari langkahnya',
          ['Kode berubah sejak pagi', 'Kode tidak disentuh sampai sore'], ['“Sepertinya sudah”', '“5 dari 5, lalu 0 dari 5”'], ['Tiket kembali dua bulan lagi', 'Tes berjaga setelah rilis']) +
        p('Tidak semua bug pantas diburu begini. Kalau catatan error sudah menunjuk barisnya, betulkan saja. Kalau akibatnya sekadar ikon yang sesekali berkedip, catat dan kerjakan hal yang lebih penting. Dan kalau bugnya sedang merugikan banyak orang, matikan dulu fiturnya. Perburuan bisa menyusul.') },
      { id: 'bekal', title: 'Bekal untuk perburuanmu', body:
        p('Pertanyaan yang menuntun seluruh perjalanan ini hanya satu: apa saja yang kulakukan, termasuk yang kuanggap tidak penting? Untuk mendalaminya, mulai dari bagian yang paling mirip dengan keadaanmu.') +
        table(['Kalau kamu sering...', 'Mulai dari gagasan'],
          ['Melihat bug sekali lalu kehilangan jejaknya', '1. Percobaan yang berhasil'],
          ['Menutup tiket dengan “tidak bisa ditiru”', '2. “Hilang sendiri”'],
          ['Menyebut sebuah bug “acak”', '3. Urutan'],
          ['Mengikuti laporan tanpa hasil', '4. Sentuhan yang terlewat'],
          ['Bertemu bug lama yang kembali', '5. Menjadi tes'],
          ['Tidak yakin kapan harus berhenti', '6. Separuh selesai']) +
        p('Di kertas penuh garis tadi, kamu menulis satu kata di sebelah garis terakhir: silang. Orang lain mungkin tidak akan mengerti. Tetapi lain kali sebuah bug menolak muncul, kamu tahu harus mulai dari mana. Nyalakan perekam, bekerjalah seperti orang yang sedang terburu-buru, dan perhatikan jempolmu.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w17-38-satu-halaman-untuk-bug-kadang-kadang',
    title: 'Satu Halaman untuk Bug yang Muncul Kadang-Kadang',
    excerpt: 'Ringkasan perburuan undangan yang salah nama: enam gagasan, urutan kerja, dan daftar periksa dari laporan pertama sampai tesnya berjaga.',
    tags: ['Ringkasan', 'Debugging'],
    lead: 'Buka halaman ini ketika seseorang menulis “kadang-kadang salah, tapi pas dicoba normal”. Bacalah sebelum percobaan pertama, sebab beberapa hal hanya bisa disiapkan di awal.',
    sections: [
      { id: 'jejak', title: 'Jejak satu undangan', body:
        p('Laporannya: undangan sampai dengan nama orang lain. Pemicunya: pencarian dihapus setelah tamu dipilih. Penyebabnya: aplikasi mengingat nomor baris, sedangkan isi barisnya sudah berganti. Pembetulannya: ingat ID tamu.') +
        fig('Urutan kerjanya', 'Kotak yang disorot memakan waktu paling lama dan paling jarang dihargai.',
          row(node('Rekam', 'Sebelum mencoba'), arr(), node('Cari langkah', 'Ubah satu hal', true), arr(), node('Pendekkan', 'Buang yang tidak perlu'), arr(), node('Tes merah', 'Lalu betulkan')),
          loop('Tes langsung hijau? Kembali ke rekaman, ada sentuhan yang belum ditiru.')) +
        p('Bayangkan jalan yang satunya. Tiket ditutup dengan “tidak bisa ditiru”, si ibu merasa dianggap ceroboh, dan dua bulan kemudian ada undangan lain yang salah alamat. Bedanya tidak terletak pada kecerdasan, hanya pada satu rekaman yang sempat dinyalakan.',
          'Perhatikan juga apa yang tidak dilakukan sepanjang hari itu. Tidak ada kode yang diubah untuk coba-coba, dan tidak ada yang menyimpulkan bahwa si ibu salah tekan. Dua penahanan diri itu menjaga pencarian tetap bersih.') },
      { id: 'enam', title: 'Enam gagasan dalam enam baris', body:
        table(['Gagasan', 'Yang perlu diingat', 'Kalimat siap pakai'],
          ['Percobaan', 'Banyak ulangan yang sama hanya menguji satu jalan.', '“Kali ini apa yang kuganti?”'],
          ['Hilang sendiri', 'Yang pergi biasanya pemicunya.', '“Penyebabnya belum diketahui. Ini yang sudah dicoba.”'],
          ['Urutan', '“Acak” berarti syaratnya belum ketemu.', '“Apa yang terjadi sebelum langkah ini?”'],
          ['Sentuhan terlewat', 'Ingatan menyimpan tujuan dan melupakan gerakan.', '“Boleh diulang sambil direkam?”'],
          ['Menjadi tes', 'Tes dipercaya setelah pernah gagal.', '“Mau lihat dia merah dulu.”'],
          ['Separuh selesai', 'Obat tanpa langkah adalah tebakan.', '“Sudah bisa kuulang. Pembetulannya besok.”']) },
      { id: 'periksa', title: 'Daftar periksa', body:
        p('Untuk bug yang muncul setiap kali tombol ditekan, lewati bagian pertama. Untuk bug yang sedang merugikan banyak orang, hentikan dulu kerugiannya.') +
        checks('Sebelum menyentuh kode',
          'Perekam layar menyala, dan jamnya bisa dicocokkan dengan catatan server.',
          'Jumlah data uji mirip dengan milik pelapor.',
          'Setiap percobaan mengubah satu hal dan hasilnya ditulis.',
          'Tindakan pembatalan ikut dicoba: hapus, kembali, putar layar.',
          'Bugnya muncul berkali-kali dengan langkah itu, dan hilang tanpanya.',
          'Langkahnya sudah dipendekkan sampai tidak ada yang bisa dibuang.') +
        checks('Sebelum menutup tiket',
          'Ada tes yang pernah merah karena bug ini.',
          'Pola yang sama sudah dicari di tempat lain.',
          'Data yang telanjur salah sudah diperiksa.',
          'Orang yang dirugikan sudah mendapat penjelasan.',
          'Kalau belum ketemu: yang sudah dicoba dan syarat membuka lagi tertulis.') },
      { id: 'ukur', title: 'Di mana kamu biasanya berhenti?', body:
        p('Ingat bug terakhir yang muncul kadang-kadang, lalu cari kalimat yang paling dekat.') +
        ul(`${b('“Aku mencoba berkali-kali dan normal terus.”')} Periksa apakah yang kamu ulang selalu langkah yang sama. Mulailah menulis apa yang diganti di setiap percobaan.`,
          `${b('“Aku tahu gejalanya, tetapi tidak bisa memunculkannya.”')} Kamu mungkin kekurangan rekaman atau data yang cukup besar. Keduanya lebih murah daripada sehari menebak.`,
          `${b('“Sudah kubetulkan, lalu kembali.”')} Tanyakan apakah kamu pernah melihatnya gagal di bawah kendalimu. Kalau belum, pembetulan itu belum pernah diuji.`,
          `${b('“Ketemu dan ada tesnya.”')} Bagus. Langkah berikutnya adalah mencari saudaranya, terutama di tombol yang akibatnya tidak bisa dibatalkan.`,
          `${b('“Kutinggalkan.”')} Boleh saja, asalkan ada alasan dan syarat untuk membukanya lagi. Tambahkan sekarang kalau belum ada.`) },
      { id: 'langkah', title: 'Satu langkah saja', body:
        p('Pilih satu halaman yang punya daftar dan kotak pencarian. Nyalakan perekam. Cari sebuah nama, pilih, hapus pencariannya, lalu lanjutkan ke tombol berikutnya. Lihat siapa yang diproses.') +
        ol('Kalau orangnya masih sama, ganti urutan daftar dan coba sekali lagi.',
          'Kalau orangnya berubah, kamu baru saja menemukan bug sebelum ada yang mengirim undangan ke orang yang salah.') +
        p(`Setelah itu simpan satu kebiasaan: rekam dulu, baru coba. Rekaman yang tidak berisi apa-apa bisa dihapus dalam sedetik. Rekaman yang berisi bug bisa menghemat satu hari, dan nama filenya boleh sependek ${c('silang.mp4')}.`,
          'Tidak semua perburuan akan berakhir manis. Sebagian pemicu bersembunyi di jaringan, di jam tertentu, atau di tangan orang yang tidak pernah melapor. Tetapi setiap kemungkinan yang kamu coret dan tulis membuat perburuan berikutnya dimulai dari tempat yang lebih dekat.',
          'Kalau kamu bekerja bersama orang lain, tempelkan daftar periksa tadi di tempat tiket dibuat. Pelapor yang tahu bahwa rekaman dan jam kejadian akan dibutuhkan sering sudah menyertakannya sejak pesan pertama.') },
    ],
  },
];
