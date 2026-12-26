import { p, ul, ol, b, quote, table, vs, checks, story, chat, range, quad, fig, row, node, arr, halve, loop, ask } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w18-07-mungkin-cuma-satu-orang',
    title: '“Mungkin Cuma Satu Orang” dan Dua Hal yang Terlewat',
    excerpt: 'Dugaan bahwa laporan itu kasus sendirian sering masuk akal. Ia menjadi mahal ketika kamu menguji di tempat berbeda dan menyamakan pesan dengan korban.',
    tags: ['Gangguan', 'Pengujian'],
    lead: 'Seorang pengemudi ojek melapor bahwa tombol Selesai tidak bisa ditekan setelah ia mengantar penumpang. Kamu mencobanya di HP sendiri. Tombolnya bekerja. Dua kali.',
    sections: [
      { id: 'masuk-akal', title: 'Dugaan yang wajar', body:
        p('“Di sini jalan, Pak. Mungkin HP-nya, coba dimatikan dulu.” Kalimat itu keluar dengan niat baik, dan sering benar. HP pengemudi kepanasan di stang motor. Sinyal hilang di gang sempit. Layar basah menolak sentuhan. Dari ribuan perjalanan hari itu, satu keluhan memang mirip kebetulan.',
          'Dugaannya sendiri tidak salah. Yang membuatnya mahal adalah apa yang terjadi berikutnya: grup kembali tenang, dan dugaan berubah menjadi kesimpulan tanpa pernah diperiksa.',
          'Ada dua celah di antara percobaanmu dan kenyataan pengemudi itu. Keduanya mudah dilihat kalau kamu tahu harus mencarinya.') },
      { id: 'tempat', title: 'Celah pertama: tempat ujinya berbeda', body:
        p('Kamu menguji dengan akun percobaan, di server uji, dari meja kantor. Pengemudi menekan tombol di server sebenarnya, setelah perjalanan empat puluh menit, dengan aplikasi yang sempat kehilangan sambungan.') +
        table(['Yang berbeda', 'Percobaanmu', 'Pengemudi'],
          ['Server', 'Server uji', 'Server sebenarnya'],
          ['Data', 'Perjalanan buatan', 'Perjalanan nyata dengan promo'],
          ['Waktu', 'Mulai dan selesai dalam semenit', 'Selesai setelah empat puluh menit'],
          ['Jaringan', 'WiFi kantor', 'Berpindah antar-menara']) +
        p('Setiap baris bisa menjadi alasan percobaanmu berhasil sementara miliknya gagal. Misalnya, kalau izin masuk aplikasi hanya berlaku tiga puluh menit, percobaan semenit tidak akan pernah menemukan masalahnya. Berapa kali pun kamu ulang, hasilnya tetap hijau.',
          'Jadi yang kamu buktikan hanya ini: alur tersebut bisa berhasil dalam keadaan tertentu. Itu informasi yang berguna, dan jauh lebih sempit daripada “di sini normal”.') },
      { id: 'jumlah', title: 'Celah kedua: pesan dihitung sebagai korban', body:
        p('Di layarmu ada satu pesan, sehingga otakmu menulis angka satu. Padahal pengemudi lain yang mengalami hal serupa punya banyak pilihan sebelum menulis ke layanan pelanggan. Ada yang memaksa aplikasi tertutup lalu mencoba lagi. Ada yang bertanya di grup sesama pengemudi. Ada yang mengakhiri perjalanan lewat jalur lain dan kehilangan bayaran jarak tambahannya.') +
        range('Berapa pengemudi yang kena?', 'Contoh cara menulis ketidaktahuan. Pesan hanya memberi batas bawah.', 'pengemudi', 60,
          { name: 'Menurut kotak masuk', from: 1, to: 1, note: 'pesan yang tertulis' },
          { name: 'Yang jujur bisa dikatakan', from: 1, to: 60, note: 'belum dicek' },
          { name: 'Setelah melihat catatan', from: 34, to: 38, note: 'angka kasar' }) +
        p('Baris kedua terasa tidak nyaman karena rentangnya lebar. Biarkan saja lebar. Rasa tidak nyaman itu mendorongmu membuka catatan, sedangkan angka satu yang rapi mendorongmu menutup percakapan.') +
        p('Ada juga pengemudi yang tidak menyadari apa pun. Perjalanannya menggantung, aplikasinya menampilkan status lama, dan ia baru bingung malam hari ketika pendapatannya tidak cocok dengan jumlah penumpang. Laporannya mungkin datang besok, dengan kalimat yang sama sekali berbeda: “Kok saldo saya kurang?”') },
      { id: 'diam', title: 'Saran yang membuat orang diam', body:
        p('Meminta orang menutup dan membuka lagi aplikasinya kadang manjur. Namun saran itu punya efek samping: percakapan berhenti. Pengemudi tadi mungkin sudah berdebat dengan penumpang, mungkin menerima pesanan baru, mungkin menyerah. Dari kursimu, semua itu terlihat sama, yaitu tidak ada balasan.',
          'Kalau kamu tetap ingin memberi saran coba ulang, sertakan jalan kembali: “Kalau masih gagal, balas angka 1 saja.” Lalu periksa sendiri status perjalanannya beberapa menit kemudian. Jangan menggantungkan kesimpulan pada kerajinan orang yang sedang bekerja di jalan.') },
      { id: 'uji', title: 'Cara menguji dugaanmu dalam lima menit', body:
        ol('Cari perjalanan milik pelapor di sistem sebenarnya. Apakah permintaan “selesai” sampai? Apa balasannya?',
          'Cari permintaan lain dengan balasan yang sama dalam satu atau dua jam terakhir.',
          'Hitung ' + b('orangnya') + ', jangan barisnya. Satu pengemudi yang menekan tombol dua belas kali meninggalkan dua belas baris.',
          'Bandingkan dengan jam yang sama kemarin. Setiap sistem punya kegagalan harian, dan kamu perlu tahu mana yang biasa.') +
        p('Hasilnya bisa mendukungmu. Kalau hanya ada satu pengemudi dengan kegagalan itu, dugaan awalmu sekarang punya dasar, dan kamu bisa fokus menolongnya. Kalau ada tiga puluh empat, kamu baru saja menemukan gangguan sebelum pesan kedua datang.') },
      { id: 'batas', title: 'Ketika memang cuma satu', body:
        p('Kasus sendirian betul-betul ada. Akun dengan data ganjil, HP yang jamnya meleset, orang yang memasang aplikasi versi lama. Menganggap setiap keluhan sebagai gangguan massal akan membuat tim kelelahan.',
          'Sendirian pun tidak otomatis ringan. Satu pengemudi yang tidak bisa menyelesaikan perjalanan juga tidak bisa menerima pesanan berikutnya, artinya penghasilannya berhenti. Ukuran gangguan menentukan berapa orang yang perlu kamu panggil. Ia tidak menghapus kewajiban menolong satu orang yang melapor.',
          'Maka ubah kalimatnya sedikit. Dari “mungkin cuma satu orang” menjadi “sejauh ini satu laporan, sedang kuhitung sisanya”. Kedua kalimat sama pendeknya. Yang kedua membuatmu punya pekerjaan yang harus diselesaikan.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w18-08-di-sini-normal',
    title: '“Di Sini Normal”, Lalu Grup Kembali Sepi',
    excerpt: 'Kamu sudah mencoba, hasilnya berhasil, dan semua orang mengira urusannya beres. Kenali tujuh menit tenang yang sering mendahului laporan kedua.',
    tags: ['Gangguan', 'Komunikasi'],
    lead: 'Mandor pabrik melapor bahwa absen shift malam gagal. Kamu mencoba absen dengan akunmu. Centang hijau. Kamu mengetik dua kata, menaruh HP, dan ruangan terasa lega.',
    sections: [
      { id: 'lega', title: 'Mengenali rasa leganya', body:
        chat('Percakapan yang tampak selesai', 'Tidak ada yang berbohong di sini. Tidak ada pula yang memastikan apa pun.',
          { who: 'Mandor', text: 'Absen anak-anak shift malam gagal semua di tablet gudang.' },
          { who: 'Kamu', text: 'Di sini normal, Pak. Coba tutup aplikasinya, buka lagi.', me: true },
          { who: 'Admin SDM', text: 'Oke, makasih sudah dicek.' }) +
        p('Situasi ini mudah dikenali dari perasaan yang menyertainya: masalah lenyap tanpa ada yang diperbaiki. Seseorang mengucapkan terima kasih. Orang lain memberi jempol. Tidak ada yang bertanya lagi, karena kalimatmu terdengar seperti hasil pemeriksaan.',
          'Lihat lagi pesan mandor. Ada kata “semua”, ada “tablet gudang”, dan ada “shift malam”. Ketiganya tidak tersentuh oleh percobaanmu, yang dilakukan satu akun, dari HP, pada sore hari.') },
      { id: 'arti', title: 'Bagaimana dua kata itu didengar', body:
        p('Kamu bermaksud berkata, “Percobaanku barusan berhasil.” Setiap pendengar menambahkan maknanya sendiri.') +
        vs('Yang diucapkan dan yang ditangkap', 'Pendengar', 'Yang ia simpulkan',
          ['Mandor', 'Masalahnya di tablet gudang'],
          ['Admin SDM', 'Sudah ditangani, boleh ditutup'],
          ['Teman setim', 'Tidak perlu ikut memeriksa'],
          ['Kamu sendiri', 'Boleh kembali ke pekerjaan tadi']) +
        p('Itulah biaya terbesarnya. Satu percobaan yang sempit menonaktifkan kewaspadaan empat orang sekaligus. Kalau kamu diam saja, sebagian dari mereka mungkin masih akan mencari tahu.') +
        p('Perhatikan pula apa yang tidak terjadi setelahnya. Tidak ada yang mencatat laporan itu di mana pun. Kalau pukul delapan malam gudang kedua mengeluh, orang yang membaca pesannya harus menggulir obrolan jauh ke atas untuk tahu bahwa ini sudah pernah disebut. Sebagian besar tidak akan menggulir.') },
      { id: 'tanda', title: 'Tanda bahwa tenangnya palsu', body:
        ul('Pelapor tidak membalas setelah menerima saranmu. Mandor sedang mengatur dua puluh orang yang menunggu masuk, jadi HP-nya di saku.',
          'Percobaanmu berhasil terlalu mulus, tanpa satu pun kesamaan dengan keadaan pelapor.',
          'Kamu tidak bisa menyebut mengapa milik pelapor gagal. “Mungkin tabletnya” belum menjelaskan mengapa tablet itu bekerja kemarin.',
          'Jam pentingnya belum tiba. Kalau shift dimulai pukul tujuh dan sekarang baru setengah tujuh, gelombang sebenarnya masih di jalan.') },
      { id: 'sebelah', title: 'Sementara itu, di gudang', body:
        p('Coba pindah kursi sebentar. Dua puluh orang berdiri di depan satu tablet. Mandor sudah menutup dan membuka aplikasinya, persis seperti saranmu, dan hasilnya sama. Mesin produksi harus dinyalakan tepat waktu, jadi ia mengambil keputusan yang masuk akal: semua masuk dulu, absen diurus nanti.',
          'Dari sudut pandangnya, sistem absen sudah tidak ada malam itu. Ia tidak marah dan tidak menulis lagi, karena pekerjaannya memang menjalankan shift. Masalahnya baru kembali pada akhir bulan, ketika dua puluh orang bertanya mengapa upah satu malam hilang, dan tidak ada yang ingat pernah melaporkannya.') },
      { id: 'menit', title: 'Pakai tujuh menit itu', body:
        p('Anggap laporan berikutnya akan masuk tujuh menit lagi. Kamu tidak tahu apakah itu benar, tetapi pengandaian ini membuat waktu tenangmu berguna. Berikut contoh pengisiannya.') +
        story('Dari percobaan ke pemeriksaan', 'Urutannya dari yang paling cepat menjawab pertanyaan “siapa lagi?”.',
          { at: 'Menit 0', title: 'Ralat kalimatmu', text: '“Di akunku berhasil dari HP. Tablet gudang belum kucek, sedang kulihat.”', mood: 'up' },
          { at: 'Menit 1', title: 'Cari absen terakhir', text: 'Kapan terakhir kali tablet gudang berhasil mengirim absen?' },
          { at: 'Menit 3', title: 'Bandingkan tempat', text: 'Apakah tablet di pintu lain masih mengirim? Bagaimana dengan absen dari HP?' },
          { at: 'Menit 5', title: 'Telepon mandor', text: 'Ia tidak sempat mengetik, tetapi bisa menjawab satu pertanyaan: “Sekarang sudah masuk atau belum?”', tag: 'Bukti' },
          { at: 'Menit 7', title: 'Tulis keadaannya', text: 'Satu kalimat di grup: berhasil untuk siapa, gagal untuk siapa, belum tahu soal apa.' }) +
        p('Telepon di menit kelima sering terasa berlebihan. Padahal untuk orang yang sedang berdiri di lapangan, satu menit bicara jauh lebih murah daripada sepuluh pesan.') },
      { id: 'terlanjur', title: 'Kalau kalimat itu sudah telanjur terkirim', body:
        p('Mungkin kamu membaca ini setelah mengirimnya. Tidak apa-apa. Ralat bisa dikirim kapan saja, dan semakin cepat semakin sedikit orang yang terlanjur bersandar padanya.') +
        quote('“Koreksi untuk pesanku tadi: yang kucoba baru absen dari HP. Laporan dari tablet gudang masih terbuka, sedang kuperiksa. Kabar berikutnya pukul [jam].”') +
        p('Tidak perlu permintaan maaf panjang. Yang dibutuhkan tim hanyalah status yang benar.',
          'Bagaimana kalau ternyata memang tablet itu yang kehabisan baterai? Bagus. Sekarang kamu tahu dari bukti, mandor sudah ditolong, dan absen dua puluh orang bisa disusulkan malam itu juga. Kamu tidak kehilangan apa-apa selain beberapa menit yang tadinya akan kamu habiskan sambil merasa lega tanpa dasar.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w18-09-satu-laporan-batas-bawah',
    title: 'Satu Laporan Berarti Paling Sedikit Satu',
    excerpt: 'Jumlah laporan dan jumlah orang yang terdampak adalah dua angka berbeda. Pahami mengapa jaraknya lebar, dan di mana mencari angka yang sebenarnya.',
    tags: ['Data', 'Gangguan'],
    lead: 'Kalau satu pelanggan bilang supnya keasinan, juru masak yang waras akan mencicipi pancinya. Ia tahu bahwa sup itu disendok dari tempat yang sama untuk semua meja.',
    sections: [
      { id: 'batas', title: 'Laporan adalah batas bawah', body:
        p('Dalam matematika, batas bawah berarti nilai sebenarnya tidak mungkin lebih kecil dari itu. Satu laporan yang benar memberi tahu bahwa korbannya paling sedikit satu. Tentang batas atasnya, laporan itu diam sepenuhnya.',
          'Kekeliruan umum terjadi saat batas bawah dibaca sebagai perkiraan. Tiga pesan masuk ke layanan dompet digital, lalu seseorang berkata, “Yang kena tiga orang.” Kalimat yang benar adalah, “Kita baru mendengar dari tiga orang.” Kalimat kedua menyisakan ruang untuk bertanya, dan ruang itulah yang kamu perlukan.') },
      { id: 'saringan', title: 'Saringan di antara gagal dan melapor', body:
        p('Dari orang yang gagal mengirim uang sampai ada pesan di layarmu, ada beberapa saringan. Di setiap saringan, sebagian orang gugur. Angka pada gambar ini rekaan untuk memperlihatkan bentuknya.') +
        halve('Dari kegagalan ke pesan di layarmu', 'Contoh angka. Bentuk mengerucutnya yang penting; perbandingannya berbeda di tiap aplikasi.',
          [64, 'gagal mengirim uang'],
          [32, 'sadar bahwa itu gagal, tidak mengira sedang lambat'],
          [14, 'merasa penyebabnya aplikasi, tidak menyalahkan diri sendiri'],
          [6, 'menemukan tempat untuk melapor'],
          [2, 'sempat menulis dan mengirimkannya']) +
        p('Saringan ketiga paling sering dilupakan. Banyak pengguna mengira merekalah yang salah: kurang paham, salah pencet, HP jadul. Mereka malu bertanya, lalu meminta anaknya mencoba nanti malam. Semakin awam penggunamu, semakin rapat saringan ini.') },
      { id: 'rugi', title: 'Jaraknya berubah menurut keadaan', body:
        p('Tidak ada angka pengali ajaib. Siapa pun yang berkata “satu laporan sama dengan sekian korban” untuk semua aplikasi sedang menebak. Yang bisa kamu lakukan adalah memperkirakan arah jaraknya.') +
        table(['Keadaan', 'Laporan cenderung', 'Alasannya'],
          ['Uang terpotong', 'Banyak', 'Orang punya alasan kuat untuk mengejar'],
          ['Ada petugas di lokasi', 'Sedikit', 'Mereka mengeluh ke petugas, tidak ke aplikasi'],
          ['Ada pilihan lain', 'Sedikit', 'Mereka pindah tanpa pamit'],
          ['Gagalnya tidak terlihat', 'Hampir nol', 'Notifikasi yang tidak datang jarang dirindukan']) +
        p('Baris terakhir paling licik. Kalau pengingat jatuh tempo berhenti terkirim, tidak ada pengguna yang menulis, “Aku tidak menerima sesuatu yang tidak kuketahui.” Sistemmu bisa gagal seratus persen dengan kotak masuk yang kosong.') },
      { id: 'cari', title: 'Tempat angka yang lebih dekat ke kenyataan', body:
        p('Setiap percobaan meninggalkan jejak, baik penggunanya melapor maupun tidak. Cari di tiga tempat berikut:') +
        ul(b('Catatan kegagalan.') + ' Hitung pengguna unik yang menerima galat yang sama sejak kejadian pertama.',
          b('Yang memulai tetapi tidak selesai.') + ' Berguna ketika kegagalannya tidak tercatat sebagai galat. Bandingkan jumlah orang yang membuka halaman kirim dengan yang mencapai halaman berhasil.',
          b('Yang seharusnya ada.') + ' Biasanya ratusan transfer per jam pada Senin pagi, sekarang belasan. Angka yang turun kadang bercerita lebih banyak daripada angka galat yang naik.') +
        p('Angka-angka ini pun punya cacat. Catatan bisa tidak lengkap. Permintaan yang tidak pernah sampai ke server tidak akan muncul di catatan server. Karena itu tulis sumbernya di sebelah angkanya, supaya orang lain tahu apa yang belum terhitung.') +
        p('Kalau waktumu hanya cukup untuk satu, mulailah dari yang pertama. Hasilnya langsung bisa dibandingkan dengan jumlah laporan, dan perbandingan itu biasanya cukup untuk memutuskan apakah kamu perlu memanggil orang lain.') },
      { id: 'lain', title: 'Prinsip yang sama di luar layar', body:
        p('Petugas kebun yang melihat satu daun berlubang tidak mencatat “satu ulat”. Ia membalik daun di sekitarnya. Pemilik kos yang mendengar satu penghuni mengeluh air kecil akan membuka keran di kamar lain.',
          'Kesamaannya ada pada sumber bersama. Panci, kebun, pipa, dan server dipakai banyak orang sekaligus. Kalau satu orang mengalami masalah yang berasal dari sumber bersama, yang lain kemungkinan ikut kena.') +
        p('Sebaliknya, ketika sumbernya milik pribadi, seperti kunci kamar yang patah, memeriksa kamar lain jarang menghasilkan apa-apa. Jadi pertanyaan yang memisahkan keduanya selalu sama: bagian mana dari masalah ini yang dipakai bersama?') },
      { id: 'patah', title: 'Di mana prinsip ini berhenti', body:
        p('Batas bawah hanya berlaku kalau laporannya sendiri benar dan satu orang dihitung sekali. Satu pelanggan yang marah bisa mengirim keluhan lewat lima saluran. Seseorang juga bisa keliru: uangnya terkirim, tetapi ke rekening lama temannya. Dalam keadaan seperti itu, jumlah laporan malah melebihi jumlah kejadian.',
          'Masalah yang sumbernya tidak bersama juga berbeda. Layar retak milik satu orang tidak meramalkan layar orang lain.',
          'Jadi gunakan prinsip ini sebagai alasan untuk melihat, tanpa langsung menyimpulkan bahwa kerusakannya besar. Saat pesan pertama masuk, isi dua kolom di catatanmu: “yang melapor” dan “yang terdampak menurut catatan sistem”. Selama kolom kedua kosong, kamu belum tahu ukurannya, dan sekarang semua orang bisa melihat bahwa kamu belum tahu.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w18-10-pelapor-diam-dianggap-beres',
    title: 'Mitos: Pelapornya Diam, Berarti Sudah Beres',
    excerpt: 'Tidak ada balasan terasa seperti kabar baik. Diam punya banyak sebab, dan hanya sebagian kecil yang berarti masalahnya selesai. Pakai bukti sebagai gantinya.',
    tags: ['Laporan pengguna', 'Layanan pelanggan'],
    lead: '“Coba dibuka ulang ya, Kak.” Terkirim, centang dua, tidak ada balasan. Setengah jam kemudian percakapan itu ditandai selesai, dan kue ulang tahun pesanannya tetap belum terbayar.',
    sections: [
      { id: 'enak', title: 'Kenapa diam terasa seperti jawaban', body:
        p('Bayangkan kamu membantu toko kue yang menerima pesanan lewat aplikasi. Pelanggan melapor pembayarannya berputar terus. Kamu memberi saran, lalu hening.',
          'Kepercayaan bahwa ia sudah tertolong punya dasar yang tampak kuat. Orang yang masih marah biasanya menulis lagi. Kalau ia tidak menulis, masuk akal bahwa ia sudah puas. Banyak alat tiket bahkan menutup percakapan otomatis setelah sekian hari tanpa balasan, sehingga diam secara resmi tercatat sebagai “selesai”.',
          'Ada pula sisi manusiawinya. Menganggapnya beres membuat daftar kerja berkurang satu. Tidak ada orang yang senang membuka kembali percakapan yang tenang.') +
        p('Coba balik arahnya. Kapan terakhir kali kamu sendiri mengabari layanan pelanggan bahwa masalahmu sudah selesai? Kebanyakan orang tidak melakukannya. Kalau yang berhasil saja jarang mengabari, diam jelas tidak bisa membedakan mereka dari yang gagal.') },
      { id: 'sebab', title: 'Isi keheningan itu', body:
        quad('Empat arti dari “tidak ada balasan”', 'Dari layarmu, keempatnya terlihat persis sama.',
          ['Ia tidak kecewa', 'Ia kecewa'], ['Berhasil', 'Belum berhasil'],
          [['Beres', 'Sudah bayar, lupa mengabari.'], ['Beres, tapi kapok', 'Berhasil di percobaan kelima.'], ['Sibuk', 'Sedang menyetir, nanti dicoba lagi.'], ['Pergi', 'Sudah memesan di toko lain.']], 3) +
        p('Hanya satu kotak dari empat yang boleh membuatmu tenang sepenuhnya. Kotak kanan bawah yang paling merugikan toko, dan orang di dalamnya punya alasan paling sedikit untuk menulis lagi. Ia sudah mendapat kuenya di tempat lain.') },
      { id: 'biaya', title: 'Apa yang hilang ketika tiket ditutup', body:
        p('Kerugian pertama tentu orangnya. Kerugian kedua lebih sulit dilihat: laporan yang ditutup keluar dari hitungan. Ketika keluhan serupa muncul satu jam kemudian, petugas lain mencari laporan terbuka, tidak menemukan apa-apa, dan memperlakukannya sebagai yang pertama. Setiap laporan jadi selalu tampak sendirian.',
          'Kerugian ketiga ada pada pengetahuan tim. Saran “buka ulang aplikasinya” tercatat berhasil, sebab tiketnya selesai. Minggu berikutnya saran itu diberikan lagi, sekarang dengan keyakinan lebih besar, padahal tidak ada yang pernah tahu apakah ia menolong siapa pun.') },
      { id: 'bukti', title: 'Yang boleh dihitung sebagai selesai', body:
        p('Ada dua jenis bukti, dan salah satunya sudah cukup.') +
        ol(b('Orangnya berkata berhasil.') + ' Pertanyaannya harus tentang hasil: “Pesanannya sudah muncul di riwayat?” Pertanyaan “sudah aman ya, Kak?” mengundang orang sopan untuk menjawab ya.',
          b('Sistem mencatat berhasil.') + ' Pembayaran untuk pesanan itu berstatus diterima, pada jam setelah laporannya. Ini bisa kamu periksa tanpa mengganggu siapa pun.') +
        p('Bukti kedua sebaiknya dicari lebih dulu. Jika statusnya sudah lunas, kamu bisa mengirim kabar yang menyenangkan. Jika belum, kamu tahu bahwa diamnya bukan kabar baik, dan kamu bisa menghubungi dengan alasan yang jelas.') +
        fig('Dari hening ke status', 'Tidak ada jalur dari hening langsung ke selesai.',
          row(node('Hening', 'tidak ada balasan'), arr(), ask('Status di sistem?'), arr('lunas'), node('Selesai', 'kirim kabar baik', true)),
          loop('Belum lunas: hubungi sekali lagi dengan jalan lain')) +
        p('Siapa yang mengerjakan pemeriksaan ini? Sebaiknya orang yang memberi sarannya, karena ia tahu apa yang diharapkan terjadi. Beri jeda yang wajar, misalnya lima belas menit untuk pembayaran, dan pasang pengingat di HP. Tanpa pengingat, “nanti kucek lagi” akan kalah oleh percakapan berikutnya.') },
      { id: 'kalimat', title: 'Status ketiga untuk yang belum pasti', body:
        p('Kalau pilihan di alat kerjamu hanya “terbuka” dan “selesai”, orang akan memilih selesai karena terbuka terasa menggantung. Tambahkan satu keadaan di tengah: ' + b('belum terkonfirmasi') + '. Tiket di keadaan ini boleh tidak dikerjakan aktif, tetapi tetap muncul saat orang mencari keluhan serupa.',
          'Untuk menghubungi kembali, tulis pesan yang tidak menuntut banyak:') +
        quote('“Kak, di sistem kami pesanan kuenya belum terbayar. Slotnya kami tahan sampai pukul [jam]. Kalau masih macet, transfer manual juga bisa. Kalau sudah tidak jadi, balas ‘batal’ saja, tidak apa-apa.”') +
        p('Pesan itu memberi keadaan, waktu, jalan lain, dan pintu keluar. Pelanggan yang tidak jadi pun cukup mengetik satu kata.') },
      { id: 'benar', title: 'Kapan diam boleh diterima', body:
        p('Untuk urusan yang tidak menahan siapa pun, menutup setelah satu kali menghubungi ulang itu wajar. Pertanyaan soal pilihan warna kotak tidak perlu dikejar sampai dapat kepastian. Mengejar orang berkali-kali juga bisa berubah menjadi gangguan baru.',
          'Diam dari ' + b('sistem') + ' pun kadang berarti sesuatu. Kalau catatan kegagalan berhenti muncul sementara jumlah pembayaran berhasil kembali seperti biasa, itu bukti yang bagus. Syaratnya kedua hal itu dilihat bersama. Catatan kegagalan yang berhenti sendirian bisa juga berarti semua orang sudah menyerah mencoba.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w18-11-tiga-pertanyaan-sebelum-normal',
    title: 'Tiga Pertanyaan Sebelum Menulis “Normal di Sini”',
    excerpt: 'Server yang sama, versi yang sama, jeda yang mirip. Tiga pemeriksaan singkat ini mengubah percobaan yang menenangkan menjadi percobaan yang bisa dipercaya.',
    tags: ['Pengujian', 'Komunikasi'],
    lead: 'Percobaanmu berhasil. Sebelum kabar itu kamu kirim, ada satu menit yang layak dihabiskan untuk bertanya: berhasil di dunia siapa?',
    sections: [
      { id: 'kasus', title: 'Kasus yang akan kita uji', body:
        p('Sebuah aplikasi menyewakan lapangan futsal. Laporan yang masuk: “Sudah pilih jam delapan malam, pas bayar katanya lapangan tidak tersedia. Padahal masih hijau di jadwal.” Kamu membuka aplikasi, memilih lapangan, membayar, dan langsung berhasil. Tiga pertanyaan berikut dijawab satu per satu, dengan hasil contoh.') },
      { id: 'server', title: '1. Apakah servernya sama dengan pelapor?', body:
        p('Lihat alamat atau penanda lingkungan di aplikasimu. Banyak tim memberi warna berbeda untuk server uji supaya ini terlihat sekilas. Pada contoh kita, HP kantor ternyata terhubung ke server uji. Jadwal di sana hampir kosong, sehingga tidak pernah ada dua orang yang memperebutkan jam delapan malam.',
          'Mencoba di server sebenarnya punya aturan. Pakai akun uji yang memang disediakan, pilih transaksi yang bisa dibatalkan, dan beri tahu orang yang akan melihat datanya. Pengelola lapangan tidak boleh bingung karena ada pesanan hantu di jam ramai.',
          'Kalau mencoba langsung terlalu berisiko, baca saja. Melihat catatan permintaan milik pelapor di server sebenarnya sering memberi jawaban lebih cepat daripada menirukannya.') },
      { id: 'versi', title: '2. Apakah versinya sama?', body:
        p('Versi punya beberapa lapisan, dan masing-masing bisa berbeda sendiri:') +
        ul('Versi aplikasi yang terpasang di HP. HP pengembang hampir selalu lebih baru.',
          'Versi yang berjalan di server. Rilis bertahap berarti sebagian orang mendapat kode baru dan sebagian belum.',
          'Fitur yang dinyalakan untuk kelompok tertentu.',
          'Data tersimpan di HP, misalnya jadwal yang diambil sejam lalu dan belum disegarkan.') +
        p('Pada contoh ini, versi aplikasi pelapor dan versimu sama. Pertanyaan kedua terjawab ya. Tulis hasilnya walaupun membosankan, sebab satu kemungkinan sudah bisa dicoret.') +
        p('Kalau versinya berbeda, jangan langsung meminta pelapor memperbarui aplikasi. Pertanyaannya adalah apakah versi lama itu masih kamu dukung. Kalau masih, kegagalannya tetap tanggung jawabmu, dan orang lain dengan versi serupa kemungkinan mengalami hal yang sama.') },
      { id: 'jeda', title: '3. Apakah jeda antarlangkahnya mirip?', body:
        p('Pertanyaan ini paling jarang diajukan. Kamu tahu persis apa yang akan ditekan, jadi seluruh alur kamu selesaikan dalam dua puluh detik. Pelapor memilih jam, lalu bertanya ke grup teman-temannya siapa yang ikut, menunggu jawaban, membuka aplikasi bank, dan baru membayar.') +
        story('Alur yang sama, tempo berbeda', 'Jam contoh. Yang gagal adalah jarak antara langkah kedua dan ketiga.',
          { at: '19.02', title: 'Memilih jam delapan', text: 'Jadwal hijau. Lapangan ditahan untuknya selama sepuluh menit.' },
          { at: '19.05', title: 'Bertanya ke grup', text: '“Jadi main kan? Siapa yang patungan?”' },
          { at: '19.14', title: 'Kembali dan membayar', text: 'Masa tahan sudah habis. Orang lain mengambilnya. Layarnya masih menampilkan hijau.', mood: 'down', tag: 'Gagal di sini' }) +
        p('Ulangi percobaanmu dengan jeda dua belas menit, sambil akun kedua mengambil jam yang sama. Kali ini kegagalannya muncul. Percobaan cepatmu tadi tidak salah, hanya tidak pernah melewati titik yang bermasalah.') +
        p('Selain lama menunggu, tiru juga gangguannya. Pindah ke aplikasi lain, biarkan layar mati, lalu kembali. Matikan data sebentar di tengah jalan. Tekan tombol kembali satu kali. Orang sungguhan jarang berjalan lurus, dan banyak kegagalan tinggal di belokan-belokan kecil itu.') },
      { id: 'tulis', title: 'Tulis persis sejauh yang kamu tahu', body:
        p('Kalau ada satu jawaban “tidak” atau “belum tahu”, masukkan ke kalimatmu. Polanya: apa yang berhasil, di mana, dan apa yang belum dicoba.') +
        vs('Tiga kalimat yang diperbaiki', 'Terlalu lebar', 'Sesuai bukti',
          ['“Di sini normal”', '“Di server uji berhasil, server sebenarnya belum kucoba”'],
          ['“Tidak bisa diulang”', '“Tiga kali dengan alur cepat berhasil, belum dengan jeda”'],
          ['“Mungkin HP-nya”', '“Versinya sama denganku, jenis HP-nya beda”']) +
        p('Kolom kanan membuat teman setimmu tahu di mana bisa membantu. Seseorang bisa menjawab, “Aku punya akses server sebenarnya, kucek.” Tidak ada yang bisa menyambung kalimat “normal”.') +
        p('Biasakan juga menyebut jumlah percobaan. “Berhasil satu kali” dan “berhasil sepuluh kali dengan jeda berbeda” adalah dua tingkat keyakinan yang jauh jaraknya. Masalah yang muncul sekali dari lima percobaan akan sering lolos dari orang yang berhenti setelah percobaan pertama.') },
      { id: 'daftar', title: 'Daftar satu menit', body:
        checks('Sebelum mengabarkan hasil percobaan',
          'Aku tahu server mana yang kupakai barusan',
          'Versi aplikasi dan fiturnya sama dengan pelapor, atau bedanya kutulis',
          'Aku meniru jeda pelapor, termasuk membiarkannya menunggu',
          'Akun ujiku punya keadaan mirip: ada riwayat, ada promo, ada pesaing',
          'Kalimatku menyebut apa yang belum dicoba') +
        p('Untuk gangguan yang jelas-jelas luas, jangan habiskan waktu menyempurnakan tiruan. Kalau catatan menunjukkan puluhan pemesan gagal, buktinya sudah cukup dan usahamu lebih berguna untuk menolong mereka. Tiga pertanyaan ini paling berharga pada saat yang membingungkan: satu laporan, satu percobaan berhasil, dan godaan untuk percaya pada percobaanmu sendiri.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w18-12-kasus-yang-ternyata-ramai',
    title: 'Kasus yang Kamu Kira Sendirian, Ternyata Ramai',
    excerpt: 'Ingat saat kamu menjawab “mungkin cuma di HP-nya” dan ternyata keliru. Telusuri apa yang meyakinkanmu, apa yang membalikkannya, dan apa yang bisa dipasang.',
    tags: ['Refleksi', 'Pengujian'],
    lead: 'Pemilik warung bilang aplikasi kasirnya tidak mau mencetak. Kamu bilang printernya. Besoknya kamu tahu bahwa semua warung yang memperbarui aplikasi malam itu mengalami hal serupa.',
    sections: [
      { id: 'pilih', title: 'Cari momen berbaliknya', body:
        p('Hampir setiap orang yang merawat sistem punya cerita semacam itu, entah soal kasir, situs sekolah, atau formulir panitia. Pilih satu milikmu. Yang dicari adalah ' + b('titik balik') + ': detik ketika keyakinanmu berpindah dari “dia” ke “kita”.',
          'Kalau kamu tidak ingat pernah keliru, jangan buru-buru merasa aman. Mungkin kamu jarang keliru. Mungkin juga tidak ada yang pernah memberitahumu.') +
        p('Untuk mempercepat pencarian, buka percakapan lama dan cari kata “mungkin”, “coba restart”, atau “di aku bisa”. Kalimat-kalimat itu penanda yang baik. Baca sepuluh pesan sesudahnya dan lihat bagaimana ceritanya berlanjut.') },
      { id: 'dasar', title: 'Apa yang membuatmu yakin waktu itu?', body:
        p('Tuliskan dasar keyakinanmu, lalu cocokkan dengan tabel ini.') +
        table(['Dasarnya', 'Yang perlu ditanyakan'],
          ['“Kucoba, berhasil”', 'Di keadaan yang seperti miliknya, atau miliknya sendiri?'],
          ['“Baru dia yang lapor”', 'Sudah kulihat catatannya, atau hanya kotak masuk?'],
          ['“Dia memang sering lapor”', 'Apakah laporan-laporannya dulu keliru?'],
          ['“HP-nya jadul”', 'Berapa banyak penggunaku yang memakai HP serupa?']) +
        p('Baris ketiga menyimpan jebakan halus. Orang yang sering melapor biasanya pengguna paling aktif, jadi ia bertemu masalah lebih dulu. Kalau reputasinya membuat laporannya kamu turunkan, sensor terbaikmu sedang kamu matikan.',
          'Baris terakhir sering terbalik setelah dihitung. Perangkat yang di meja timmu dianggap kuno bisa saja perangkat yang paling umum di antara pemilik warung.') },
      { id: 'balik', title: 'Apa yang akhirnya membalik keyakinanmu?', body:
        p('Kemungkinannya kira-kira empat. Tandai yang terjadi padamu, sebab jawabannya menunjukkan seberapa terlambat kamu tahu.') +
        range('Seberapa lama biasanya sampai kamu tahu', 'Contoh perbandingan, bukan hasil pengukuran. Isi dengan ingatanmu sendiri.', 'menit', 120,
          { name: 'Kamu melihat catatan', from: 2, to: 10 },
          { name: 'Pesan berikutnya', from: 5, to: 40 },
          { name: 'Telepon orang kesal', from: 20, to: 70 },
          { name: 'Obrolan esok hari', from: 120, to: 120, note: 'atau lebih' }) +
        p('Kalau jawabanmu ada di baris pertama, kamu menemukannya sendiri. Pada baris lain, orang lain yang membawa kabarnya. Jarak antara baris pertama dan barismu adalah waktu yang bisa direbut kembali, tanpa keahlian baru, cukup dengan membuka catatan lebih awal.') +
        p('Perhatikan juga reaksimu saat titik balik itu datang. Ada yang langsung mengumumkan, “Aku keliru, ini bukan cuma satu warung.” Ada yang diam-diam mulai memperbaiki dan berharap jawaban lamanya terlupakan. Pilihan kedua sangat manusiawi, dan membuat orang lain terus memakai dugaan yang sudah kamu tinggalkan. Kalau itu yang terjadi, catat berapa lama jeda antara kamu tahu dan kamu memberi tahu.') },
      { id: 'ucapan', title: 'Bagaimana jawabanmu diterima orangnya?', body:
        p('Baca ulang balasanmu dari kursi pemilik warung. Pembeli menunggu struk. Ia sudah mematikan dan menyalakan printer tiga kali sebelum menulis kepadamu. Lalu ia membaca, “Mungkin printernya, Bu.”',
          'Apa yang ia kerjakan sesudah itu? Mungkin meminjam printer tetangga, mungkin membeli kabel baru. Tebakanmu berubah menjadi biaya di pihaknya. Kalau kamu bisa memperkirakan biaya itu, tulis. Ini membantu lebih banyak daripada merasa bersalah secara umum.',
          'Lihat juga apakah kamu pernah kembali kepadanya setelah tahu yang sebenarnya. Pesan “ternyata dari kami, printer Ibu baik-baik saja” terasa canggung untuk dikirim. Bagi penerimanya, pesan itu alasan untuk melapor lagi lain kali.') },
      { id: 'pola', title: 'Apakah polanya berulang?', body:
        ul('Kalau kamu keliru pada jenis perangkat yang sama, sediakan satu perangkat itu untuk percobaan.',
          'Kalau kamu keliru setiap habis rilis, jadikan “apa yang berubah hari ini?” pertanyaan pertama.',
          'Kalau kamu keliru karena tidak bisa membuka catatan sistem, masalahnya akses. Mintalah sekarang, ketika tidak ada yang panik.',
          'Kalau kamu hanya keliru sekali dan sisanya memang kasus sendirian, dugaanmu cukup terlatih. Pertahankan, tambah satu pemeriksaan kecil.') },
      { id: 'langkah', title: 'Satu langkah: dua kalimat pengganti', body:
        p('Kebiasaan lama sulit dihapus kalau tidak ada penggantinya. Tulis dua kalimat dengan gaya bicaramu sendiri. Satu untuk pelapor, satu untuk grup tim. Contohnya:') +
        quote('Untuk pelapor: “Aku belum tahu penyebabnya. Sedang kulihat apakah warung lain juga kena. Kukabari sebelum pukul [jam].”',
          'Untuk tim: “Satu laporan printer dari [warung]. Di tempatku berhasil dengan versi [versi]. Belum kuhitung yang lain, kerjakan sekarang.”') +
        p('Simpan di tempat yang mudah disalin. Kemudian lakukan satu uji kecil: ambil laporan terakhir yang kamu tutup dengan dugaan “di HP-nya”, buka catatan untuk hari itu, dan hitung berapa orang lain yang mengalami kegagalan serupa.',
          'Kalau hasilnya nol, kamu mendapat ketenangan yang berdasar. Kalau tidak nol, kamu baru menemukan orang-orang yang tidak pernah menulis, dan masih ada kesempatan memperbaikinya untuk mereka.') },
    ],
  },
];
