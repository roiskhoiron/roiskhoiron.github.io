import { p, ul, ol, b, c, quote, pre, table, vs, checks, story, chat, receipt, anatomy, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w46-prolog-museum-di-atas-pantai',
    title: 'Museum 12 Km di Atas Pantai 3 Km',
    excerpt: 'Sepuluh komentar, satu bug sungguhan, dan rekan baru yang mendadak berhenti bertanya. Prolog tentang belajar menjadi reviewer yang menolong.',
    tags: ['Code review', 'Kerja tim'],
    lead: 'Menulis kode punya banyak pelajaran, kursus, dan contoh. Memeriksa kode orang lain biasanya dimulai dengan satu notifikasi dan tanpa petunjuk apa pun.',
    sections: [
      { id: 'notif', title: 'Namamu di kolom yang lain', body:
        p('Selama setahun kamu bekerja di aplikasi peta wisata, dan selama itu pula kamu berada di sisi yang sama: mengirim kode, lalu menunggu. Hari ini notifikasinya terbalik. Rekan yang baru sebulan bergabung meminta kamu memeriksa perubahannya.',
          'Fiturnya daftar “Terdekat dari sini”, berisi air terjun, pantai, dan museum yang diurutkan menurut jarak. Sekitar seratus baris. Di keterangannya ia menulis, “Mohon masukannya, ini fitur pertamaku.”',
          'Kamu menegakkan punggung. Kamu menggulir dari atas ke bawah. Empat menit kemudian kamu sampai di baris terakhir dan tidak menemukan apa-apa. Tombol Setujui menunggu di pojok layar. Seharusnya ini kabar baik, tetapi kamu kembali ke baris pertama dan mulai mencari.',
          'Kegelisahan itu masuk akal. Kamu baru saja membaca, dan membaca memang bisa selesai dalam empat menit. Memeriksa adalah pekerjaan lain, dan kamu belum memulainya.') +
        story('Perjalanan di kursi reviewer', 'Setiap titik adalah satu gagasan. Angkanya sama dengan urutan artikel lanjutannya.',
          { at: '1', title: 'Permintaan pertama', text: 'Membaca selesai, memeriksa belum dimulai.' },
          { at: '2', title: '“Harus menemukan sesuatu”', text: 'Sembilan komentar, tidak satu pun tentang pengguna.', mood: 'down' },
          { at: '3', title: 'Benar tetapi menyakiti', text: 'Bug sungguhan disampaikan dengan kalimat yang salah.', mood: 'down' },
          { at: '4', title: 'Dua puluh komentar dulu', text: 'Review lama milikmu menunjukkan bedanya.', tag: 'titik balik' },
          { at: '5', title: 'Wajib, saran, tanya', text: 'Sepuluh komentar ditimbang ulang.', mood: 'up' },
          { at: '6', title: 'Rumus tiga bagian', text: 'Apa yang terjadi, kapan, dan satu usul.', mood: 'up' }) },
      { id: 'sembilan', title: 'Sembilan bukti bahwa kamu membaca', body:
        p('Ada anggapan yang jarang diucapkan: reviewer yang baik pasti menemukan kesalahan. Kalau kamu langsung menyetujui, orang akan mengira kamu tidak membaca, atau tidak mengerti.',
          `Jadi kamu mencari. Nama ${c('daftarTempat')} menurutmu lebih enak ${c('tempatTerdekat')}. Satu baris bisa dipendekkan. Ada baris kosong yang tidak perlu. Setengah jam kemudian jumlahnya sembilan, dan angka itu terlihat bertanggung jawab.`) +
        receipt('Isi sembilan komentar', 'Kalau jujur pada setiap barisnya, alasannya hampir selalu “aku biasanya begini”.', 'Belum satu kali pun aplikasinya dibuka',
          ['Soal nama', 'Selera'], ['Soal panjang baris', 'Selera'], ['Soal baris kosong', 'Selera'], ['Minta dipendekkan di baris 20', 'Berlawanan dengan baris 47'], ['Minta dijabarkan di baris 47', 'Berlawanan dengan baris 20']) +
        p('Tidak ada niat buruk di sini. Sebagian komentar ditulis untuk kodenya, dan sebagian lagi ditulis untuk membuktikan bahwa kamu pantas duduk di kolom itu. Memisahkan keduanya adalah pelajaran pertama seorang reviewer, dan yang paling jarang dibicarakan.',
          'Penyaringnya sederhana. Sambung setiap komentar dengan kata “karena”, lalu lihat ujungnya. Kalau di sana ada pengguna, data, atau orang yang akan merawat kode itu, simpan. Kalau yang ada hanya kebiasaanmu, lepaskan.') },
      { id: 'jalan', title: 'Lalu kamu membukanya di ponsel', body:
        p('Sebelum mengirim, akhirnya kamu menjalankan aplikasinya. Di urutan teratas muncul museum berjarak 12 km. Di bawahnya, pantai berjarak 3 km.',
          'Penyebabnya ada di baris 58. Jarak sudah diubah menjadi teks sebelum diurutkan, dan teks dibandingkan huruf demi huruf.') +
        pre("['3 km', '12 km'].sort()   // ['12 km', '3 km']\n[3000, 12000].sort((a, b) => a - b)   // [3000, 12000]") +
        p('Angka 1 datang sebelum angka 3, jadi “12 km” menang. Setiap jarak di layar benar. Yang keliru hanyalah urutannya, padahal urutan itulah satu-satunya janji fitur ini.',
          'Setengah jam membaca tidak menemukannya. Setengah menit memakai menemukannya. Mata mengikuti maksud yang tertulis di nama fungsi, sedangkan ponsel hanya menjalankan apa yang benar-benar diperintahkan.') },
      { id: 'sakit', title: 'Temuan yang benar, hari berikutnya yang sepi', body:
        p('Kamu bersemangat. Ini temuan sungguhan. Kamu mengetik, “Ini jelas salah. Masa jarak diurutkan sebagai teks?” lalu mengirim kesepuluh komentar sekaligus.') +
        chat('Sesudah sepuluh komentar', 'Tidak ada yang marah. Tidak ada yang bertanya juga.',
          { who: 'Rekan', text: 'Baik. Aku ubah semuanya.' },
          { who: 'Pemimpin rapat', text: 'Pagi. Ada kesulitan?' },
          { who: 'Rekan', text: 'Tidak ada.' }) +
        p('Ia memang mengubah semuanya. Dua bagian yang tadinya rapi menjadi berantakan karena menuruti komentar yang saling bertentangan. Pengurutannya disentuh paling akhir, dan belum sembuh. Sejak itu ia tidak bertanya apa pun kepadamu.',
          'Isi komentarmu tentang baris 58 benar sepenuhnya. Hasilnya tetap buruk. Artinya, benar hanyalah syarat pertama. Komentar masih harus bisa dipakai, dan orang yang menerimanya masih harus mau kembali.',
          'Kata “masa” di tengah kalimat itu tidak menambah keterangan tentang jarak atau urutan. Ia hanya memberi tahu bahwa kamu heran, dan orang yang baru sebulan bekerja akan membawa pulang keherananmu itu.') },
      { id: 'dulu', title: 'Review yang pernah menolongmu', body:
        p('Malam itu kamu mencari review pertamamu sendiri. Tidak sulit ditemukan: setahun lalu, fitur simpan tempat favorit, dua puluh komentar. Perutmu masih ingat. Kamu dulu sampai menghitung sisa masa percobaan di kalender.',
          'Sebagian besar sudah kamu lupakan. Satu masih kamu pakai sampai sekarang:') +
        anatomy('Komentar yang bertahan setahun', 'Tidak ada kata “jelas”, tidak ada kata “masa”.',
          ['Kalau tombol favorit ditekan saat sinyal hilang,', 'Keadaan yang bisa kamu coba sendiri.'],
          ['hatinya merah tapi datanya tidak tersimpan.', 'Akibat yang terlihat.'],
          ['Mungkin bisa ditandai dulu sebagai “menunggu”?', 'Satu usul, dan masih boleh dibantah.']) +
        p('Kamu meletakkannya di samping komentarmu untuk rekan baru. Yang satu memberi sesuatu untuk dicoba. Yang lain hanya menyampaikan bahwa ia seharusnya sudah tahu. Setahun lalu kamu juga belum tahu. Begitu menguasai sesuatu, orang cepat sekali lupa bagaimana rasanya belum bisa.',
          'Karena itu review lama layak disimpan. Ia mengingat untukmu.') },
      { id: 'ulang', title: '“Boleh kuulang?”', body:
        p('Paginya kamu menghampiri mejanya dan mengaku komentarmu berantakan. Ia mengangguk, agak terkejut. Lalu kamu memberi setiap komentar satu kata di depan: wajib untuk yang harus beres, saran untuk yang boleh ditolak, tanya untuk yang memang ingin kamu ketahui.') +
        vs('Sepuluh komentar sesudah ditimbang', 'Kemarin', 'Hari ini',
          ['10 komentar, bobotnya sama', '1 wajib, 3 saran, 2 tanya'],
          ['Selera ikut terkirim', '4 komentar dihapus'],
          ['“Baik, aku ubah semuanya”', '“Dua saran kutolak, alasannya...”'],
          ['Bug disentuh paling akhir', 'Bug beres dalam dua puluh menit']) +
        p('Cara ini ada harganya. Review yang biasanya setengah jam menjadi hampir satu jam, karena setiap komentar harus ditimbang. Kamu harus meminta maaf kepada orang yang lebih baru. Dan nama yang tidak kamu sukai itu tetap ada di sana, melambaikan tangan setiap kali kamu lewat.',
          'Imbalannya datang lewat hal kecil. Untuk pertama kalinya rekanmu menulis balasan yang lebih panjang daripada “baik”.') },
      { id: 'rumus', title: 'Yang kamu simpan di catatan', body:
        p('Dari komentar lama itu kamu meminjam satu rumus: ' + b('apa yang terjadi, kapan terjadinya, dan satu usul') + '. Komentar untuk baris 58 sekarang berbunyi seperti ini:') +
        quote('“Wajib: kalau ada tempat berjarak 12 km dan 3 km, yang 12 km muncul lebih dulu, karena jaraknya diurutkan sebagai teks. Mungkin urutkan angka meternya dulu, baru diubah menjadi teks saat ditampilkan?”') +
        p('Kalimatnya lebih panjang daripada versi pertama, dan tidak satu kata pun membicarakan penerimanya. Untuk salah ketik, rumus ini berlebihan. Saat aplikasi sedang mati, ia terlalu lambat, jadi telepon saja orangnya.') +
        fig('Urutan yang kamu bawa pulang', 'Kotak pertama yang paling sering dilewati. Tanpa itu, tiga kotak berikutnya bekerja dengan dugaan.',
          row(node('Jalankan', 'Sebelum berkomentar', true), arr(), node('Timbang', 'Wajib, saran, tanya'), arr(), node('Buang', 'Yang cuma selera'), arr(), node('Tulis', 'Apa, kapan, usul'))) },
      { id: 'peta', title: 'Pilih pintu masukmu', body:
        table(['Kalau kamu sedang...', 'Mulai dari gagasan'],
          ['Gugup menerima permintaan review pertama', '1. Permintaan pertama'],
          ['Merasa harus menulis sesuatu', '2. Harus menemukan sesuatu'],
          ['Benar, tetapi rekanmu menjauh', '3. Benar tetapi menyakiti'],
          ['Heran orang lain tidak langsung mengerti', '4. Dua puluh komentar dulu'],
          ['Melihat selera dikerjakan seperti perintah', '5. Wajib, saran, tanya'],
          ['Sering ditanya “maksudnya gimana?”', '6. Rumus tiga bagian']) +
        p('Sebulan kemudian giliranmu yang mengirim kode, dan rekan itu yang memeriksa. Notifikasinya muncul, kamu menarik napas, lalu membukanya. Komentar pertamanya diawali satu kata: “Tanya.”') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w46-38-satu-halaman-untuk-kursi-reviewer',
    title: 'Satu Halaman untuk Kursi Reviewer',
    excerpt: 'Buka ini saat namamu muncul di kolom reviewer: urutan kerja, enam gagasan beserta kalimatnya, dan daftar periksa sebelum menyetujui atau mengirim.',
    tags: ['Ringkasan', 'Code review'],
    lead: 'Ada satu permintaan review yang menunggumu. Halaman ini cukup dibaca sekali sebelum mulai, dan sekali lagi sebelum menekan Kirim.',
    sections: [
      { id: 'urut', title: 'Dari notifikasi sampai keputusan', body:
        ol('Baca keterangannya. Ucapkan dengan kalimatmu sendiri: siapa bisa melakukan apa setelah ini?',
          'Jalankan. Satu kasus biasa, lalu dua yang aneh, misalnya data kosong dan sinyal hilang.',
          'Baru baca kodenya, dengan pertanyaan yang muncul dari percobaan tadi.',
          'Kumpulkan catatan mentah di luar kolom komentar.',
          'Timbang satu per satu, buang yang cuma selera, lalu tulis sisanya.',
          'Setujui atau kembalikan, dan sebutkan apa yang sudah kamu coba.') +
        p('Kalau waktumu sempit, pertahankan langkah kedua. Satu kali membuka fiturnya di ponsel lebih banyak gunanya daripada membaca seratus baris untuk ketiga kalinya.',
          'Beri tahu juga penulisnya kapan kamu akan selesai, walaupun jawabannya “besok siang”. Menunggu tanpa kabar terasa lebih panjang daripada menunggu dengan jam.') },
      { id: 'enam', title: 'Enam gagasan dan kalimatnya', body:
        table(['Gagasan', 'Yang diingat', 'Kalimat siap pakai'],
          ['Permintaan pertama', 'Membaca belum sama dengan memeriksa.', '“Bagian mana yang paling kamu ragukan?”'],
          ['Harus menemukan', 'Jumlah komentar tidak mengukur apa pun.', '“Sudah kucoba tiga kasus, semuanya jalan. Setuju.”'],
          ['Benar tapi menyakiti', 'Benar itu syarat, menolong itu tujuan.', '“Aku lihat ini waktu mencoba di ponsel.”'],
          ['Ingatan orang baru', 'Kamu juga pernah belum tahu.', '“Aku dulu kena ini juga.” (kalau memang pernah)'],
          ['Tiga label', 'Bobot harus tertulis.', '“Saran: ... Boleh ditolak.”'],
          ['Tiga bagian', 'Apa, kapan, satu usul.', '“Kalau [keadaan], yang terjadi [hasil]. Mungkin [usul]?”']) +
        p('Kalimat pada baris kedua layak dilatih. Banyak reviewer baru mengira persetujuan tanpa temuan harus disampaikan sambil meminta maaf. Sebutkan apa yang sudah dicoba, dan persetujuan itu punya isi.',
          'Baris keempat punya syarat di dalam kurungnya. Orang bisa merasakan cerita yang dibuat-buat, jadi ucapkan hanya kalau memang terjadi. Kalau tidak pernah, cukup jelaskan masalahnya tanpa menyebut bahwa itu mudah.') },
      { id: 'periksa', title: 'Daftar periksa', body:
        checks('Sebelum mengirim komentar',
          'Aku sudah menjalankan perubahannya sendiri.',
          'Setiap komentar bisa dilanjutkan dengan “karena” yang menyebut orang, data, atau kesepakatan.',
          'Yang wajib terlihat di urutan paling atas atau di ringkasan.',
          'Tidak ada dua komentar yang saling bertentangan.',
          'Kata seperti “jelas”, “masa”, dan “tinggal” sudah kubuang.',
          'Ada satu hal yang bekerja dengan baik, dan kusebutkan.') +
        checks('Sesudah penerimanya membalas',
          'Penolakan atas saranku kuterima tanpa menagih.',
          'Balasan “baik, semuanya” kubaca sebagai tanda untuk bertanya.',
          'Kalau komentarku ternyata keliru, kutarik di utas yang sama.') },
      { id: 'tanda', title: 'Apa kata utasmu', body:
        p('Kamu bisa menilai review-mu sendiri dari bentuk percakapannya. Buka utas terakhirmu dan cari yang paling mirip.') +
        vs('Membaca utas yang sudah selesai', 'Kalau yang terlihat', 'Mungkin artinya',
          ['Semua dituruti tanpa kata', 'Bobotnya tidak terbaca, atau ia sungkan'],
          ['Banyak “maksudnya?”', 'Keadaan pemicunya belum kamu tulis'],
          ['Ada saran yang ditolak dengan alasan', 'Ia merasa aman, pertahankan'],
          ['Ia bertanya balik tentang caramu', 'Kamu menjadi tempat belajar']) +
        p('Satu utas belum cukup untuk menyimpulkan apa pun tentang dirimu. Lihat tiga atau empat, dengan orang yang berbeda. Kalau polanya hanya muncul pada satu orang, mulai dari percakapan dengannya.',
          'Tanyakan apa yang membuat komentarmu mudah atau sulit dikerjakan. Ia satu-satunya orang yang melihat tulisanmu dari sisi itu.') },
      { id: 'batas', title: 'Yang tidak bisa dijanjikan', body:
        ul(b('Bug tetap bisa lolos.') + ' Review adalah satu jaring di antara beberapa. Test dan pemantauan sesudah rilis punya tugasnya sendiri.',
          b('Kamu tidak harus mengerti semuanya.') + ' Tulis bagian yang belum kamu pahami, dan minta orang kedua untuk urusan pembayaran, hak akses, atau penghapusan data.',
          b('Ramah tidak berarti mengiyakan.') + ' Masalah yang merugikan pengguna tetap wajib, siapa pun yang menulis kodenya.') +
        p('Saat keadaan genting, semua urutan di halaman ini boleh dilipat menjadi satu: hubungi orangnya, buka kodenya bersama, dan catat hasilnya sesudah layanan pulih.',
          'Selain keadaan seperti itu, jangan biarkan kata “cepat” menghapus langkah mencoba. Permintaan yang mendesak justru sering datang bersama perubahan yang belum sempat dicoba oleh siapa pun, termasuk oleh penulisnya. Dua menit dengan ponsel di tangan masih muat di hari yang paling sibuk.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Pilih satu dari tiga pekerjaan ini, sesuai dengan keadaanmu hari ini.') +
        ul('Ada review yang menunggu: buka fiturnya sekarang, sebelum membuka daftar barisnya.',
          'Ada review yang sudah terkirim dan mengganjal: hampiri orangnya dengan “boleh kuulang?”',
          'Tidak ada review sama sekali: tawarkan diri kepada rekan yang permintaannya sudah lama menggantung.') +
        p('Pilihan ketiga sering disambut dengan wajah lega. Di hampir setiap tim ada seseorang yang sejak kemarin memuat ulang halaman review-nya, berharap ada yang sudah membaca. Kamu pasti masih ingat bagaimana rasanya.') },
    ],
  },
];
