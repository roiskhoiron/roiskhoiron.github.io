import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, anatomy, iceberg, dots, fig, node, arr, row, ask } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w29-01-komentar-jangan-diubah',
    title: 'Komentar “Jangan Diubah” dan Tiga Baris yang Urung Ditulis',
    excerpt: 'Satu komentar berhuruf besar bisa menghentikan perubahan yang cuma tiga baris. Apa yang sebenarnya disampaikan komentar itu, dan apa yang tertinggal?',
    tags: ['Kode lama', 'Komentar kode'],
    lead: 'Tempat untuk perubahanmu sudah terlihat jelas. Yang membuat tanganmu berhenti adalah satu kalimat pendek di atasnya, ditulis oleh orang yang tidak meninggalkan nama.',
    sections: [
      { id: 'situasi', title: 'Tiga baris di bawah satu larangan', body:
        p('Sebuah klinik membuka poli gigi. Selama ini nomor antrean poli umum memakai huruf A dan poli anak memakai huruf B. Permintaannya masuk akal: gigi minta huruf C. Kamu membuka kode aplikasi antrean, menemukan fungsi yang membuat nomor, dan di atasnya tertulis:') +
        pre('// JANGAN DIUBAH. SUDAH JALAN.\nfunction nomorBerikutnya(poli) { ... }') +
        p('Isi fungsinya tidak panjang. Ada tanggal, ada angka yang dinaikkan, ada huruf A dan B yang ditulis langsung. Tempat untuk huruf C bahkan bisa kamu tunjuk dengan jari.',
          'Besok pagi orang sakit akan mengambil nomor dari fungsi ini. Kamu menutup berkasnya dan berkata akan bertanya dulu. Reaksi itu wajar. Yang perlu diperiksa adalah apa yang terjadi sesudahnya, karena “bertanya dulu” sering tidak pernah sampai ke siapa pun.') },
      { id: 'isi', title: 'Apa yang sampai, apa yang tertinggal', body:
        p('Komentar itu berhasil menyampaikan satu hal: pernah ada bahaya di sini. Sisanya kosong.') +
        anatomy('Komentar yang sama, dibaca pelan-pelan', 'Dua potongan yang terasa tegas, tetapi keduanya meninggalkan pertanyaan.',
          ['JANGAN DIUBAH.', 'Berlaku untuk seluruh fungsi atau satu baris saja? Untuk selamanya atau sampai sesuatu selesai?'],
          ['SUDAH JALAN.', 'Jalan menurut siapa, diuji dalam keadaan apa, dan sejak kapan?']) +
        p('Tanpa jawaban, pembaca berikutnya mengambil tafsir yang paling luas. Larangan untuk satu baris melebar menjadi larangan untuk satu fungsi, lalu satu berkas, lalu semua yang namanya mengandung kata “antrean”. Tidak ada rapat yang memutuskan pelebaran itu.') },
      { id: 'kenapa', title: 'Mengapa orang menulis larangan seperti itu', body:
        p('Mudah menuduh penulisnya malas. Coba bayangkan kemungkinan lain. Ia baru saja memperbaiki gangguan di jam sibuk. Ia sendiri belum yakin mengapa perbaikannya berhasil. Ia takut orang lain merapikan baris itu dan mengulang kejadian yang sama besok pagi.',
          'Maka ia menulis hal yang paling cepat melindungi loket. Dalam keadaan lelah, huruf besar terasa cukup. Penjelasan akan ditulis nanti, dan “nanti” itu tidak pernah kebagian giliran.',
          'Jadi komentar larangan lebih tepat dibaca sebagai catatan kejadian yang belum selesai ditulis. Tugas pembacanya melanjutkan catatan itu, selagi jejaknya masih bisa dicari.') },
      { id: 'membaca', title: 'Cara berdiri di depan larangan', body:
        p('Kamu tidak harus memilih antara melanggar dan mundur. Ada pekerjaan di tengah yang sama sekali tidak mengubah kelakuan program.') +
        ol(`${b('Baca fungsinya sampai habis.')} Tandai baris yang tidak kamu pahami. Sering kali yang gelap hanya dua atau tiga baris, dan sisanya biasa saja.`,
          `${b('Lihat riwayatnya.')} ${c('git blame')} menunjukkan kapan komentar itu masuk dan bersama perubahan apa. Pesan commit yang berdekatan kadang menyebut kejadiannya.`,
          `${b('Tanya satu orang yang mungkin ingat.')} Tanyakan kejadiannya: “Dulu apa yang rusak sampai ini ditulis?”`,
          `${b('Tulis dugaanmu.')} Misalnya, “sepertinya berkaitan dengan pergantian hari”. Dugaan tertulis bisa diuji. Rasa ngeri tidak bisa.`) +
        p('Setelah empat langkah itu, sebagian besar isi fungsi biasanya berubah dari wilayah terlarang menjadi kode biasa. Tinggal satu bagian kecil yang memang perlu dijaga.') },
      { id: 'pagar', title: 'Dari larangan ke pagar', body:
        p('Bandingkan dua komentar ini untuk fungsi yang sama:') +
        vs('Informasi yang diterima pembaca berikutnya', 'Larangan', 'Pagar',
          ['Jangan diubah', 'Baris 14: hari baru dihitung dari jam server'],
          ['Sudah jalan', 'Kalau diubah saat loket buka, nomor melompat'],
          ['Tanpa nama', 'Tanya tim antrean'],
          ['Tanpa akhir', 'Boleh dihapus setelah ada tes pergantian hari']) +
        p('Komentar kedua tetap melindungi. Bedanya, ia melindungi satu titik dan membebaskan sisanya. Orang yang hanya ingin menambah huruf C tahu bahwa ia boleh bekerja, asal tidak menyentuh baris 14.',
          'Pagar yang paling kuat adalah tes otomatis, karena ia berbunyi sendiri tanpa menunggu dibaca. Kalimat yang jelas sudah merupakan kemajuan besar sambil menunggu tes itu ada.') },
      { id: 'batas', title: 'Ketika larangannya memang benar', body:
        p('Ada larangan yang harus ditaati apa adanya. Berkas yang dihasilkan mesin akan tertimpa kalau kamu mengubahnya dengan tangan. Kunci rahasia dan format yang disepakati dengan pihak luar juga tidak boleh digeser sepihak. Bahkan untuk kasus ini, komentar yang baik tetap menyebut alasannya dan tempat mengubahnya dengan benar.',
          'Kalau kamu sedang terburu-buru dan tidak sempat menyelidiki, mundur juga keputusan yang sah. Hanya saja, jangan mundur dengan tangan kosong. Tinggalkan satu baris tentang apa yang sudah kamu cari dan apa yang belum ketemu. Orang berikutnya, yang mungkin kamu sendiri, akan mulai dari tempat yang lebih terang.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w29-02-kursor-berkedip-di-baris-yang-tepat',
    title: 'Kursor Sudah di Baris yang Tepat, Tanganmu Berhenti',
    excerpt: 'Perubahannya kecil, tempatnya ketemu, tetapi ada peringatan tanpa alasan di atasnya. Isi sepuluh menit pertama sebelum kamu maju atau mundur.',
    tags: ['Kode lama', 'Kebiasaan kerja'],
    lead: 'Kamu tahu persis apa yang harus diketik. Lima menit berlalu dan belum satu huruf pun masuk, karena seseorang yang tidak kamu kenal pernah menulis tiga kata dengan huruf besar.',
    sections: [
      { id: 'momen', title: 'Kenali momennya', body:
        p('Koperasi simpan pinjam meminta satu jenis simpanan baru untuk pelajar. Bunganya berbeda, selebihnya sama. Kamu menemukan fungsi penghitung bunga, dan di sana sudah berderet tiga jenis simpanan lama. Tinggal menambah satu cabang lagi.',
          'Lalu matamu naik sedikit: ' + c('// DO NOT TOUCH!!!') + '. Tiga tanda seru, tanpa keterangan.',
          'Ciri momen ini mudah dikenali. Kamu mulai menggulir naik-turun tanpa membaca. Kamu membuka tab lain. Kamu mendadak ingat ada tiket yang lebih mendesak. Tubuhmu sudah memutuskan untuk pergi, sementara kepalamu masih menyusun alasannya.') },
      { id: 'terjadi', title: 'Dua hal yang tercampur', body:
        p('Ada dua kekhawatiran yang datang bersamaan dan terasa seperti satu. Yang pertama tentang sistem: simpanan anggota bisa salah hitung. Yang kedua tentang dirimu: kalau rusak, semua orang akan melihat bahwa peringatannya jelas dan kamu tetap menyentuhnya.',
          'Kekhawatiran pertama bisa diperiksa dengan membaca dan menguji. Yang kedua hanya bisa dikurangi dengan melibatkan orang lain. Kalau keduanya dibiarkan bercampur, kamu mencoba meredakan rasa malu dengan membaca kode lebih lama, dan itu tidak pernah selesai.') +
        dots('Yang menahan tanganmu', 'Gambaran untuk membedakan rasanya, tanpa pengukuran.',
          ['Takut disalahkan', 5, 'Paling terasa, paling jarang diakui.'],
          ['Tidak tahu alasan larangan', 4, 'Bisa dicari hari ini juga.'],
          ['Tidak ada tes', 4, 'Kamu tidak akan tahu kalau ada yang bergeser.'],
          ['Perubahannya memang sulit', 1, 'Biasanya cuma beberapa baris.']) },
      { id: 'tanda', title: 'Kalimat yang patut dicurigai', body:
        p('Sebelum mundur, biasanya kamu mengucapkan salah satu dari ini kepada diri sendiri:') +
        ul('“Nanti kutanyakan dulu.” Kepada siapa, dan kapan? Kalau dua hal itu kosong, kamu sebenarnya sudah mundur.',
          '“Kubuat di tempat lain saja.” Kamu sedang menyiapkan aturan bunga kedua yang harus dirawat terpisah.',
          '“Kayaknya bisa diurus petugas dulu.” Pekerjaannya tidak hilang, hanya berpindah ke orang di meja depan.') +
        p('Ada juga tanda di arah sebaliknya: “Ah, paling komentar lama.” Mungkin benar. Tetapi kamu belum memeriksanya, dan keyakinan itu datang terlalu mudah.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        p('Sepuluh menit ini tidak mengubah kode sama sekali. Hasil akhirnya hanya satu kalimat: apa yang ditakutkan, dan bagaimana mengeceknya.') +
        story('Sebelum maju atau mundur', 'Pembagian menitnya contoh. Yang penting, setiap langkah menghasilkan catatan.',
          { at: 'Menit 0–3', title: 'Baca isi fungsinya', text: 'Tandai baris yang tidak bisa kamu jelaskan dengan bahasa biasa.' },
          { at: 'Menit 3–5', title: 'Buka riwayat komentar', text: 'Cari tanggal, penulis, dan pesan commit di sekitarnya.' },
          { at: 'Menit 5–7', title: 'Cari pemakainya', text: 'Siapa saja yang memanggil fungsi ini? Laporan? Cetak buku tabungan?' },
          { at: 'Menit 7–9', title: 'Tulis satu ketakutan', text: '“Kutakut bunga simpanan lama ikut berubah.”', tag: 'spesifik' },
          { at: 'Menit 10', title: 'Kirim ke satu orang', text: 'Bagikan catatannya dan minta dikoreksi.', mood: 'up' }) +
        p('Perhatikan perubahan yang terjadi pada menit kedelapan. “Jangan disentuh” berubah menjadi “bunga simpanan lama tidak boleh ikut berubah”. Yang kedua bisa dijadikan perbandingan: hitung sebelum dan sesudah untuk beberapa rekening contoh, lalu lihat apakah angkanya sama.') },
      { id: 'pesan', title: 'Pesan yang mudah dijawab', body:
        p('Bertanya “fungsi ini aman diubah tidak?” membuat orang lain ikut membeku. Tidak ada yang mau menjawab “aman” untuk kode yang tidak ia buka. Berikan sesuatu yang bisa disanggah:') +
        quote('“Aku mau menambah simpanan pelajar di fungsi hitung bunga. Komentar larangannya masuk bersamaan dengan perbaikan pembulatan dua tahun lalu. Dugaanku yang rapuh cuma bagian pembulatan, dan itu tidak kusentuh. Ada kejadian lain yang kamu ingat? Kalau belum ada kabar sampai besok siang, aku mulai dengan tes untuk tiga jenis yang lama.”') +
        p('Pesan itu menyebut perubahan, temuan, dugaan, dan langkah berikutnya. Langkah berikutnya pun aman, karena menulis tes tidak mengubah hitungan siapa pun.') },
      { id: 'kecuali', title: 'Saat berhenti memang tepat', body:
        p('Kalau hari ini tanggal pembagian bunga, jangan bereksperimen. Kalau kamu menemukan bahwa hasil fungsi itu dikirim ke pihak lain dengan format yang disepakati, libatkan mereka lebih dulu. Dan kalau permintaannya sendiri masih goyah, menunggu tidak merugikan siapa pun.',
          'Di luar itu, tujuan sepuluh menit pertama sederhana: ketika kamu menutup berkas itu nanti, kamu menutupnya dengan tahu lebih banyak daripada saat membukanya. Mundur dengan catatan masih bisa dilanjutkan besok. Mundur dengan perasaan akan mengulang adegan yang sama bulan berikutnya.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w29-03-peringatan-tanpa-alasan-mewariskan-takut',
    title: 'Peringatan Tanpa Alasan Hanya Mewariskan Rasa Takut',
    excerpt: 'Larangan bisa bertahan jauh lebih lama daripada bahayanya. Satu anak kalimat yang menyebut alasan cukup untuk mengubah takut menjadi hati-hati.',
    tags: ['Dokumentasi', 'Kerja tim'],
    lead: 'Di dapur sebuah kantor ada stopkontak berlakban dengan tulisan “jangan dicabut”. Tidak ada yang tahu mesin apa yang tersambung di ujungnya, jadi lakbannya terus diperbarui.',
    sections: [
      { id: 'prinsip', title: 'Larangan membawa bahaya tanpa alamat', body:
        p('Sebuah peringatan yang berguna menjawab dua pertanyaan: ada bahaya apa, dan letaknya di mana. Kebanyakan peringatan di kode hanya menjawab setengah dari yang pertama. Ia bilang ada bahaya, titik.',
          'Pembaca yang tidak tahu letaknya akan memperlakukan semuanya sebagai berbahaya. Itu pilihan yang masuk akal. Kalau seseorang berkata “ada satu anak tangga yang lapuk” tanpa menyebut nomornya, kamu akan menghindari seluruh tangga.',
          `Prinsipnya: ${b('peringatan tanpa alasan memindahkan rasa takut, tetapi tidak memindahkan pengetahuannya.')} Penulisnya tahu apa yang ia takutkan. Pembacanya hanya menerima takutnya.`) },
      { id: 'mengapa', title: 'Mengapa takut lebih awet daripada bahaya', body:
        p('Bahaya punya masa berlaku. Layanan pembayaran yang dulu rewel sudah diganti. Versi pustaka yang bermasalah sudah diperbarui. Mesin yang tersambung ke stopkontak dapur itu mungkin sudah dijual.',
          'Rasa takut tidak punya masa berlaku, karena tidak ada yang bisa memeriksa apakah syaratnya masih terpenuhi. Kalau alasannya tertulis, siapa pun bisa berkata, “Ini sudah tidak berlaku.” Kalau tidak tertulis, menghapus peringatan terasa seperti berjudi, sementara membiarkannya tidak pernah disalahkan.') +
        fig('Perjalanan sebuah peringatan', 'Alasan gugur di langkah kedua. Setelah itu hanya larangannya yang diteruskan.',
          row(node('Kejadian', 'Tiket ganda saat pergantian kursi'), arr(), node('Komentar', '“Jangan diubah”', true), arr(), node('Kebiasaan', 'Tim memutar lewat jalan lain'), arr(), node('Kepercayaan', '“Berkas itu memang keramat”'))) },
      { id: 'contoh', title: 'Satu anak kalimat yang mengubah segalanya', body:
        p('Ambil contoh aplikasi tiket kereta wisata. Di dalamnya ada jeda dua detik sebelum kursi dilepas kembali ke daftar. Komentarnya semula “jangan dihapus”. Setiap orang yang lewat merasa jeda itu memperlambat, lalu mundur karena larangannya.',
          'Bandingkan dengan beberapa tingkat kejelasan berikut:') +
        table(['Isi komentar', 'Yang bisa dilakukan pembaca'],
          ['“Jangan dihapus.”', 'Menghindar'],
          ['“Jangan dihapus, nanti rusak.”', 'Menghindar dengan lebih cemas'],
          ['“Pernah ada kursi terjual dua kali ketika jeda ini dihapus.”', 'Tahu kejadian yang harus dicegah'],
          ['Kalimat di atas, ditambah “karena layanan bayar terlambat mengirim kabar”', 'Tahu sebabnya, bisa mencari pengganti yang lebih baik'],
          ['Ditambah “hapus setelah kursi dikunci di basis data”', 'Tahu kapan larangan berakhir']) +
        p('Lompatan terbesar terjadi di baris ketiga. Sampai di sana kamu tidak butuh pemahaman mendalam, cukup ingatan tentang apa yang pernah terjadi. Itu sebabnya alasan tidak perlu menunggu penulisnya paham sepenuhnya.') },
      { id: 'lain', title: 'Berlaku juga di luar kode', body:
        p('Label obat yang baik menulis “habiskan walau sudah merasa sembuh” bersama alasannya, supaya orang tidak berhenti di hari ketiga. Petugas gudang yang diberi tahu “jangan ditumpuk lebih dari empat karena kardus terbawah penyok” akan mengerti sendiri bahwa barang ringan dalam peti kayu adalah kasus lain.',
          'Itulah manfaat kedua dari alasan. Selain meredakan takut, ia membuat orang bisa mengambil keputusan yang tepat pada keadaan yang tidak pernah dibayangkan penulisnya. Larangan polos hanya berlaku untuk hal yang persis sama. Alasan ikut berlaku untuk hal yang mirip.') },
      { id: 'patah', title: 'Di mana prinsip ini patah', body:
        ul(`${b('Saat darurat.')} Teriakan “jangan disentuh!” di depan kabel terkelupas sudah benar. Penjelasannya menyusul setelah semua orang mundur.`,
          `${b('Saat alasannya sensitif.')} Jangan menulis celah keamanan yang belum ditutup di komentar yang bisa dibaca banyak orang. Tulis bahwa alasannya ada, dan kepada siapa bertanya.`,
          `${b('Saat penjelasannya salah.')} Alasan yang keliru bisa lebih menyesatkan daripada kosong. Bedakan “sudah dipastikan” dan “dugaan”.`) +
        p('Batas yang lain soal panjang. Komentar sepanjang satu halaman jarang dibaca sampai habis. Satu kalimat di kode dan rincian di tiket atau catatan kejadian biasanya pembagian yang pas.') },
      { id: 'pakai', title: 'Uji peringatanmu sendiri', body:
        p('Kapan pun kamu hendak menulis “jangan”, sambung kalimatnya dengan “karena”. Kalau kamu tidak bisa melanjutkannya, tulis itu: “karena dulu berhenti rusak setelah baris ini ditambah, sebabnya belum diketahui”. Kejujuran semacam ini jauh lebih berguna daripada huruf besar.',
          'Lalu bayangkan orang yang membacanya dua tahun dari sekarang, saat kamu sudah pindah kerja. Kalau kalimatmu membuatnya tahu harus berhati-hati di sebelah mana, peringatan itu berhasil. Kalau ia hanya jadi enggan membuka berkasnya, yang kamu tinggalkan baru selembar lakban.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w29-04-berpengalaman-tidak-takut-kode-lama',
    title: 'Mitos: Programmer Berpengalaman Tidak Takut Kode Lama',
    excerpt: 'Dari luar, orang senior tampak membuka berkas tua tanpa ragu. Yang tidak terlihat adalah cara mereka mengubah rasa takut menjadi pertanyaan.',
    tags: ['Kode lama', 'Karier'],
    lead: 'Kamu gugup sebelum mengubah modul transfer, lalu melirik rekan senior yang mengetik dengan tenang. Kesimpulannya terasa jelas: suatu hari nanti rasa gugup itu akan hilang. Belum tentu.',
    sections: [
      { id: 'terasa', title: 'Mengapa mitos ini meyakinkan', body:
        p('Kamu melihat tangan mereka, tanpa melihat kepalanya. Dari kursi sebelah, orang berpengalaman membuka berkas yang ditakuti, mengubah sesuatu, lalu pergi makan siang. Pemeriksaan yang ia lakukan sebelum mengetik tidak tampak sebagai pemeriksaan. Ia seperti orang yang sedang membaca biasa.',
          'Cerita di kantor juga ikut membentuknya. Yang sering diceritakan ulang adalah penyelamatan yang nekat dan berhasil. Perubahan yang ditunda dua hari demi menulis tes tidak pernah menjadi cerita, padahal mungkin itulah yang membuat tidak ada kejadian.') },
      { id: 'sehat', title: 'Takut adalah tanda kamu mengerti akibatnya', body:
        p('Fungsi transfer di aplikasi bank dipakai banyak orang yang sedang membayar sekolah, sewa, dan utang. Merasa tegang sebelum mengubahnya berarti kamu bisa membayangkan mereka. Orang yang sama sekali tidak tegang mungkin sangat siap, mungkin juga belum tahu siapa yang memakai kode itu. Dari luar, keduanya terlihat serupa.',
          'Jadi rasa takut punya fungsi. Ia semacam lampu indikator di dasbor: menyala untuk memberi tahu ada yang perlu dicek. Menutup lampunya dengan stiker tidak memperbaiki mesin. Berhenti di pinggir jalan selamanya juga bukan cara memakai mobil.') },
      { id: 'beda', title: 'Yang berubah adalah langkah sesudahnya', body:
        p('Pengalaman mengubah apa yang dilakukan orang pada menit setelah rasa itu datang.') +
        vs('Rasa yang sama, pertanyaan yang berbeda', 'Berhenti di rasa', 'Lanjut ke pertanyaan',
          ['“Kode ini berbahaya.”', '“Apa persisnya yang bisa salah?”'],
          ['“Semoga tidak rusak.”', '“Bagaimana aku tahu dalam lima menit kalau rusak?”'],
          ['“Jangan sampai aku yang kena.”', '“Siapa yang merasakannya lebih dulu, dan apa yang ia lihat?”'],
          ['“Sudahlah, lain kali.”', '“Berapa kecil perubahan yang masih berguna?”']) +
        p('Pertanyaan kedua paling sering dilupakan. Kita sibuk mencegah kesalahan, padahal sebagian kerugian berasal dari lamanya kesalahan itu tidak diketahui. Saldo yang keliru selama lima menit dan saldo yang keliru selama tiga minggu adalah dua kejadian yang sangat berbeda, walau barisnya sama.') +
        fig('Dari rasa ke tindakan', 'Kalau jawabannya belum ada, pekerjaan berikutnya adalah membuat cara untuk tahu.',
          row(node('Takut', '“Transfer bisa dobel”'), arr(), ask('Bisa ketahuan cepat?'), arr('belum'), node('Buat cara tahu', 'Tes, log, atau hitungan pembanding', true), arr(), node('Baru ubah', 'Sekecil mungkin'))) },
      { id: 'biaya', title: 'Harga dari mempercayai mitos ini', body:
        p('Pertama, orang baru menyembunyikan kegugupannya. Mereka tidak bertanya karena mengira pertanyaannya membuka kekurangan. Akibatnya tim kehilangan peringatan paling murah yang ada: seseorang yang berkata “aku tidak yakin dengan baris ini”.',
          'Kedua, orang senior ikut terjebak. Setelah dikenal pemberani, sulit baginya untuk mengaku ragu. Ia mengambil perubahan besar sendirian, tanpa meminta mata kedua, demi menjaga gambaran yang tidak ia minta.',
          'Ketiga, tim salah berinvestasi. Kalau masalahnya dianggap soal nyali, solusinya adalah mencari orang bernyali. Kalau masalahnya dilihat sebagai kurangnya cara untuk tahu, solusinya tes, pemantauan, dan jalan mundur. Yang kedua bisa dipakai semua orang, termasuk yang baru masuk hari Senin.') },
      { id: 'ganti', title: 'Kepercayaan pengganti', body:
        p(`Coba pegang yang ini: ${b('orang berpengalaman menerjemahkan rasa takut menjadi hal yang bisa diperiksa.')} Kalau begitu, kamu tidak perlu menunggu bertahun-tahun. Kamu bisa mulai dari kalimat berikut setiap kali gugup:`) +
        quote('“Yang kutakutkan adalah [kejadian]. Kalau itu terjadi, yang pertama terlihat adalah [tanda]. Aku akan mengeceknya dengan [cara], dalam [waktu].”') +
        p('Untuk transfer tadi, isinya bisa berupa: “Yang kutakutkan adalah transfer tercatat dua kali. Tandanya ada dua baris dengan nomor referensi yang sama. Aku akan menghitungnya lima menit setelah rilis.” Rasa takutnya mungkin masih ada, tetapi sekarang ia punya pekerjaan.') +
        p('Kalimat itu juga enak dibagikan. Ketika seseorang yang lebih senior membacanya, ia bisa menambah satu tanda yang belum kamu pikirkan. Pengalaman berpindah lewat cara itu, sedikit demi sedikit.') },
      { id: 'benar', title: 'Kapan mitos ini ada benarnya', body:
        p('Ada kode yang memang tidak lagi menakutkan bagi seseorang karena ia sudah lama merawatnya, tesnya lengkap, dan rilisnya mudah ditarik. Ketenangannya di sana beralasan. Ketenangan itu melekat pada tempat tersebut, jadi orang yang sama bisa kembali gugup di sistem yang baru ia kenal.',
          'Ada pula takut yang berlebihan. Kalau kamu gemetar mengubah teks bantuan di halaman yang jarang dibuka, periksa sumbernya. Mungkin timmu menghukum kesalahan kecil terlalu keras. Itu masalah nyata, dan jawabannya ada di cara tim memperlakukan kesalahan, jauh dari urusan kemampuan membaca kode.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w29-05-memperbaiki-komentar-larangan',
    title: 'Memperbaiki Komentar Larangan dalam Setengah Jam',
    excerpt: 'Cari semua “jangan diubah” di proyekmu, lalu lengkapi dengan tiga jawaban. Contoh lengkapnya memakai fungsi ongkos kirim toko bahan kue.',
    tags: ['Dokumentasi', 'Kode lama'],
    lead: 'Pekerjaan ini tidak mengubah satu pun kelakuan program, jadi bisa dilakukan pada hari yang sibuk sekalipun. Hasilnya dirasakan oleh orang yang membuka berkas itu setelahmu.',
    sections: [
      { id: 'cari', title: 'Langkah 1: kumpulkan temuannya', body:
        p('Mulailah dengan satu pencarian di seluruh proyek. Sertakan variasi bahasa Indonesia dan Inggris, tanpa membedakan huruf besar dan kecil:') +
        pre('git grep -n -i -E "jangan (di)?(ubah|hapus|sentuh)|do not (touch|change|remove)|don.t touch"') +
        p('Hasilnya mungkin tiga baris, mungkin tiga puluh. Kalau banyak, jangan kerjakan semuanya. Pilih satu yang berada di kode yang akan disentuh bulan ini. Larangan di tempat yang tidak pernah dikunjungi bisa menunggu.',
          'Lewati juga berkas hasil pembangkitan otomatis. Di sana larangannya sudah tepat, dan alasannya biasanya tertulis di baris yang sama.') },
      { id: 'contoh', title: 'Contohnya: ongkos kirim toko bahan kue', body:
        p('Toko itu menjual tepung, cokelat, dan loyang ke seluruh kota. Pencarian tadi menemukan ini:') +
        pre('// jangan diubah!!\nconst berat = Math.ceil(total / 1000) + 1;') +
        p('Berat pesanan dibulatkan ke atas menjadi kilogram, lalu ditambah satu. Siapa pun yang membaca akan curiga pada angka satu itu. Kelihatannya seperti kesalahan, dan setiap pembaca berikutnya akan tergoda menghapusnya.') },
      { id: 'jejak', title: 'Langkah 2: cari jejaknya', body:
        p('Beri dirimu lima belas menit untuk mencari asal-usulnya, dari yang paling murah:') +
        ol(`${b('Riwayat baris.')} ${c('git log -L')} pada baris itu, atau ${c('git blame')}, menunjukkan kapan ${c('+ 1')} masuk.`,
          `${b('Pencarian isi.')} ${c('git log -S')} dengan potongan kodenya membantu kalau berkasnya pernah dipindah.`,
          `${b('Tiket di sekitar tanggal itu.')} Cari kata “ongkir” atau “kurir”.`,
          `${b('Satu orang.')} Tanya bagian pengiriman, karena mereka mungkin ingat kejadiannya lebih baik daripada tim teknis.`) +
        p('Misalkan hasilnya begini. Perubahan masuk pada bulan ketika toko mulai memakai kardus tebal. Bagian pengiriman menjelaskan bahwa kurir menimbang paket beserta kardusnya, dan toko sempat menombok selisih. Angka satu adalah berat kemasan yang dibulatkan.') },
      { id: 'tiga', title: 'Langkah 3: jawab tiga pertanyaan', body:
        table(['Pertanyaan', 'Jawaban untuk ongkir'],
          ['Apa yang rusak kalau ini diubah?', 'Ongkir yang ditagih lebih kecil daripada tagihan kurir.'],
          ['Siapa yang merasakannya lebih dulu?', 'Bagian keuangan, saat tagihan kurir datang.'],
          ['Kapan larangan ini boleh dicabut?', 'Setelah berat kemasan disimpan per jenis kardus.']) +
        p('Pertanyaan kedua sering terasa tidak penting. Justru dari sana kamu tahu seberapa lambat kerusakannya terlihat. Kalau yang pertama tahu adalah keuangan sebulan kemudian, kesalahan di baris ini akan menumpuk diam-diam.',
          'Sekarang tulis komentarnya, dan kalau bisa beri nama pada angkanya:') +
        pre('// Kurir menimbang paket beserta kardus. Tanpa tambahan ini\n// toko menombok selisih ongkir (terlihat di tagihan bulanan).\n// Hapus setelah berat kemasan disimpan per jenis kardus.\nconst KEMASAN_KG = 1;\nconst berat = Math.ceil(total / 1000) + KEMASAN_KG;') +
        p('Nama konstanta mengerjakan separuh pekerjaan komentar. Tidak ada lagi yang mengira angka satu itu salah ketik. Nilainya tetap sama, jadi hasil hitungan juga tetap sama.') },
      { id: 'buntu', title: 'Kalau jejaknya tidak ditemukan', body:
        p('Ini akan sering terjadi, dan tetap ada hasilnya. Tuliskan apa yang sudah dicari supaya orang berikutnya tidak mengulang dari nol:') +
        quote('“Alasan larangan ini belum diketahui. Dicari pada [tanggal] lewat riwayat git dan tiket, juga ditanyakan ke [bagian]. Masuk bersama perubahan [judul]. Belum ada tes. Kalau perlu diubah, bandingkan dulu hasilnya untuk pesanan contoh.”') +
        p('Tanggalnya jangan dilewatkan. Catatan “belum diketahui” dari bulan lalu dan dari lima tahun lalu mengundang tindakan yang berbeda.',
          'Hindari satu godaan: menebak alasan lalu menuliskannya seperti fakta. Kalau hanya dugaan, awali dengan kata “dugaan”.') },
      { id: 'selesai', title: 'Periksa sebelum disimpan', body:
        checks('Komentar larangan yang sudah beres',
          'Menyebut kejadian yang dicegah, dengan bahasa yang dipahami orang luar tim.',
          'Menunjuk baris tertentu, tidak menyapu seluruh berkas.',
          'Menyebut siapa yang pertama merasakan kalau rusak.',
          'Punya syarat kapan boleh dihapus, atau tanggal pencarian kalau belum tahu.',
          'Membedakan fakta dan dugaan.',
          'Perubahan ini hanya menyentuh komentar dan nama, hasil hitungannya tetap.') +
        p('Kirim sebagai perubahan tersendiri agar mudah ditinjau. Peninjau yang sudah lama di tim kadang menambahkan satu kalimat yang tidak ada di mana pun. Kalimat itu saja sudah membayar setengah jam yang kamu pakai.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w29-06-berkas-keramat-di-timmu',
    title: 'Berkas Keramat di Timmu: Dari Mana Takutnya Datang?',
    excerpt: 'Hampir setiap proyek punya satu berkas yang dihindari semua orang. Lima pertanyaan untuk memisahkan kejadian nyata dari cerita yang diwariskan.',
    tags: ['Kerja tim', 'Kode lama'],
    lead: 'Coba sebut satu berkas yang membuat rapat mendadak hening ketika namanya muncul. Kalau kamu langsung ingat julukannya, tulisan ini tentang berkas itu.',
    sections: [
      { id: 'julukan', title: 'Mulai dari julukannya', body:
        p('Kode yang ditakuti sering punya nama kedua. “Si mesin lama.” “Kotak hitam.” “Berkas yang itu.” Julukan memberi petunjuk tentang hubungan tim dengan kodenya. Nama yang bernada gelap menandakan orang tidak tahu isinya. Nama yang bernada bercanda bisa berarti isinya diketahui dan melelahkan.',
          'Tulis nama berkasnya, julukannya, dan kapan terakhir kali seseorang mengubahnya dengan sengaja. Riwayat git bisa menjawab yang terakhir. Lalu jawab lima pertanyaan berikut tentang berkas itu. Jawab untuk satu berkas saja, karena jawaban untuk “kode lama secara umum” tidak akan menuntun ke mana-mana.') },
      { id: 'lima', title: 'Lima pertanyaan', body:
        ol(`${b('Kejadian apa yang membuatnya ditakuti?')} Usahakan menyebut waktu dan akibatnya. “Pernah kacau” belum dihitung sebagai jawaban.`,
          `${b('Siapa yang melihat kejadian itu sendiri?')} Apakah orangnya masih di tim, atau kamu mendengarnya dari seseorang yang juga mendengar?`,
          `${b('Bagian mana yang benar-benar rapuh?')} Satu fungsi, satu kolom, atau seluruh berkas?`,
          `${b('Apa yang dilakukan tim untuk menghindarinya?')} Menyalin kode, menolak permintaan, menyuruh orang mengurusnya dengan tangan?`,
          `${b('Kalau ada yang rusak di sana, berapa lama sampai kalian tahu?')} Menit, hari, atau menunggu pengguna menelepon?`) +
        p('Pertanyaan pertama dan kedua mencari sumber. Tiga sisanya mencari keadaan sekarang. Keduanya bisa sangat berbeda.') },
      { id: 'arti', title: 'Apa yang ditunjukkan jawabanmu', body:
        table(['Pola jawaban', 'Kemungkinan artinya', 'Arah yang cocok'],
          ['Kejadiannya jelas, saksinya ada', 'Takutnya berdasar', 'Rekam ceritanya sebelum saksinya pindah'],
          ['Kejadiannya kabur, saksinya tidak ada', 'Yang tersisa mungkin tinggal kebiasaan', 'Baca kodenya dengan mata baru'],
          ['Bagian rapuhnya kecil', 'Larangannya terlalu lebar', 'Pagari satu titik, bebaskan sisanya'],
          ['Semua bagian terasa rapuh', 'Belum ada yang memetakan', 'Mulai dari satu masukan dan satu hasil'],
          ['Baru tahu rusak setelah lama', 'Masalah utamanya di pemantauan', 'Buat cara tahu lebih cepat dulu']) +
        p('Satu berkas bisa cocok dengan dua baris sekaligus. Itu wajar. Perhatikan baris mana yang membuatmu paling tidak nyaman, karena biasanya di situlah pekerjaan yang selama ini dihindari.') },
      { id: 'cerita', title: 'Memeriksa cerita tanpa mempermalukan orang', body:
        p('Bayangkan sistem peminjaman alat di laboratorium kampus. Semua orang bilang modul jadwalnya “pernah menghapus semua data”. Setelah ditelusuri, yang terjadi bertahun-tahun lalu adalah tampilan kalender kosong selama satu sore. Datanya utuh. Cerita itu membesar sedikit setiap kali diceritakan, tanpa ada yang berniat melebih-lebihkan.') +
        iceberg('Kalimat “jangan sentuh modul jadwal”', 'Bagian bawah hanya muncul kalau ada yang bertanya dengan ramah.', '“Pernah menghapus semua data”',
          'Kalendernya kosong satu sore', 'Datanya ternyata utuh', 'Orang yang memperbaikinya sudah pindah', 'Penyebabnya satu filter tanggal') +
        p('Kalau menemukan hal seperti ini, hindari kalimat “ternyata kalian salah”. Coba, “Aku menelusuri kejadian itu, dan kelihatannya yang bermasalah cuma filter tanggalnya. Ada yang ingat hal lain?” Kamu membuka pintu, dan orang yang punya potongan cerita bisa ikut masuk.',
          'Bisa juga hasilnya terbalik. Kejadiannya ternyata lebih buruk daripada cerita yang beredar. Kabar itu pun berharga, karena sekarang tim tahu persis apa yang harus dijaga.') },
      { id: 'diri', title: 'Lalu lihat bagianmu sendiri', body:
        p('Pertanyaan yang lebih pribadi: pernahkah kamu ikut meneruskan ketakutan ini? Mungkin saat menyambut rekan baru, kamu berkata, “Pokoknya jangan sentuh yang itu.” Niatnya melindungi. Hasilnya, satu orang lagi menerima larangan tanpa alasan.',
          'Kalau iya, ada cara mudah menebusnya. Pada kesempatan berikutnya, tambahkan apa yang kamu tahu dan apa yang tidak: “Aku menghindarinya karena belum paham bagian tanggalnya. Belum pernah kulihat rusak sendiri.” Rekan baru itu mendapat gambaran yang jujur, dan mungkin justru ia yang punya waktu untuk memeriksanya.') },
      { id: 'langkah', title: 'Satu langkah berikutnya', body:
        p('Pilih satu pertanyaan dari daftar tadi yang jawabannya paling kosong, lalu cari jawabannya dalam waktu maksimal setengah jam. Kamu belum perlu mengubah kode. Tulis hasilnya di tempat yang akan dilihat orang ketika membuka berkas itu, misalnya komentar di bagian atas atau catatan singkat di sebelahnya.',
          'Berkas itu mungkin tetap ditakuti setelahnya. Bedanya, sekarang takutnya punya alamat, dan hal yang punya alamat bisa didatangi.') },
    ],
  },
];
