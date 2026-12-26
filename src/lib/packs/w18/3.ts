import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, receipt, dots, cycle, fig, row, node, arr, ask } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w18-13-sepuluh-alasan-satu-gangguan',
    title: 'Sepuluh Alasan Kecil untuk Satu Gangguan Besar',
    excerpt: 'Setiap laporan punya penjelasan sendiri yang terdengar cukup. Baru ketika dijajarkan, polanya terlihat. Begini cara melihatnya sebelum telepon berdering.',
    tags: ['Gangguan', 'Pemantauan'],
    lead: 'Token listrik tidak keluar. Yang pertama, kamu kira salah nomor meter. Yang kedua, banknya sedang lambat. Yang ketiga, pembelinya kurang sabar. Tiga penjelasan bagus, dan ketiganya keliru.',
    sections: [
      { id: 'cukup', title: 'Penjelasan yang terlalu mudah ditemukan', body:
        p('Aplikasi penjualan token listrik menerima banyak keluhan setiap hari, dan sebagian besar memang sepele. Karena itu, tim yang berpengalaman punya persediaan penjelasan. Nomor meter tertukar. Pembayaran masih diproses. Pesan masuk ke folder lain.',
          'Persediaan itu membuatmu cepat, sekaligus membuatmu rentan. Untuk satu laporan, hampir selalu ada penjelasan yang cocok. Begitu cocok, otak berhenti mencari. Laporan berikutnya mendapat penjelasan berikutnya, dan tidak ada momen ketika semua penjelasan itu diperiksa bersama-sama.',
          'Padahal peluangnya berubah seiring jumlah. Satu orang salah memasukkan nomor meter itu lumrah. Sepuluh orang dari empat kota, dalam setengah jam yang sama, masing-masing dengan kesalahan pribadinya, itu cerita yang berat dipercaya. Satu sebab bersama jauh lebih sederhana.') },
      { id: 'datang', title: 'Bentuknya muncul bertahap', body:
        story('Setengah jam di kotak masuk', 'Jam dan jumlah contoh. Perhatikan jarak antarpesan yang makin pendek.',
          { at: '19.05', title: 'Laporan pertama', text: 'Token tidak keluar. Diminta menunggu lima belas menit.' },
          { at: '19.17', title: 'Laporan kedua', text: 'Kota lain, bank lain. Diminta mengecek nomor meter.' },
          { at: '19.24', title: 'Laporan kelima', text: 'Petugas mulai menyalin balasan yang sama.', tag: 'Tanda jelas' },
          { at: '19.31', title: 'Laporan kesepuluh', text: 'Empat kota. Baru sekarang seseorang menghitungnya.', mood: 'down' },
          { at: '19.33', title: 'Telepon berdering', text: 'Agen terbesar bertanya apakah kalian sudah tahu.', mood: 'down' }) +
        p('Tidak ada satu titik yang terasa seperti ledakan. Setiap pesan hanya sedikit lebih buruk daripada sebelumnya, sehingga setiap pesan bisa ditoleransi. Ketika telepon datang, semua informasinya sudah ada di kotak masuk sejak enam belas menit sebelumnya, tersebar di beberapa percakapan.') +
        p('Coba bayangkan setiap pesan itu diterima orang yang berbeda, seperti yang umum terjadi pada pergantian giliran. Orang yang menerima laporan kesepuluh bisa saja dengan jujur menganggapnya sebagai laporan pertama. Baginya, malam itu baru dimulai.') },
      { id: 'celah', title: 'Tidak ada yang bertugas menjumlahkan', body:
        p('Kalau diusut, biasanya tidak ada orang yang lalai. Petugas pertama membalas tiga pesan, petugas kedua empat, akun media sosial menerima sisanya. Masing-masing melihat angka kecil. Pengembang mendengar ringkasan lisan: “Ada beberapa yang ngeluh token.”',
          'Yang kurang adalah satu tempat dan satu orang. Tempat untuk menaruh semua laporan berdampingan, dan orang yang pekerjaannya melihat keseluruhannya. Tanpa keduanya, sebuah tim bisa berisi orang teliti semua dan tetap terlambat.') +
        iceberg('Yang dilihat tiap orang dan yang ada', 'Tiap petugas jujur ketika berkata bahwa laporannya hanya beberapa.', '“Cuma ada tiga di tempatku”',
          'Empat laporan di petugas sebelah', 'Tiga komentar di media sosial', 'Pembeli yang mencoba lagi dan membayar dua kali', 'Ratusan pembelian tertahan di catatan sistem') },
      { id: 'jajar', title: 'Cara menjajarkan dalam beberapa menit', body:
        p('Kamu tidak butuh alat khusus. Satu lembar bersama sudah cukup, dengan satu baris untuk satu laporan.') +
        table(['Jam kejadian', 'Tempat', 'Keluhan asli', 'Bank'],
          ['19.02', 'Solo', '“Token ga keluar”', 'A'],
          ['19.14', 'Medan', '“Udah bayar, nomornya kosong”', 'B'],
          ['19.20', 'Solo', '“SMS token belum masuk”', 'C'],
          ['19.21', 'Palu', '“Riwayatnya proses terus”', 'A']) +
        p('Baca lembar itu ke bawah, per kolom, dengan dua pertanyaan. Kolom mana yang ' + b('berbeda-beda') + '? Kota dan bank berbeda, jadi keduanya kemungkinan bisa dicoret. Kolom mana yang ' + b('sama') + '? Semuanya sudah membayar dan semuanya tidak menerima nomor token, sejak sekitar pukul tujuh.',
          'Dua jawaban itu sudah mengubah pekerjaanmu. Kamu berhenti memeriksa nomor meter satu per satu dan mulai melihat bagian yang mengambil nomor token setelah pembayaran.') +
        p('Usahakan lembarnya tetap kecil. Empat atau lima kolom cukup, dan isinya disalin apa adanya. Begitu orang diminta mengisi dua belas kolom, mereka akan kembali menulis di percakapan masing-masing.') },
      { id: 'ucap', title: 'Kalimat yang mengubah keadaan', body:
        p('Setelah polanya terlihat, seseorang harus mengucapkannya. Ini sering tertunda karena tidak ada yang ingin terdengar berlebihan. Pakai kalimat yang berisi hitungan, tanpa kata sifat:') +
        quote('“Empat laporan sejak pukul 19.02, tiga kota, tiga bank. Semua sudah bayar, semua belum dapat token. Aku memperlakukannya sebagai satu gangguan.”') +
        p('Orang bisa memeriksa kalimat itu. Kalau ternyata kamu keliru, satu catatan di server akan membuktikannya, dan kalian membubarkan diri lagi tanpa kerugian berarti.') },
      { id: 'batas', title: 'Pola yang menipu', body:
        p('Menjajarkan juga bisa menghasilkan pola palsu. Kalau kamu mencari cukup lama, sepuluh keluhan apa pun akan punya kesamaan. Semua pelapor memakai Android, misalnya, mungkin hanya karena hampir semua penggunamu memang memakai Android.',
          'Karena itu, bandingkan dengan keadaan biasa. Berapa keluhan token pada jam yang sama kemarin? Apakah kesamaan yang kamu temukan juga dimiliki orang yang berhasil? Kalau pembeli yang berhasil punya ciri yang sama persis, ciri itu tidak menjelaskan apa-apa.',
          'Pola adalah alasan untuk memeriksa dengan serius. Penyebabnya tetap harus dibuktikan.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w18-14-empat-cabang-jam-yang-sama',
    title: 'Empat Cabang Mengeluh pada Jam yang Sama',
    excerpt: 'Pesan berhenti berupa cerita dan berubah menjadi hitungan. Kenali saat laporan terpisah menjadi satu gangguan, lalu jalani sepuluh menit pertamanya.',
    tags: ['Gangguan', 'Kerja tim'],
    lead: '“Delapan. Dari empat cabang.” Tidak ada penjelasan, tidak ada tangkapan layar. Rekanmu di layanan anggota sudah berhenti meneruskan pesan dan mulai menghitung.',
    sections: [
      { id: 'momen', title: 'Saat cerita berubah menjadi angka', body:
        p('Jaringan pusat kebugaran ini memakai aplikasimu untuk membuka pintu. Anggota menunjukkan kartu di HP, pintu berbunyi, mereka masuk. Sejak pukul enam sore ada yang tertahan di luar. Kamu sudah memberi alasan untuk masing-masing: keanggotaannya habis, layarnya terlalu gelap, pembaca kartunya kotor.',
          'Lalu datang pesan yang isinya hanya hitungan. Orang yang mengirimnya baru saja mengerjakan sesuatu yang tidak diminta siapa pun, yaitu melihat semua pesan sekaligus. Hargai itu, karena ia sedang memberi tahu bahwa alasan-alasanmu sudah habis masa berlakunya.') +
        chat('Pesan yang mengubah arah', 'Baris terakhir jauh lebih pendek daripada yang lain, dan isinya paling banyak.',
          { who: 'Layanan anggota', text: 'Ada yang ga bisa masuk di cabang utara.' },
          { who: 'Kamu', text: 'Mungkin masa anggotanya habis?', me: true },
          { who: 'Layanan anggota', text: 'Ada lagi, cabang selatan. Baru perpanjang kemarin.' },
          { who: 'Kamu', text: 'Coba terangin layarnya.', me: true },
          { who: 'Layanan anggota', text: 'Delapan. Dari empat cabang.' }) },
      { id: 'terjadi', title: 'Apa yang sebenarnya berubah', body:
        p('Dari sisi sistem, mungkin tidak ada yang berubah sejak pukul enam. Pintu menolak dengan cara yang sama dari tadi. Yang berubah adalah pengetahuan kalian.',
          'Empat cabang berarti empat pintu, empat pembaca kartu, dan empat jaringan internet. Agar semuanya rusak sendiri-sendiri pada sore yang sama dibutuhkan kebetulan yang luar biasa. Satu-satunya hal yang mereka pakai bersama adalah layanan pusat yang memutuskan boleh atau tidaknya seseorang masuk. Hitungan tadi memindahkan kecurigaan dari pintu ke pusat, tanpa perlu membuka satu baris kode.') },
      { id: 'tanda', title: 'Tanda kamu sudah sampai di titik ini', body:
        ul('Kamu baru saja mengirim balasan yang isinya hampir sama untuk ketiga kalinya.',
          'Alasanmu makin spesifik: “mungkin layarnya terlalu gelap untuk pembaca jenis itu”.',
          'Laporan baru membantah alasan sebelumnya, misalnya anggota yang baru memperpanjang kemarin.',
          'Orang di layanan anggota berhenti bertanya dan mulai menomori.') +
        p('Tanda kedua paling jujur. Ketika penjelasan harus dibuat makin rumit supaya tetap cocok, biasanya penjelasannya yang salah.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah pesan itu', body:
        ol(b('Ucapkan bahwa ini satu gangguan.') + ' Tulis di grup dengan jam mulai yang kalian ketahui. Semua orang berhenti menangani kasusnya sendiri-sendiri.',
          b('Hentikan saran perorangan.') + ' Minta layanan anggota tidak lagi menyuruh orang mengganti kecerahan layar atau memasang ulang aplikasi.',
          b('Beri petugas pintu sebuah izin.') + ' Tanyakan kepada pengelola apakah anggota boleh masuk dengan menunjukkan nama dan dicatat di kertas.',
          b('Buka catatan layanan pusat.') + ' Cari penolakan pertama dan alasan yang tertulis di sana.',
          b('Hubungi orang yang akan segera menelepon.') + ' Pengelola cabang lebih tenang mendengar kabar darimu daripada mendengarnya dari anggota yang marah.') +
        vs('Isi balasan sebelum dan sesudah', 'Kasus terpisah', 'Satu gangguan',
          ['“Coba terangkan layarnya”', '“Ada kendala di sistem kami”'],
          ['“Mungkin masa anggota habis”', '“Tunjukkan nama ke petugas”'],
          ['Tiap petugas punya jawaban', 'Satu kalimat untuk semua']) },
      { id: 'jejak', title: 'Jangan buang laporan yang sudah kamu jawab', body:
        p('Setelah semuanya dinyatakan sebagai satu gangguan, balasan-balasan lamamu masih tersisa di HP orang. Anggota cabang utara tadi mungkin sedang mencari bukti pembayaran karena kamu menyebut masa keanggotaannya habis. Anggota cabang selatan mungkin sudah pulang.',
          'Minta layanan anggota mengirim satu ralat kepada mereka: masalahnya ada di sistem, keanggotaan mereka baik-baik saja, dan petugas bisa membantu di pintu. Pesan ini pendek, dan mencegah kerugian kecil yang tidak perlu.',
          'Laporan lama juga bahan penyelidikan yang bagus. Orang pertama yang mengeluh pukul enam mungkin memberi petunjuk tentang waktu mulainya. Kumpulkan jam dan cabangnya di satu tempat, lalu cocokkan dengan catatan layanan pusat. Kalau penolakan pertama tercatat jauh sebelum keluhan pertama, kamu baru saja tahu berapa lama gangguan itu berjalan tanpa terdengar.') },
      { id: 'telepon', title: 'Kalau telepon datang lebih dulu', body:
        p('Kadang pengelola menelepon sebelum kamu selesai menghitung. Pertanyaannya hampir pasti, “Kalian tahu tidak?” Jangan membela diri dengan menceritakan laporan-laporan sebelumnya. Ia butuh keadaan sekarang.') +
        quote('“Sudah, Pak. Ada empat cabang yang kena sejak sekitar pukul enam. Penyebabnya belum ketemu. Sementara ini petugas boleh mencatat nama dan mempersilakan masuk? Saya telepon lagi pukul [jam].”') +
        p('Ada fakta, ada pengakuan tentang yang belum diketahui, ada permintaan yang bisa langsung dijawab, dan ada janji waktu. Tepati janji itu sekalipun belum ada kemajuan.',
          'Kalau yang kamu ketahui baru satu cabang, katakan satu cabang. Menambah angka supaya terdengar sigap akan merusak kepercayaan ketika hitungannya dicocokkan nanti malam.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w18-15-melihat-laporan-berjajar',
    title: 'Pola Baru Terlihat Saat Laporan Dijajarkan',
    excerpt: 'Dibaca satu per satu, setiap laporan masuk akal. Dijajarkan, ia membentuk pola tempat, waktu, dan kesamaan. Pahami alasannya dan batas-batasnya.',
    tags: ['Data', 'Pemantauan'],
    lead: 'Seorang bidan melihat satu balita diare dan memberi oralit. Petugas puskesmas yang melihat sembilan catatan serupa dari satu kampung akan pergi memeriksa sumurnya.',
    sections: [
      { id: 'sumur', title: 'Dua orang, dua pekerjaan', body:
        p('Bidan itu tidak keliru. Untuk satu anak, oralit memang tindakan yang tepat, dan banyak penyebab biasa yang bisa menjelaskannya. Petugas puskesmas juga tidak lebih pintar. Ia hanya duduk di tempat yang mengumpulkan catatan dari banyak bidan.',
          'Pertanyaan yang bisa dijawab berubah bersama tempat duduknya. Dari satu kasus, kamu bertanya, “Apa yang terjadi pada orang ini?” Dari sembilan kasus berjajar, kamu bisa bertanya, “Apa yang mereka pakai bersama?” Pertanyaan kedua tidak bisa diajukan kepada satu laporan, sebaik apa pun laporannya ditulis.') },
      { id: 'alasan', title: 'Mengapa satu per satu selalu menipu', body:
        p('Dalam gangguan, setiap potongan datang dengan konteksnya sendiri, dan konteks itu menyediakan alasan. Ambil aplikasi pelacakan paket. Paket ke Jayapura belum bergerak, tentu karena jauh. Paket ke Bandung tertahan, mungkin karena hujan. Paket ke alamat gang sempit, mungkin kurirnya tersesat.',
          'Semua alasan itu menjelaskan ' + b('perbedaan') + ' antarpaket. Tidak satu pun menjelaskan ' + b('kesamaannya') + ', yaitu bahwa status ketiganya berhenti pada menit yang hampir sama. Selama laporan dibaca terpisah, kesamaan itu tidak muncul di layar siapa pun.') +
        fig('Tiga alasan atau satu sebab?', 'Alasan di atas terasa lebih akrab. Yang di bawah lebih hemat.',
          row(node('Jayapura', 'jauh'), node('Bandung', 'hujan'), node('Gang sempit', 'tersesat')),
          row(node('Status berhenti 13.40', 'di ketiga paket'), arr(), node('Pembaruan status macet', 'satu sebab', true))) },
      { id: 'tiga', title: 'Tiga hal yang dicari', body:
        p('Saat laporan sudah berdampingan, cari dalam urutan ini.') +
        dots('Seberapa kuat tiap petunjuk', 'Penilaian kasar untuk membandingkan, tanpa pengukuran.',
          ['Keluhan sama, tempat jauh', 5, 'Sulit dijelaskan oleh sebab setempat.'],
          ['Jarak antarpesan memendek', 4, 'Keadaannya sedang memburuk atau meluas.'],
          ['Mulai pada waktu yang sama', 4, 'Ada peristiwa yang bisa dicari.'],
          ['Kata-katanya mirip', 2, 'Orang bisa meniru keluhan orang lain.']) +
        p('Petunjuk pertama kuat karena jarak menghapus banyak alasan sekaligus. Hujan di Bandung tidak mengenai Jayapura. Semakin berbeda pelapornya, semakin sedikit yang mereka miliki bersama, dan semakin sempit tempat yang perlu kamu cari.') +
        p('Petunjuk kedua perlu dibaca bersama jam ramainya. Keluhan yang makin rapat pada pukul tujuh malam bisa berarti kerusakannya meluas, bisa juga berarti orang baru pulang kerja dan membuka aplikasi. Bandingkan dengan jumlah pengguna aktif pada jam itu sebelum menyimpulkan.') },
      { id: 'orang', title: 'Penjumlah adalah tugas yang harus diberi nama', body:
        p('Kalau semua orang bisa menjumlahkan, biasanya tidak ada yang melakukannya. Setiap orang sibuk dengan antreannya dan menganggap orang lain akan sadar. Karena itu sebut satu nama untuk setiap giliran kerja. Pekerjaannya kecil: setiap setengah jam melihat semua saluran, menghitung keluhan serupa, dan berkata sesuatu kalau ada yang ganjil.',
          'Ia tidak harus orang teknis. Petugas layanan pelanggan sering lebih baik di sini, sebab ia mengenal rasa hari yang biasa. Ketika ia berkata, “Kok hari ini banyak yang tanya paket,” itu perbandingan dengan ratusan hari lain yang tersimpan di kepalanya.') +
        p('Supaya tugas itu berjalan, beri ia satu lembar untuk mencatat dan satu orang untuk dihubungi. Penjumlah yang melihat pola tetapi tidak tahu harus menyampaikannya kepada siapa akan berakhir sebagai orang yang berkata, “Sebenarnya aku sudah curiga dari tadi.”') },
      { id: 'mesin', title: 'Mesin juga menjumlahkan, dengan syarat', body:
        p('Alat pemantauan mengerjakan hal yang sama terhadap catatan sistem. Ia mengelompokkan kegagalan yang serupa dan memberi tahu ketika jumlahnya melewati batas. Ini lebih cepat daripada menunggu manusia melapor.') +
        table(['Penjumlah', 'Kuat dalam', 'Buta terhadap'],
          ['Alat pemantauan', 'Kegagalan yang tercatat', 'Hasil salah yang dianggap berhasil'],
          ['Orang', 'Keluhan yang ganjil atau baru', 'Orang yang tidak melapor']) +
        p('Contohnya paket tadi. Kalau pembaruan status berhenti tanpa menghasilkan galat, alat yang hanya menghitung galat akan tetap hijau. Keluhan manusia yang membukanya. Jadi pakai keduanya, dan jangan biarkan layar hijau membatalkan sembilan keluhan yang seragam.') },
      { id: 'batas', title: 'Di mana cara ini melemah', body:
        p('Kalau aplikasimu dipakai sedikit orang, laporan berjajar mungkin tidak pernah lebih dari dua. Jangan menunggu pola. Dengan pengguna sedikit, tanyakan langsung kepada satu atau dua orang lain apakah mereka mengalami hal serupa.',
          'Pola juga bisa lahir dari cara mengumpulkan. Kalau hanya cabang ibu kota yang punya nomor pengaduan, semua laporan akan berasal dari ibu kota, dan kesimpulan “hanya terjadi di sana” akan keliru. Sebelum menafsirkan tempat, tanyakan siapa saja yang sebenarnya punya cara untuk melapor.',
          'Percobaan kecil untuk besok: ambil keluhan dari tujuh hari terakhir, salin ke satu lembar, lalu urutkan menurut jam kejadian. Dua puluh menit saja. Lihat apakah ada kelompok yang waktu itu lolos dari perhatian kalian.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w18-16-kalau-parah-pasti-menelepon',
    title: 'Mitos: Kalau Memang Parah, Pasti Ada yang Menelepon',
    excerpt: 'Telepon yang sepi terasa seperti tanda aman. Padahal telepon datang paling akhir, setelah banyak orang gagal diam-diam. Ini alarm yang sebaiknya dipasang.',
    tags: ['Pemantauan', 'Layanan pelanggan'],
    lead: 'Apotek daring itu tidak menerima satu pun pesanan resep sejak siang. Tidak ada yang curiga, sebab telepon juga tidak berbunyi. Hari yang tenang, kata semua orang.',
    sections: [
      { id: 'percaya', title: 'Dari mana kepercayaan ini datang', body:
        p('Setiap orang yang pernah menangani gangguan besar ingat teleponnya. Suaranya, jamnya, kalimat pembukanya. Karena gangguan besar selalu disertai telepon di ingatan kita, mudah sekali membaliknya: tidak ada telepon berarti tidak ada gangguan besar.',
          'Logikanya bocor di satu tempat. Yang kita ingat adalah gangguan yang ' + b('ketahuan') + ' lewat telepon. Gangguan yang merugikan orang tanpa ada yang menelepon tidak menjadi kenangan. Kita tidak pernah tahu bahwa itu terjadi, atau baru tahu dari angka penjualan sebulan kemudian.',
          'Kepercayaan ini juga murah. Memasang pemantauan butuh waktu, sedangkan telepon sudah ada di meja.') },
      { id: 'jalan', title: 'Perjalanan panjang sebelum telepon', body:
        p('Ikuti satu pembeli di apotek tadi. Ia mengunggah foto resep, lalu layarnya berputar. Lihat berapa hal yang akan ia coba sebelum mencari nomor telepon.') +
        story('Sebelum satu telepon berbunyi', 'Contoh urutan. Sebagian besar orang berhenti di langkah ketiga.',
          { at: '13.00', title: 'Mencoba lagi', text: 'Foto diunggah ulang, dua kali. Tetap berputar.' },
          { at: '13.05', title: 'Menyalahkan sinyal', text: 'Pindah ke dekat jendela, mencoba sekali lagi.' },
          { at: '13.10', title: 'Pergi', text: 'Membeli obat di apotek ujung jalan.', mood: 'down', tag: 'Tak terdengar' },
          { at: '13.40', title: 'Yang gigih mengirim pesan', text: 'Masuk ke antrean percakapan, menunggu giliran.' },
          { at: '14.20', title: 'Satu orang menelepon', text: 'Ibunya butuh obat rutin dan tidak ada apotek lain di dekatnya.', mood: 'down' }) +
        p('Penelepon itu mewakili semua orang yang sudah menyerah sejak pukul satu. Ia menelepon karena tidak punya pilihan lain. Artinya alarm berupa telepon paling lambat berbunyi, dan yang membunyikannya adalah orang yang keadaannya paling sulit.') },
      { id: 'harga', title: 'Harga menjadikan telepon sebagai alarm', body:
        receipt('Struk satu siang yang tenang', 'Baris pertama dibayar pengguna, sisanya menyusul ke pihakmu.', 'Kepercayaan yang harus dibangun lagi',
          ['Lebih dari satu jam gagal', 'Dibayar pembeli'],
          ['Pembeli yang pindah', 'Mungkin tidak kembali'],
          ['Jejak yang tertimbun', 'Pencarian lebih lama'],
          ['Penelepon pertama', 'Sudah kesal sejak kata pertama']) +
        p('Ada pula beban yang tidak adil. Pengguna yang menelepon sedang mengerjakan pemantauan untuk tim, dengan pulsanya sendiri, di tengah urusannya sendiri. Mereka tidak pernah menyetujui tugas itu.') },
      { id: 'tenang', title: 'Cara menguji hari yang terasa tenang', body:
        p('Kamu bisa memeriksa ketenangan dalam satu menit. Buka jumlah pesanan hari ini sampai jam sekarang, lalu bandingkan dengan hari yang sama pekan lalu. Kalau angkanya mirip, harimu memang tenang. Kalau pesanan turun tajam dan telepon tetap sepi, kamu sedang melihat gangguan yang belum bersuara.',
          'Pakai hari yang sebanding. Senin dibandingkan dengan Senin, dan tanggal merah dibandingkan dengan tanggal merah. Apotek daring biasanya ramai pada awal pekan, sehingga membandingkan Senin dengan Minggu akan membuatmu tenang atau panik tanpa alasan.',
          'Lakukan ini sesudah setiap rilis, bahkan sebelum alarm otomatis tersedia. Satu orang, satu angka, satu perbandingan. Pada kasus apotek tadi, pemeriksaan pukul dua siang akan menemukan nol pesanan sebelum ada yang mencari nomor telepon.') },
      { id: 'ganti', title: 'Alarm yang lebih dulu berbunyi', body:
        p('Kamu tidak perlu membangun ruang kendali. Mulai dari satu alur terpenting, lalu pasang tiga penjaga sederhana.') +
        table(['Penjaga', 'Pertanyaannya', 'Contoh batas'],
          ['Kegagalan', 'Apakah unggahan gagal melonjak?', 'Lebih dari 5 dalam 10 menit'],
          ['Keheningan', 'Apakah pesanan berhenti datang?', 'Nol pesanan 30 menit di jam buka'],
          ['Percobaan rutin', 'Apakah alurnya masih bisa dilalui?', 'Akun uji tiap 5 menit']) +
        p('Semua batas itu contoh, jadi sesuaikan dengan ramainya aplikasimu. Penjaga kedua paling sering dilupakan dan paling cocok untuk kasus apotek ini. Kalau tombol unggah rusak di HP, mungkin tidak ada permintaan yang sampai ke server, sehingga catatan kegagalan tetap bersih. Yang berubah hanya jumlah pesanannya: nol.',
          'Pastikan peringatannya sampai ke orang tertentu yang tahu harus berbuat apa. Peringatan yang masuk ke grup ramai tanpa nama penerima akan bernasib sama dengan telepon yang tidak diangkat.') },
      { id: 'benar', title: 'Kapan telepon memang alarm yang wajar', body:
        p('Untuk aplikasi internal dengan enam pengguna yang duduk satu ruangan, menunggu mereka berteriak bisa jadi pilihan yang masuk akal. Biaya gagalnya kecil dan jarak antara gagal dan melapor hanya beberapa langkah kaki. Memasang pemantauan rumit di sana malah berlebihan.',
          'Telepon juga tetap dibutuhkan sebagai jalur terakhir. Selalu ada kerusakan yang tidak terbayang oleh pembuat alarm, dan suara manusia bisa menjelaskan hal yang tidak masuk ke grafik mana pun. Karena itu, jangan menyembunyikan nomornya hanya karena pemantauanmu sudah bagus.',
          'Ukuran yang adil adalah selisih waktunya. Setiap kali telepon berbunyi untuk sebuah gangguan, tanyakan: “Apa yang bisa memberi tahu kita lebih dulu daripada orang ini?” Kalau setiap kejadian menghasilkan satu penjaga baru, perlahan-lahan telepon akan membawa kabar yang sudah kamu ketahui.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w18-17-aturan-laporan-kedua',
    title: 'Aturan Laporan Kedua: Kapan Tim Harus Dipanggil',
    excerpt: 'Sepakati batas sederhana dengan layanan pelanggan supaya tidak ada yang ragu kapan harus memanggil tim. Ini tiga tingkatnya, lengkap dengan simulasinya.',
    tags: ['Gangguan', 'Kerja tim'],
    lead: 'Petugas layanan pelanggan jarang diam karena malas. Ia diam karena tidak tahu apakah dua keluhan sudah pantas untuk mengganggu orang yang sedang makan malam.',
    sections: [
      { id: 'kenapa', title: 'Yang ditulis di sini adalah izin', body:
        p('Tanpa batas yang disepakati, setiap petugas menebak. Yang pemberani memanggil untuk hal kecil, lalu ditegur, lalu berhenti memanggil. Yang pemalu menunggu sampai laporan kesebelas. Aturan tertulis memindahkan keputusan itu dari keberanian orang ke kesepakatan tim. Kalau batasnya tercapai dan ternyata alarm palsu, yang diperbaiki adalah batasnya.',
          'Contoh kerja di artikel ini adalah platform kursus daring dengan ujian terjadwal. Tim layanan pelanggannya tiga orang, tim pengembangnya empat.') },
      { id: 'tingkat', title: 'Tiga tingkat, tiga tindakan', body:
        table(['Pemicu', 'Tindakan', 'Siapa'],
          ['Laporan pertama', 'Catat dan periksa', 'Petugas yang menerima'],
          ['Keluhan serupa kedua dalam satu jam', 'Buka satu catatan bersama, masukkan semua laporan', 'Petugas, kabari pengembang jaga'],
          ['Keluhan serupa dari dua tempat berbeda', 'Panggil tim sekarang', 'Petugas menelepon pengembang jaga']) +
        p('Tingkat ketiga sengaja tidak meminta jumlah. Dua laporan dari dua tempat berbeda lebih kuat daripada lima laporan dari satu kelas, karena satu kelas bisa berbagi WiFi yang sama. “Tempat” bisa berarti kota, cabang, sekolah, atau penyedia internet, tergantung aplikasimu.') +
        p('Perhatikan bahwa setiap tingkat menyebut pelakunya. Aturan yang berbunyi “tim segera diberi tahu” terdengar tegas, tetapi tidak menjawab siapa yang memberi tahu dan lewat apa. Tulis juga caranya. Untuk tingkat ketiga, pakai telepon, sebab pesan di grup bisa baru terbaca satu jam kemudian.') },
      { id: 'serupa', title: 'Sepakati arti “serupa”', body:
        p('Di sinilah aturan sering macet. Petugas menerima “soalnya tidak muncul”, “ujian putih doang”, dan “loading terus pas mulai”. Apakah ketiganya sama?',
          'Pakai patokan yang tidak membutuhkan pengetahuan teknis: ' + b('dua keluhan serupa kalau orangnya berhenti di langkah yang sama') + '. Ketiga peserta tadi berhenti saat membuka soal, jadi ketiganya dihitung serupa. Kalau ragu, anggap serupa. Memisahkan dua masalah yang terlanjur digabung jauh lebih mudah daripada menyadari terlambat bahwa keduanya satu.') },
      { id: 'coba', title: 'Dijalankan pada satu malam ujian', body:
        fig('Aturan yang berjalan', 'Dari laporan pertama sampai tim dipanggil: sembilan menit dalam contoh ini.',
          row(node('19.03', 'laporan ke-1, dicatat'), arr(), node('19.09', 'laporan ke-2, catatan bersama'), arr(), ask('Tempatnya beda?'), arr('ya'), node('19.12', 'telepon tim', true))) +
        p('Pukul 19.03, peserta dari Padang menulis bahwa soal tidak muncul. Petugas mencatat dan memeriksa akunnya. Pukul 19.09, peserta kedua menulis “putih doang”. Langkahnya sama, jadi petugas membuka catatan bersama dan mengabari pengembang jaga.',
          'Ia lalu bertanya kepada peserta kedua dari kota mana. Jawabannya Malang. Dua kota, tingkat ketiga tercapai. Pukul 19.12 ia menelepon, tanpa perlu menimbang apakah ini cukup penting. Pesannya singkat:') +
        quote('“Aturan laporan kedua. Dua peserta, Padang dan Malang, soal tidak muncul sejak sekitar 19.00. Catatannya di [tautan]. Ujian berikutnya mulai pukul 20.00.”') +
        p('Kata “aturan laporan kedua” di awal berfungsi sebagai kode. Pengembang jaga tahu bahwa ia harus bergerak, dan tidak perlu bertanya apakah petugas sudah yakin.') +
        p('Bandingkan dengan malam tanpa aturan. Petugas menunggu laporan kelima supaya yakin, lalu mengirim pesan ke grup yang sedang sepi, lalu menunggu lagi. Ujian pukul delapan dimulai, dan gelombang peserta berikutnya bertemu halaman putih yang sama. Aturannya tidak memperbaiki apa pun. Ia hanya memastikan orang yang bisa memperbaiki tahu selagi masih ada waktu.') },
      { id: 'angka', title: 'Menyetel angkanya', body:
        ul('Aplikasi dengan sedikit pengguna: laporan kedua dalam satu ' + b('hari') + ' sudah layak dihitung.',
          'Aplikasi yang sangat ramai: dua keluhan per jam bisa jadi keadaan normal. Hitung dulu rata-rata harianmu, lalu pasang batas di atasnya.',
          'Jam genting, seperti ujian atau hari gajian: turunkan batasnya. Untuk alur ujian, laporan pertama pun boleh langsung menelepon.',
          'Uang dan keselamatan: jangan menunggu laporan kedua sama sekali.') +
        p('Tinjau batas itu sebulan sekali dengan dua pertanyaan. Berapa panggilan yang ternyata tidak perlu? Berapa gangguan yang batasnya tidak tercapai? Kalau jawaban pertama nol terus, batasmu mungkin terlalu tinggi. Sedikit alarm palsu adalah harga yang wajar.') },
      { id: 'pasang', title: 'Yang harus siap sebelum aturan berlaku', body:
        checks('Siapkan bersama layanan pelanggan',
          'Batas ketiga tingkat ditulis di satu halaman',
          'Arti “serupa” dicoba pada lima keluhan lama',
          'Ada nama dan nomor pengembang jaga untuk tiap hari',
          'Ada nama cadangan kalau yang pertama tidak menjawab',
          'Contoh catatan bersama sudah tersedia untuk disalin',
          'Tim sepakat: petugas yang memanggil sesuai aturan tidak ditegur') +
        p('Butir terakhir menentukan umur aturan ini. Satu kali saja petugas disambut dengan “cuma begini kok nelepon”, ia akan kembali menebak, dan halaman aturan itu tinggal hiasan.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w18-18-siapa-yang-paling-dulu-tahu',
    title: 'Saat Sistemmu Macet, Siapa yang Paling Dulu Tahu?',
    excerpt: 'Jejak gangguan terakhir menyimpan jawaban jujur tentang cara timmu mendengar. Susuri siapa yang sadar lebih dulu dan berapa pesan yang sempat terlewat.',
    tags: ['Refleksi', 'Pemantauan'],
    lead: 'Penumpang travel antarkota sudah menunggu di pinggir jalan. Kursinya dijual dua kali. Sopir tahu, penumpang tahu, agen di terminal tahu. Bagaimana dengan kamu?',
    sections: [
      { id: 'urutan', title: 'Susun urutan orang yang tahu', body:
        p('Ambil satu gangguan terakhir di tempatmu. Kalau kamu tidak merawat sistem apa pun, pakai kejadian di organisasi atau usaha yang kamu ikuti, misalnya jadwal yang bentrok atau stok yang ternyata kosong.',
          'Tulis nama perannya berurutan, dari yang paling dulu sadar sampai yang paling akhir. Sertakan jamnya kalau masih bisa dilacak dari pesan. Banyak orang baru menyadari satu hal saat menulis daftar ini: tim pembuatnya ada di baris bawah, kadang setelah atasan.') +
        table(['Yang pertama tahu', 'Yang ditunjukkannya'],
          ['Alat pemantauan', 'Alarmmu mengawasi alur yang benar'],
          ['Layanan pelanggan', 'Kanal laporanmu hidup; tinggal percepat sambungannya'],
          ['Pengguna di media sosial', 'Jalur resmi terlalu sulit atau terlalu lambat'],
          ['Atasan atau mitra', 'Kabar berputar jauh sebelum sampai kepadamu'],
          ['Tidak ada yang ingat', 'Kejadiannya tidak pernah dicatat']) },
      { id: 'lewat', title: 'Berapa pesan yang lewat sebelum ada yang berkata cukup?', body:
        p('Hitung laporan yang masuk sebelum seseorang mengucapkan bahwa ini gangguan. Buka semua saluran: percakapan, surel, komentar, pesan pribadi ke anggota tim.',
          'Kalau hitungannya satu atau dua, timmu peka. Kalau lima atau lebih, lihat ke mana pesan-pesan itu pergi. Tersebar di beberapa orang berarti tidak ada tempat berkumpul. Terkumpul di satu orang yang diam berarti ia tidak yakin boleh memanggil. Obatnya berbeda, jadi jangan berhenti di angkanya.') +
        p('Lihat juga jarak antarpesannya. Lima pesan dalam sepuluh menit menuntut reaksi yang berbeda dari lima pesan dalam sehari. Kalau jaraknya memendek dan tidak ada yang sadar, mungkin memang tidak ada orang yang melihat jam pesan-pesan itu bersamaan.') },
      { id: 'siapa', title: 'Siapa yang mengucapkannya, dan bagaimana ia disambut?', body:
        p('Ingat orang yang pertama berkata, “Ini aneh, kok banyak ya?” Apa jabatannya? Apa balasan pertama yang ia terima?') +
        vs('Dua sambutan untuk satu kecurigaan', 'Yang membuat orang diam', 'Yang membuat orang bicara lagi',
          ['“Yakin? Biasanya juga begitu”', '“Berapa dan dari mana saja?”'],
          ['“Nanti kulihat”', '“Kulihat sekarang, tunggu sepuluh menit”'],
          ['Tidak ada balasan', '“Ternyata aman, makasih sudah bilang”']) +
        p('Kalau jawaban yang ia terima mirip kolom kiri, jangan heran bila lain kali kecurigaan serupa hanya diucapkan kepada teman sebelah. Orang jarang berhenti melihat keanehan. Mereka berhenti mengatakannya.') },
      { id: 'putaran', title: 'Apakah kejadian itu mengubah sesuatu?', body:
        p('Gangguan yang selesai diperbaiki belum tentu selesai dipelajari. Periksa apakah putaran ini berjalan penuh di timmu, atau berhenti di tengah.') +
        cycle('Putaran yang membuat tim lebih cepat tahu', 'Kebanyakan tim lancar sampai langkah kedua.', 'Dengar',
          ['Sadar', 'Seseorang melihat keanehan.'],
          ['Perbaiki', 'Kursi ganda dibereskan, penumpang diantar.'],
          ['Lacak', 'Kapan sebenarnya dimulai, siapa yang tahu lebih dulu?'],
          ['Pasang', 'Satu penjaga baru supaya lain kali tahu lebih awal.']) +
        p('Pada kasus travel tadi, langkah keempat bisa sesederhana pemeriksaan tiap jam: adakah kursi yang punya dua nama? Pertanyaan semacam itu mudah dibuat setelah kejadian dan hampir mustahil terpikir sebelumnya. Karena itulah kejadian lama sayang kalau dibiarkan lewat.') },
      { id: 'jujur', title: 'Bagaimana kalau jawabannya memalukan?', body:
        p('Mungkin urutanmu menunjukkan bahwa pengguna tahu dua jam lebih dulu. Itu data, dan nilainya hilang kalau dipakai untuk mencari siapa yang salah. Begitu orang merasa akan dihukum karena jam di catatan, jam berikutnya akan ditulis lebih rapi daripada kenyataan.',
          'Ajukan pertanyaan yang mengarah ke keadaan: apa yang membuat tanda itu sulit dilihat? Mungkin laporannya masuk ke surel yang hanya dibuka pagi hari. Mungkin alarmnya sudah lama dibisukan karena terlalu sering salah. Dua-duanya bisa diperbaiki tanpa menyalahkan siapa pun.') },
      { id: 'langkah', title: 'Satu langkah: majukan satu baris', body:
        p('Tujuan yang masuk akal adalah membuat timmu naik satu baris di daftar tadi pada kejadian berikutnya. Pilih satu tindakan yang sesuai.') +
        checks('Pilih satu, kerjakan dalam tujuh hari',
          'Kalau pelanggan yang tahu duluan: pasang satu peringatan di alur yang macet itu',
          'Kalau layanan pelanggan yang tahu: beri mereka satu nomor dan izin untuk memanggil',
          'Kalau kabarnya datang dari media sosial: permudah tombol lapor di dalam aplikasi',
          'Kalau tidak ada yang ingat: mulai simpan jam sadar dan jam mulai setiap gangguan') +
        p('Tulis dua jam itu setiap kali: kapan gangguan mulai menurut catatan sistem, dan kapan orang pertama di tim menyadarinya. Selisihnya mudah dihitung dan sulit dibantah. Setelah beberapa kejadian, kamu bisa melihat apakah tim benar-benar makin cepat mendengar, atau hanya makin cepat memperbaiki sesuatu yang sudah lama diketahui orang lain.') },
    ],
  },
];
