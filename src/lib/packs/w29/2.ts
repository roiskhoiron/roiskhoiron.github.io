import { p, ul, ol, b, quote, table, vs, checks, story, chat, receipt, quad, screens, fig, node, arr, row, pair } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w29-07-biarkan-saja-selama-jalan',
    title: '“Biarkan Saja Selama Jalan” dan Siapa yang Membayarnya',
    excerpt: 'Nasihat ini sering masuk akal, dan sering berhenti terlalu cepat. Periksa siapa yang menanggung pekerjaannya ketika kode sengaja tidak disentuh.',
    tags: ['Pengambilan keputusan', 'Kode lama'],
    lead: 'Tidak ada yang lebih menenangkan daripada menutup tiket dengan catatan “tidak ada perubahan kode”. Risikonya nol, setidaknya di layar tempat kamu menulisnya.',
    sections: [
      { id: 'nasihat', title: 'Nasihatnya tidak bodoh', body:
        p('Sebuah gedung parkir memakai sistem tarif yang sudah bertahun-tahun stabil. Ada tarif motor, ada tarif mobil. Lalu pengelola membuka area sepeda listrik dengan tarif sendiri. Permintaannya: tambahkan satu jenis kendaraan.',
          '“Biarkan saja selama jalan,” kata orang yang paling lama di tim. Ia punya alasan. Kalau gerbang macet lima belas menit di jam pulang, antreannya sampai ke jalan raya. Sistem itu sudah melewati ribuan sore tanpa masalah. Mempertaruhkannya demi beberapa sepeda terasa berlebihan.',
          'Maka dicari jalan memutar. Petugas mencatat sepeda listrik di buku, menerima uangnya langsung, lalu menyerahkan rekap ke kasir. Murah, cepat, dan kodenya aman. Semua orang mengangguk.') },
      { id: 'hitungan', title: 'Hitungan yang berhenti di pintu kode', body:
        p('Di tiket tertulis “risiko rendah”. Kalimat itu benar kalau yang dihitung hanya kemungkinan program rusak. Begitu hitungannya diperluas sampai ke gerbang, gambarnya berubah.') +
        receipt('Struk untuk “tidak ada perubahan kode”', 'Contoh perhitungan. Yang membayar tidak hadir ketika keputusan dibuat.', 'Dibayar petugas gerbang, tiap hari',
          ['Menulis nomor dan jam masuk', 'beberapa menit per sepeda'],
          ['Menghitung tarif di kepala', 'rawan keliru saat ramai'],
          ['Rekap sore ke kasir', 'dua puluh menit'],
          ['Buku yang hilang atau basah', 'uangnya tidak bisa dicocokkan']) +
        p('Tidak ada pos yang besar. Itulah yang membuatnya lolos. Masing-masing terasa seperti hal kecil yang “masih bisa diakali”, dan orang yang mengakalinya jarang ditanya.') },
      { id: 'sementara', title: 'Kata “sementara” yang tidak punya ujung', body:
        p('Petugas itu mungkin bertanya, “Sampai kapan?” Jawaban jujurnya sering tidak ada. Sementara berarti sampai seseorang ingat, dan tidak ada yang ditugaskan untuk mengingat.',
          'Semakin lama jalan memutar dipakai, semakin ia terlihat seperti cara kerja resmi. Petugas baru diajari memakai buku. Formulirnya dirapikan. Seseorang membuatkan kolom khusus di lembar kerja. Setahun kemudian buku itu sudah menjadi bagian dari sistem, hanya saja bagian yang tidak pernah dicadangkan dan tidak bisa dicari.') +
        fig('Beban yang berpindah tempat', 'Kotak yang disorot tidak muncul di papan tugas tim.',
          row(pair(node('Kode tarif', 'Tidak berubah'), node('Risiko teknis', 'Tetap rendah')), arr('dialihkan'), pair(node('Buku di gerbang', 'Muncul baru', true), node('Risiko kerja', 'Salah hitung, hilang, lelah')))) },
      { id: 'adil', title: 'Cara memutuskan yang lebih adil', body:
        p('Tujuannya tetap terbuka: hasil akhirnya boleh saja “biarkan”. Yang diperbaiki adalah bahan pertimbangannya.') +
        ol(`${b('Tulis dua harga berdampingan.')} Harga mengubah dan harga tidak mengubah. Kolom kedua tidak boleh kosong.`,
          `${b('Tanyakan kolom kedua kepada orangnya.')} Petugas gerbang bisa menjawab dalam satu menit apa yang kamu tebak selama sejam.`,
          `${b('Cari pilihan di tengah.')} Mungkin sepeda listrik bisa dicatat lewat halaman kecil yang terpisah dari gerbang, sehingga jalur mobil tidak tersentuh.`,
          `${b('Beri keputusan itu masa berlaku.')} Misalnya sampai jumlah sepeda melewati angka tertentu, atau sampai akhir triwulan.`) +
        p('Langkah ketiga sering terlewat karena percakapannya terlanjur berbentuk dua pilihan, sentuh atau jangan. Padahal rasa takut kita biasanya tertuju ke satu titik, dan masih banyak tempat di sekitarnya yang bisa dikerjakan dengan aman.') },
      { id: 'bicara', title: 'Menyampaikannya kepada yang berpengalaman', body:
        p('Membantah “biarkan saja” dengan “tapi kodenya jelek” hampir pasti gagal. Orang yang menasihatimu sedang menjaga gerbang, dan alasanmu terdengar seperti selera. Mulailah dari hal yang ia pedulikan:') +
        quote('“Setuju, gerbang jangan sampai macet. Sekarang ada pekerjaan sekitar dua puluh menit tiap sore yang ditanggung petugas, dan uangnya tidak bisa dicocokkan. Boleh aku cari cara yang tidak menyentuh jalur mobil, lalu kita bandingkan?”') +
        p('Kamu mengakui risikonya, menyebut harga yang belum masuk hitungan, dan meminta izin untuk langkah kecil. Permintaan seperti itu jauh lebih mudah disetujui daripada permintaan untuk “membenahi sistem tarif”.') },
      { id: 'tepat', title: 'Saat membiarkan memang pilihan terbaik', body:
        p('Kalau area sepeda itu uji coba selama sebulan, buku catatan adalah jawaban yang cerdas. Kalau seluruh sistem gerbang akan diganti dalam waktu dekat, energi lebih baik dipakai untuk memastikan jenis sepeda ada di sistem pengganti. Kalau yang meminta hanya ingin rapi dan tidak ada orang yang bekerja lebih berat, kode yang tenang boleh terus tidur.',
          'Yang membedakan ketiganya dari kelalaian hanya satu hal: seseorang sudah melihat harganya, menyebutnya dengan jelas, lalu memilih. “Biarkan saja” yang diucapkan setelah melihat adalah keputusan. Yang diucapkan tanpa menoleh dari layar baru kebiasaan.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w29-08-benda-aneh-di-meja-pengguna',
    title: 'Benda Aneh di Meja Pengguna yang Belum Pernah Kamu Lihat',
    excerpt: 'Kamu mampir untuk urusan lain dan menemukan buku, kardus, atau kertas tempel yang lahir dari keputusanmu dulu. Begini menanggapinya di tempat.',
    tags: ['Pengguna', 'Riset lapangan'],
    lead: 'Kamu datang ke gerai laundry hanya untuk mengganti kabel printer. Di sebelah komputer ada buku tulis tebal dengan sampul terkelupas, dan judulnya nama fitur yang dulu kamu tunda.',
    sections: [
      { id: 'momen', title: 'Pertanyaan yang keluar begitu saja', body:
        p('Beberapa bulan sebelumnya, pemilik gerai meminta agar satu pelanggan bisa menitip dua jenis cucian dalam satu nota. Kodenya tua dan membuatmu ragu, jadi permintaan itu ditutup dengan catatan “sementara dicatat manual”. Lalu kamu sibuk dengan hal lain.') +
        chat('Di depan meja penerimaan', 'Nada petugasnya biasa saja. Itu yang paling mengganggu.',
          { who: 'Kamu', text: 'Ini buku apa, Kak?', me: true },
          { who: 'Petugas', text: 'Oh, nota yang campur. Kan aplikasinya belum bisa.' },
          { who: 'Kamu', text: 'Setiap hari ditulis?', me: true },
          { who: 'Petugas', text: 'Iya. Malamnya disalin ke laporan. Sudah biasa kok.' }) +
        p('Tidak ada keluhan di sana. Kalimat “sudah biasa” menutup percakapan dengan sopan, dan kamu bisa saja lega mendengarnya. Tahan dulu.') },
      { id: 'terjadi', title: 'Apa yang sedang kamu lihat', body:
        p('Buku itu adalah bagian dari aplikasimu yang ditulis dengan tangan. Ia punya kolom, aturan, bahkan pengecualian. Petugas sudah merancangnya sendiri karena pekerjaannya tetap harus selesai malam itu.',
          'Kamu juga sedang melihat keputusan lamamu dari sisi seberang. Di layarmu keputusan itu berupa satu tiket yang tertutup. Di meja ini bentuknya kertas, tinta, dan waktu pulang yang mundur. Dua-duanya keputusan yang sama.') },
      { id: 'reaksi', title: 'Tiga reaksi yang sebaiknya ditahan', body:
        ul(`${b('Membela diri.')} “Dulu memang belum bisa karena kodenya rumit.” Petugas tidak bertanya soal itu, dan sekarang ia merasa harus menenangkanmu.`,
          `${b('Berjanji di tempat.')} “Besok kubetulkan!” Kamu belum tahu ukurannya. Janji yang meleset akan lebih menyakitkan daripada buku itu sendiri.`,
          `${b('Menghapus caranya.')} “Jangan pakai buku lagi, ya.” Selama belum ada pengganti, buku itu satu-satunya yang menjaga cucian tidak tertukar.`) +
        p('Ketiganya muncul dari niat baik, atau dari rasa bersalah yang ingin cepat reda. Rasa bersalahmu bisa menunggu sampai di jalan pulang. Di meja ini, yang berguna adalah rasa ingin tahu.') },
      { id: 'sepuluh', title: 'Sepuluh menit di depan buku itu', body:
        p('Minta izin untuk melihat, lalu minta satu contoh diperagakan. Cara orang mengerjakan sesuatu selalu lebih kaya daripada cara ia menjelaskannya.') +
        story('Urutan yang membantu', 'Menitnya contoh. Kalau ada pelanggan datang, mundur dan tunggu.',
          { at: 'Menit 0–2', title: 'Minta izin', text: '“Boleh aku lihat cara pakainya? Aku ingin paham.”' },
          { at: 'Menit 2–5', title: 'Lihat satu nota', text: 'Dari cucian diterima sampai disalin ke laporan.' },
          { at: 'Menit 5–7', title: 'Tanya bagian terberat', text: '“Yang paling sering bikin repot yang mana?”', tag: 'sering mengejutkan' },
          { at: 'Menit 7–8', title: 'Tanya waktunya', text: 'Biarkan ia menyebut angkanya sendiri.' },
          { at: 'Menit 8–10', title: 'Sebut langkahmu', text: 'Apa yang akan kamu lakukan dan kapan ia mendengar kabar.', mood: 'up' }) +
        p('Jawaban di menit kelima sering meleset dari dugaanmu. Kamu mengira menulislah yang berat. Bisa jadi yang membuat ia pulang telat adalah mencari nota lama ketika pelanggan lupa membawa bukti. Itu masalah pencarian, dan mungkin jauh lebih mudah dibantu.') },
      { id: 'kabar', title: 'Kabar yang bisa dipegang', body:
        p('Sebelum pergi, tinggalkan sesuatu yang lebih jelas daripada “nanti kuusahakan”:') +
        quote('“Terima kasih sudah ditunjukkan. Aku baru tahu ini memakan waktu setiap malam. Besok aku bawa ke tim, dan hari Jumat kukabari apakah bisa dikerjakan bulan ini atau belum. Bukunya tetap dipakai dulu, ya.”') +
        p('Lalu catat di hari yang sama, selagi ingatanmu segar: apa yang diperagakan, berapa lama menurut petugas, dan bagian mana yang paling merepotkan. Kalau ia mengizinkan, sertakan foto halaman bukunya dengan nama pelanggan ditutup.',
          'Buka kembali tiket lama dan tempelkan temuan itu di sana. Tiket yang ditutup dengan “risiko rendah” perlu tahu apa yang terjadi sesudahnya.') },
      { id: 'sebelum', title: 'Supaya tidak ketemu secara kebetulan', body:
        p('Yang paling mengganggu dari situasi ini adalah kabel printernya. Kalau kabelnya tidak rusak, kamu tidak akan pernah melihat buku itu. Jadi setelah reda, tanyakan pada dirimu: keputusan “sementara manual” mana lagi yang belum pernah kutengok?',
          'Mungkin ada dua atau tiga. Kunjungi satu, atau minta foto mejanya kalau jauh. Tidak semua akan berujung pekerjaan. Ada catatan tangan yang memang disukai pemakainya karena lebih cepat daripada layar mana pun, dan itu temuan yang sah juga. Kamu hanya perlu tahu yang mana.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w29-09-tidak-mengubah-juga-keputusan',
    title: 'Tidak Mengubah Kode Juga Sebuah Keputusan',
    excerpt: 'Memilih diam terasa netral karena tidak menghasilkan commit. Padahal risikonya berpindah ke orang lain, dan layak dicatat seperti keputusan biasa.',
    tags: ['Pengambilan keputusan', 'Manajemen risiko'],
    lead: 'Setiap commit punya penulis, tanggal, dan alasan. Keputusan untuk tidak membuat commit tidak punya ketiganya, walaupun akibatnya bisa sama nyatanya.',
    sections: [
      { id: 'prinsip', title: 'Risiko yang pindah alamat', body:
        p('Ada sebuah kebiasaan berpikir yang halus: perubahan membawa risiko, jadi tanpa perubahan tidak ada risiko. Bagian pertamanya benar. Bagian kedua diam-diam mengganti pertanyaannya. Ia hanya menghitung risiko yang bisa disebabkan olehmu.',
          `Prinsip yang lebih lengkap: ${b('ketika kamu memilih tidak menyentuh kode, risikonya tetap ada dan dipegang oleh orang lain.')} Biasanya orang yang harus bekerja memutar, dan biasanya tanpa diberi tahu bahwa ia baru saja menerimanya.`) },
      { id: 'contoh', title: 'Contoh: rapor yang menunggu', body:
        p('Sebuah sekolah memakai aplikasi rapor. Kurikulum menambah satu jenis nilai proyek, dan aplikasinya belum mengenal jenis itu. Tim memutuskan menunda karena musim ujian sudah dekat dan bagian perhitungan nilai jarang disentuh. Keputusan yang wajar.',
          'Yang tidak tercatat adalah kelanjutannya. Wali kelas mengisi nilai proyek di lembar kerja, mencetaknya terpisah, lalu menjepitkannya ke rapor. Kalau ada yang tertukar, yang menjelaskan kepada orang tua adalah wali kelas.') +
        table(['Yang ditanya', 'Kalau diubah', 'Kalau dibiarkan'],
          ['Apa yang bisa salah?', 'Nilai lain ikut terhitung keliru', 'Lembar proyek tertukar atau hilang'],
          ['Siapa yang menanggung?', 'Tim aplikasi', 'Wali kelas'],
          ['Kapan ketahuan?', 'Saat pengujian atau hari pertama', 'Saat orang tua membuka rapor'],
          ['Ada catatannya?', 'Ya, di riwayat kode', 'Biasanya tidak']) +
        p('Lihat kolom ketiga. Risikonya punya bentuk, pemilik, dan waktu, persis seperti kolom kedua. Ia hanya tidak punya tempat di alat yang kita pakai sehari-hari.') },
      { id: 'mengapa', title: 'Mengapa diam terasa bersih', body:
        p('Kerusakan akibat tindakan mudah ditelusuri ke satu orang pada satu jam. Kerugian akibat tidak bertindak menyebar tipis pada banyak hari. Kita cenderung lebih menyesali yang pertama, walau jumlah kerugiannya bisa jadi lebih kecil.',
          'Alat kerja memperkuat kecenderungan ini. Papan tugas menampilkan apa yang dikerjakan. Laporan gangguan menampilkan apa yang rusak. Tidak ada grafik untuk “pekerjaan yang hari ini dilakukan orang lain karena kita menunda”. Hal yang tidak punya grafik mudah dianggap tidak ada.',
          'Cara tim menilai orang juga ikut berperan. Kalau satu gangguan akibat perubahan dibahas berbulan-bulan, sedangkan enam bulan penundaan tidak pernah disinggung, semua orang segera belajar bahwa diam adalah posisi paling aman. Mereka tidak pengecut, mereka sedang membaca aturan mainnya.') },
      { id: 'catat', title: 'Perlakukan seperti keputusan lain', body:
        p('Obatnya kecil: beri keputusan menunda bentuk yang sama dengan keputusan bertindak. Tiga hal sudah cukup, yaitu siapa yang menanggung, berapa lama, dan kapan ditinjau.') +
        vs('Dua cara menutup tiket yang sama', 'Ditutup begitu saja', 'Ditutup sebagai keputusan',
          ['“Terlalu berisiko”', '“Ditunda sampai ujian selesai”'],
          ['Penanggungnya tidak disebut', '“Wali kelas mengisi lembar terpisah”'],
          ['Tidak ada yang tahu kapan dibuka lagi', '“Ditinjau tanggal 20”'],
          ['Pengguna menebak sendiri', '“Sudah dikabarkan ke bagian kurikulum”']) +
        p('Tanpa tanggal tinjau, “sementara” akan betah. Tanggal itu tidak berjanji bahwa perubahannya akan dibuat. Ia hanya menjamin bahwa seseorang akan bertanya sekali lagi dengan sadar.',
          'Ada manfaat sampingan. Saat harus menulis nama penanggungnya, kamu terdorong untuk menghubungi orang itu. Kadang percakapan lima menit tersebut langsung mengubah keputusan, ke arah mana pun.') },
      { id: 'lain', title: 'Contoh dari luar layar', body:
        p('Pengurus gedung yang menunda perbaikan lift sedang menghemat biaya. Penghuni lantai lima membayarnya dengan lutut. Pemilik warung yang tidak menaikkan harga saat bahan naik juga sedang memutuskan sesuatu, dan yang menanggung adalah upahnya sendiri.',
          'Dalam kedua contoh itu, menunda bisa saja tepat. Liftnya mungkin menunggu suku cadang, pemilik warung mungkin menjaga pelanggan. Yang membuatnya sehat adalah kesadaran bahwa ada yang membayar, dan orang itu tahu sampai kapan.') },
      { id: 'patah', title: 'Batas prinsip ini', body:
        p('Kalau setiap hal yang tidak dikerjakan harus dicatat sebagai keputusan, tim akan tenggelam. Ada ribuan perubahan yang tidak dibuat setiap hari, dan hampir semuanya memang tidak penting. Batasi pada penundaan yang memenuhi dua syarat: ada orang yang memintanya, dan ada orang yang bekerja lebih berat selama menunggu.',
          'Prinsip ini juga tidak boleh dipakai sebagai senjata. “Kalau tidak kamu kerjakan, kamu yang bertanggung jawab atas penderitaan mereka” adalah cara cepat membuat orang mengiyakan segalanya. Tim punya waktu terbatas, dan berkata tidak tetap perlu. Yang diminta hanya agar kata tidak itu diucapkan dengan mata terbuka, lengkap dengan alamat orang yang menerima akibatnya.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w29-10-tidak-ada-keluhan-tidak-ada-masalah',
    title: 'Mitos: Tidak Ada Keluhan Berarti Tidak Ada Masalah',
    excerpt: 'Kotak masuk yang sepi bisa berarti semuanya baik, bisa juga berarti orang sudah berhenti berharap. Cara membedakannya tanpa menunggu ledakan.',
    tags: ['Pengguna', 'Umpan balik'],
    lead: 'Tiga bulan tanpa satu pun laporan dari apotek itu. Kamu hampir memasukkannya ke daftar pelanggan paling puas, sampai kamu berdiri sepuluh menit di belakang kasirnya.',
    sections: [
      { id: 'yakin', title: 'Mengapa sunyi terdengar seperti pujian', body:
        p('Keluhan itu berisik, jadi wajar kalau ketiadaannya terasa sebagai kabar baik. Tim yang baru melewati masa penuh gangguan akan sangat menikmati hari tanpa pesan masuk. Ada juga unsur praktis: jumlah tiket mudah dihitung, sedangkan kelelahan orang tidak.',
          'Mitos ini pun sering benar untuk hal-hal tertentu. Kalau aplikasi kasir mati total, kamu akan mendengarnya dalam hitungan menit. Pengalaman seperti itu mengajari kita bahwa masalah selalu bersuara. Yang tidak kita sadari, itu hanya berlaku untuk masalah yang menghentikan pekerjaan.') },
      { id: 'diam', title: 'Apa yang terjadi pada masalah yang tidak menghentikan', body:
        p('Kembali ke apotek. Daftar obat di aplikasi diurutkan menurut kode, sehingga mencari satu merek butuh menggulir panjang. Pekerjaannya tidak berhenti, hanya melambat. Orang yang di depannya sedang ada antrean tidak akan berhenti untuk menulis laporan. Ia mencari akal.') +
        story('Dari terganggu menjadi terbiasa', 'Pada langkah terakhir, orangnya sendiri akan menjawab “tidak ada masalah” kalau kamu bertanya.',
          { at: 'Hari 1', title: 'Terganggu', text: 'Menggulir lama, pelanggan menunggu.', mood: 'down' },
          { at: 'Hari 3', title: 'Mencari akal', text: 'Menempel daftar kode obat laris di monitor.' },
          { at: 'Minggu 2', title: 'Mengeluh sekali', text: 'Menyebutnya sambil lalu, dijawab “nanti dicek”.', tag: 'kesempatan lewat' },
          { at: 'Bulan 2', title: 'Terbiasa', text: 'Kertas tempelnya difotokopi untuk pegawai baru.' },
          { at: 'Bulan 3', title: 'Lupa', text: 'Tidak lagi dianggap masalah. Begitulah cara kerjanya.' }) +
        p('Perhatikan langkah ketiga. Banyak orang sebenarnya pernah mengeluh satu kali. Ketika tidak terjadi apa-apa, mereka menyimpulkan bahwa mengeluh tidak ada gunanya. Sunyi setelah itu adalah jawaban mereka.') },
      { id: 'biaya', title: 'Harga yang datang belakangan', body:
        ul('Kertas tempel tidak ikut berubah saat kode obat diperbarui, sehingga kesalahan muncul jauh dari penyebabnya.',
          'Permintaan yang akhirnya sampai kepadamu datang sebagai kemarahan, karena yang kecil-kecil sudah lama dipendam.',
          'Keputusan prioritas menjadi miring. Yang diperbaiki adalah masalah orang yang rajin menulis tiket, padahal yang paling terganggu mungkin yang tidak sempat menulis.',
          'Suatu hari mereka pindah ke aplikasi lain, dan kamu heran karena “selama ini tidak ada keluhan”.') +
        p('Poin ketiga layak direnungkan. Menulis laporan butuh waktu, istilah, dan keyakinan bahwa laporan itu akan dibaca. Orang yang paling sibuk melayani biasanya kekurangan ketiganya.') },
      { id: 'beda', title: 'Membedakan dua macam sunyi', body:
        p('Kamu tidak bisa membedakannya dari kotak masuk. Kamu perlu melihat ke tempat lain:') +
        table(['Yang diperiksa', 'Sunyi karena puas', 'Sunyi karena menyerah'],
          ['Meja kerja', 'Bersih dari catatan bantu', 'Ada kertas tempel, buku, atau lembar kerja'],
          ['Pemakaian fitur', 'Dipakai sesuai perkiraan', 'Fitur penting nyaris tidak pernah dibuka'],
          ['Jawaban saat ditanya', 'Bisa menyebut yang disukai', '“Ya begitulah, sudah biasa”'],
          ['Riwayat laporan', 'Pernah lapor, lalu dibereskan', 'Pernah lapor, lalu berhenti']) +
        p('Cara tercepat tetap datang dan melihat mejanya. Kalau tidak bisa, minta pengguna memperlihatkan layar sambil mengerjakan satu tugas biasa. Jangan bertanya “ada masalah?”, karena jawabannya hampir selalu tidak ada. Coba, “Boleh tunjukkan cara mencari obat untuk pelanggan terakhir tadi?”') },
      { id: 'ganti', title: 'Kepercayaan pengganti', body:
        p(`Pegang yang ini: ${b('sunyi berarti kamu belum tahu.')} Ia bukan nilai bagus, juga tidak perlu dicurigai berlebihan. Ia data yang kosong, dan data kosong diisi dengan melihat.`,
          'Supaya orang mau bersuara lagi, turunkan ongkosnya dan tunjukkan hasilnya. Ketika satu hal kecil diperbaiki, kabari orang yang dulu menyebutnya, dengan namanya disertakan dalam pesan pribadi:') +
        quote('“Dua bulan lalu Ibu bilang mencari obat menurut merek itu susah. Mulai pagi ini kotak pencariannya bisa. Terima kasih sudah memberi tahu, maaf lama.”') +
        p('Satu pesan seperti itu mengajarkan bahwa bicara ada gunanya. Setelahnya jumlah keluhan mungkin naik. Jangan panik, karena yang naik adalah kabarnya, sedangkan masalahnya sudah ada sejak dulu.') },
      { id: 'benar', title: 'Kapan sunyi memang kabar baik', body:
        p('Kalau kamu punya cara lain untuk tahu, sunyi menjadi berarti. Pemantauan menunjukkan pencarian selesai dengan cepat, kunjungan terakhir tidak menemukan catatan bantu, dan orangnya pernah melapor lalu melihat perbaikannya. Dalam keadaan itu, tidak ada keluhan layak dirayakan.',
          'Hal yang sama berlaku untuk masalah yang pasti berisik, seperti pembayaran gagal atau pintu masuk yang macet. Untuk jenis itu kamu boleh cukup percaya pada telepon yang tidak berdering. Untuk jenis yang hanya melambatkan orang, teleponnya memang tidak akan pernah berdering.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w29-11-jalan-memutar-dengan-tanggal',
    title: 'Empat Baris untuk Jalan Memutar yang Punya Tanggal',
    excerpt: 'Menunda perubahan kode boleh saja, asal tiketnya lengkap. Isi empat baris ini, lihat contohnya di agen travel, dan pasang pengingatnya.',
    tags: ['Manajemen tugas', 'Pengambilan keputusan'],
    lead: 'Jalan memutar yang baik mirip jembatan darurat: semua orang tahu ia sementara, tahu siapa yang melewatinya, dan ada tanggal pemeriksaan yang tertempel di pagarnya.',
    sections: [
      { id: 'kasus', title: 'Kasusnya: kursi rombongan', body:
        p('Sebuah agen travel antarkota menerima semakin banyak pesanan rombongan. Aplikasi pemesanannya hanya bisa memilih kursi satu per satu, dan bagian pemilihan kursi terkenal rapuh. Tim sepakat tidak menyentuhnya dulu. Admin akan menandai kursi rombongan di lembar kerja bersama, lalu memasukkannya satu per satu ke aplikasi.',
          'Keputusan itu masih terbuka: bisa tepat, bisa keliru. Yang ingin kita pastikan adalah enam minggu lagi seseorang bisa menilainya. Untuk itu tiketnya perlu empat baris tambahan.') },
      { id: 'empat', title: 'Isi empat baris', body:
        ol(`${b('Siapa yang bekerja lebih berat karena keputusan ini?')} Tulis peran atau orangnya. “Pengguna” terlalu luas. Untuk kasus ini: dua admin di loket pagi.`,
          `${b('Berapa menit per hari, menurut orangnya sendiri?')} Hubungi mereka. Taksiranmu dari kursi kantor hampir selalu lebih rendah, karena kamu membayangkan pekerjaannya tanpa telepon yang berdering di tengah-tengah.`,
          `${b('Kejadian apa yang membuat kita harus bertindak?')} Ini pemicu yang bisa muncul sebelum tanggal tinjau. Pilih yang terlihat jelas, misalnya kursi terjual dua kali.`,
          `${b('Kapan ditinjau lagi?')} Satu tanggal di kalender, lengkap dengan nama yang akan meninjau.`) +
        p('Hasilnya di tiket:') +
        table(['Baris', 'Isi untuk kursi rombongan'],
          ['Penanggung', 'Dua admin loket pagi'],
          ['Biaya', 'Sekitar 25 menit per hari, naik di akhir pekan (menurut admin)'],
          ['Pemicu', 'Ada kursi terjual ganda, atau rombongan lebih dari lima per hari'],
          ['Tinjau', '14 Maret, oleh pemegang jadwal rilis']) +
        p('Angka di atas contoh. Yang penting setiap baris bisa dijawab ya atau tidak oleh orang yang tidak ikut rapatnya.') },
      { id: 'pemicu', title: 'Memilih pemicu yang berguna', body:
        p('Baris ketiga paling sulit, karena orang cenderung menulis “kalau makin parah”. Tidak ada yang akan bangun suatu pagi dan menyatakan hari ini sudah parah. Pemicu yang baik punya tiga ciri: bisa dilihat tanpa menafsirkan, dilihat oleh orang yang memang berada di sana, dan cukup dini untuk masih bisa ditolong.') +
        vs('Mempertajam pemicu', 'Kabur', 'Bisa dilihat',
          ['Kalau makin ramai', 'Lebih dari lima rombongan sehari'],
          ['Kalau admin kewalahan', 'Rekap selesai lewat jam pulang tiga hari berturut-turut'],
          ['Kalau ada masalah besar', 'Satu kursi terjual ganda']) +
        p('Setelah dipilih, beri tahu orang di lapangan bahwa pemicunya ada: “Kalau ini terjadi, langsung kabari, jangan tunggu tanggal tinjau.” Tanpa pemberitahuan itu, pemicunya hanya diketahui oleh orang yang tidak akan melihatnya.') },
      { id: 'kabar', title: 'Kabari yang menanggung', body:
        p('Sebelum tiket ditutup, kirim ringkasannya kepada orang di baris pertama. Mereka berhak tahu bahwa beban ini disadari dan punya ujung.') +
        quote('“Untuk pesanan rombongan, sementara ini kursinya ditandai di lembar kerja dulu. Kami tahu ini menambah sekitar [menit] setiap hari. Keputusannya kami lihat lagi tanggal [tanggal]. Kalau sebelum itu ada kursi terjual ganda, langsung hubungi [nama], ya.”') +
        p('Kadang balasannya mengubah segalanya. Admin mungkin menulis bahwa yang memberatkan ternyata cuma satu langkah, dan ada jalan mudah untuk membantunya tanpa menyentuh bagian kursi sama sekali.') },
      { id: 'pengingat', title: 'Pasang pengingat, baru tutup tiketnya', body:
        p('Urutan ini penting. Begitu tiket tertutup, ia hilang dari pandangan. Pasang pengingat di kalender bersama, dengan tautan ke tiketnya, sebelum menekan tombol tutup. Kalau pengingatnya hanya ada di ponselmu, ia ikut hilang saat kamu cuti.',
          'Pada hari peninjauan, jangan mulai dari “masih mau ditunda?”. Mulai dari baris kedua: tanyakan lagi berapa menit sekarang. Lalu pilih satu dari tiga hasil: kerjakan, perpanjang dengan tanggal dan alasan yang diperbarui, atau tutup karena kebutuhannya sudah hilang. Kalau ini perpanjangan ketiga, ajukan pertanyaan yang lebih jujur: apakah kita sebenarnya sudah memutuskan untuk tidak pernah mengerjakannya?') },
      { id: 'cek', title: 'Daftar periksa', body:
        checks('Sebelum menutup tiket “sementara manual”',
          'Penanggungnya disebut, dan sudah kuhubungi.',
          'Jumlah menitnya berasal dari orang yang mengerjakan.',
          'Pemicunya bisa dilihat tanpa perlu menafsirkan.',
          'Orang di lapangan tahu pemicunya dan tahu harus menghubungi siapa.',
          'Tanggal tinjau ada di kalender bersama, lengkap dengan tautan tiket.',
          'Ada satu nama yang bertugas meninjau.') +
        p('Untuk akal-akalan yang hanya berlangsung dua hari, semua ini berlebihan. Cukup satu pesan. Empat baris ini untuk jalan memutar yang kamu duga akan hidup lebih dari sebulan, karena yang seperti itulah yang sering lupa dibongkar.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w29-12-kapan-biarkan-saja-itu-tepat',
    title: 'Kapan “Biarkan Saja” Pernah Tepat, Kapan Pernah Keliru?',
    excerpt: 'Ambil dua keputusan menunda yang pernah kamu lihat, satu berhasil dan satu tidak. Bandingkan keduanya untuk menemukan pembeda yang bisa dipakai lagi.',
    tags: ['Pengambilan keputusan', 'Kode lama'],
    lead: 'Kalau kamu hanya mengingat penundaan yang berakhir buruk, kamu akan menjadi orang yang ingin mengubah segalanya. Kalau hanya mengingat yang baik, kamu akan menjadi penjaga museum.',
    sections: [
      { id: 'dua', title: 'Ambil dua kenangan', body:
        p('Cari dua keputusan “biarkan saja selama jalan” yang hasil akhirnya sudah kamu ketahui. Satu yang terbukti tepat: kodenya dibiarkan, dan waktu membuktikan tidak ada yang dirugikan. Satu lagi yang terbukti keliru: dibiarkan, lalu harganya datang.',
          'Boleh keputusanmu sendiri, boleh keputusan tim yang kamu ikuti dari dekat. Kalau hanya menemukan salah satunya, itu sudah menjadi jawaban pertama. Orang yang tidak bisa mengingat satu pun penundaan yang tepat mungkin kurang adil pada masa lalunya. Orang yang tidak bisa mengingat satu pun yang keliru mungkin belum pernah menengok akibatnya.') },
      { id: 'tanya', title: 'Tanyakan hal yang sama pada keduanya', body:
        ol('Siapa yang mengerjakan lebih banyak selama kode itu dibiarkan? Apakah ia tahu, dan apakah ia setuju?',
          'Apa yang membuat orang memilih diam: hitungan, atau ingin percakapannya segera selesai?',
          'Adakah tanggal atau kejadian yang akan membuka kembali keputusan itu?',
          'Seberapa sering kebutuhan yang sama datang lagi sesudahnya?',
          'Kalau informasi yang kamu punya sekarang sudah tersedia saat itu, apakah pilihannya akan berbeda?') +
        p('Pertanyaan kelima menjaga keadilan. Keputusan bisa berakhir buruk karena nasib, dan bisa berakhir baik karena kebetulan. Yang sedang kamu nilai adalah cara memilihnya.') },
      { id: 'peta', title: 'Letakkan keduanya di peta', body:
        p('Dua pertanyaan biasanya paling banyak menjelaskan bedanya: apakah kebutuhannya berulang, dan apakah ada orang yang bekerja memutar.') +
        quad('Apa yang terjadi bila dibiarkan', 'Kotak yang disorot adalah tempat “biarkan saja” paling sering keliru.',
          ['Jarang diminta', 'Sering diminta'], ['Ada yang bekerja memutar', 'Tidak ada yang terbebani'],
          [['Tinjau berkala', 'Bebannya kecil tetapi nyata, catat tanggalnya'], ['Jangan dibiarkan', 'Beban tumbuh setiap kali permintaan datang'],
            ['Biarkan tidur', 'Diam memang pilihan termurah'], ['Pelajari dulu', 'Sering disentuh nanti, siapkan sebelum mendesak']]) +
        p('Misalnya modul cetak kartu anggota di sebuah perpustakaan. Tidak ada yang meminta perubahan selama bertahun-tahun dan tidak ada yang mengeluh setelah ditengok langsung. Ia duduk nyaman di kiri bawah. Bandingkan dengan aturan denda yang setiap semester dikoreksi petugas dengan kalkulator. Kodenya sama-sama tua, kotaknya berbeda.') },
      { id: 'baca', title: 'Membaca hasilnya', body:
        ul(`${b('Keduanya berada di kotak yang sama.')} Berarti pembedanya hal lain. Lihat jawaban nomor dua dan tiga. Mungkin yang berhasil punya tanggal tinjau, sedangkan yang gagal tidak.`,
          `${b('Yang keliru berpindah kotak seiring waktu.')} Ini sering terjadi. Saat diputuskan, permintaannya memang jarang. Lalu keadaan berubah dan tidak ada yang memeriksa ulang. Keputusannya benar pada hari itu, dan kedaluwarsa tanpa pemberitahuan.`,
          `${b('Yang tepat ternyata hanya beruntung.')} Akui saja. Keberuntungan bukan pola, jadi jangan dijadikan alasan untuk berikutnya.`,
          `${b('Kamu tidak tahu siapa yang menanggung.')} Untuk salah satunya, kamu mungkin tidak bisa menjawab pertanyaan pertama. Itu petunjuk paling kuat tentang apa yang perlu kamu cari sebelum memutuskan lagi.`) },
      { id: 'kalimat', title: 'Tulis aturanmu sendiri', body:
        p('Dari perbandingan itu, coba rumuskan satu kalimat pribadi. Bentuknya bebas, asalkan cukup tegas untuk dipakai pada rapat berikutnya. Beberapa contoh:') +
        quote('“Aku setuju membiarkan, kalau sudah bertanya pada orang yang bekerja memutar.”', '“Untuk hal yang diminta lebih dari dua kali, diam harus punya tanggal.”', '“Sebelum bilang terlalu berisiko, sebutkan dulu risikonya.”') +
        p('Uji kalimatmu pada dua kenangan tadi. Apakah ia akan meloloskan yang tepat dan menahan yang keliru? Kalau tidak, ubah sedikit. Aturan yang lahir dari dua kejadianmu sendiri lebih mudah kamu ingat daripada nasihat mana pun.',
          'Jangan khawatir kalau kalimatnya terasa sempit. Aturan sempit yang benar-benar kamu pakai lebih menolong daripada prinsip luas yang hanya kamu setujui sambil mengangguk.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Sekarang cari satu keputusan “biarkan saja” yang masih berjalan hari ini. Pasti ada. Letakkan di peta tadi dengan pengetahuanmu yang sekarang, lalu tandai bagian yang masih kamu tebak.',
          'Isi satu tebakan itu dengan fakta. Bisa berupa pertanyaan singkat kepada orang yang memakainya, atau melihat berapa kali permintaannya muncul di daftar tiket. Setelah itu kamu bebas tetap membiarkannya. Bedanya, kali ini kamu tahu di kotak mana ia sedang duduk.') },
    ],
  },
];
