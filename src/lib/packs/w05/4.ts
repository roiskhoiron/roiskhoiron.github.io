import { p, ul, ol, b, quote, table, fig, node, arr, row, story, vs, checks, chat, iceberg, range, dots, anatomy, receipt } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w05-19-membuka-riwayat-perkiraan',
    title: 'Membuka Riwayat Perkiraanmu Sendiri',
    excerpt: 'Empat tugas lama dan dua angka per tugas sudah cukup untuk menunjukkan pola. Begini cara membaca riwayat perkiraanmu tanpa menghakimi diri sendiri.',
    tags: ['Estimasi', 'Kebiasaan kerja'],
    lead: 'Setiap keterlambatan terasa punya alasannya sendiri. Baru ketika beberapa di antaranya diletakkan berdampingan, kamu bisa melihat bahwa alasannya itu-itu saja.',
    sections: [
      { id: 'malam', title: 'Setelah kabar buruk terkirim', body:
        p('Kamu baru saja menulis pesan yang tidak enak: fitur pengingat servis untuk jaringan bengkel tidak akan siap besok. Kemarin lusa kamu menyebut dua hari, dan sekarang dua hari itu sudah lewat dengan setengah pekerjaan tersisa.',
          'Reaksi yang wajar adalah mencari sebab khusus. Datanya berantakan, cabang menelepon, layanan pesannya belum didaftarkan. Semua benar. Dengan daftar sebab itu, kejadian ini tampak seperti nasib buruk yang tidak akan terulang.',
          'Ada satu cara murah untuk mengujinya. Buka riwayat tiketmu, ambil empat pekerjaan terakhir yang pernah kamu perkirakan, lalu tulis perkiraan dan kenyataannya di baris yang sama.') },
      { id: 'tabel', title: 'Empat baris yang berbicara', body:
        p('Misalkan hasilnya seperti ini. Angkanya contoh, tetapi bentuknya mungkin terasa akrab.') +
        table(['Tugas', 'Perkiraan', 'Kenyataan', 'Selisih'],
          ['Cetak nota', '1 hari', '3 hari', '+2'],
          ['Stok suku cadang', '2 hari', '5 hari', '+3'],
          ['Riwayat servis', '3 hari', '4 hari', '+1'],
          ['Ganti foto motor', '½ hari', '2 hari', '+1½'],
          [b('Jumlah'), b('6½ hari'), b('14 hari'), b('+7½')]) +
        p('Lihat kolom terakhir. Semua tandanya plus. Kalau tebakanmu meleset secara acak, seharusnya ada tugas yang rampung lebih cepat dari dugaan. Di sini tidak ada satu pun.',
          'Itu mengubah pertanyaannya. Kamu tidak lagi bertanya “kenapa pengingat servis ini terlambat?”, karena jawabannya hanya berlaku untuk satu tugas. Sekarang kamu bertanya “apa yang selalu lupa kuhitung?”, dan jawabannya berguna untuk semua tugas berikutnya.') },
      { id: 'lega', title: 'Kenapa pola terasa melegakan', body:
        p('Mungkin kamu mengira tabel ini akan membuatmu merasa lebih buruk. Sering kali efeknya terbalik. Selama kejadiannya terpisah, tiap keterlambatan terasa seperti bukti bahwa kamu kurang mampu pada hari itu. Begitu disatukan, ia menjadi sifat dari cara kamu menebak, dan cara bisa diperbaiki.') +
        vs('Cara membaca keterlambatan yang sama', 'Satu per satu', 'Sebagai pola',
          ['“Kemarin aku kurang fokus.”', 'Perkiraanku kependekan di keempat tugas.'],
          ['“Datanya kebetulan jelek.”', 'Aku tidak pernah memberi waktu untuk merapikan data.'],
          ['“Lain kali harus lebih rajin.”', 'Lain kali kulihat dulu tugas serupa.']) +
        p('Kolom kanan memberi sesuatu yang bisa dikerjakan. Kolom kiri hanya memberi rasa bersalah, dan rasa bersalah tidak pernah membuat perkiraan lebih tepat.') },
      { id: 'pakai', title: 'Memakai polanya untuk angka berikutnya', body:
        p('Dari contoh di atas, kenyataan sedikit lebih dari dua kali perkiraan: 14 dibagi 6½. Artinya, ketika nalurimu berkata “tiga hari”, riwayatmu menyarankan bersiap untuk enam atau tujuh.',
          'Angka kasar itu titik awal. Perhatikan juga sebarannya. Riwayat servis hanya meleset sepertiga, sementara ganti foto motor membengkak empat kali lipat. Tugas yang terdengar remeh justru meleset paling parah secara perbandingan, mungkin karena kamu tidak merasa perlu memeriksanya.',
          'Jadi langkah berikutnya sederhana:') +
        ol('Cari baris yang paling mirip dengan tugas baru, lalu lihat kenyataannya dulu, sebelum menebak.',
          'Tanyakan apa yang membuat tugas baru lebih mudah atau lebih sulit daripada baris itu.',
          'Baru sebut angka, dan ingat dari baris mana angka itu berasal.') +
        p('Perhatikan urutannya. Kalau kamu menebak dulu baru melihat catatan, catatan itu cenderung hanya dipakai untuk membenarkan tebakan.') },
      { id: 'batas', title: 'Empat baris punya batas', body:
        p('Empat tugas adalah contoh yang kecil. Satu kejadian aneh bisa menggeser totalnya jauh sekali. Jadi perlakukan hasilnya sebagai petunjuk arah, dan biarkan tabelnya bertambah panjang sebelum kamu mempercayai angkanya sampai ke koma.',
          'Riwayat juga cepat basi. Kalau kamu pindah tim, berganti bahasa pemrograman, atau mulai mengerjakan jenis sistem yang benar-benar baru, baris lama tidak lagi sebanding. Beri tanda di tempat perubahan itu terjadi.',
          'Dan ada pertanyaan yang tidak bisa dijawab tabel: apakah keterlambatan itu buruk. Bisa saja lima hari untuk stok suku cadang adalah waktu yang wajar, dan yang keliru hanya angka dua di awal. Riwayat mengoreksi tebakanmu. Ia tidak menilai kerjamu.') },
      { id: 'mulai', title: 'Mulai dari yang bisa ditelusuri', body:
        p('Kamu tidak perlu mengingat semuanya. Tanggal tiket dibuka dan ditutup, commit pertama dan terakhir, atau pesan “sudah rilis ya” di grup sudah cukup untuk menyusun kenyataan. Perkiraannya biasanya tersimpan di percakapan lama.',
          'Kerjakan ini saat tidak ada yang sedang menagih angka. Lima belas menit di sore yang tenang akan terasa sangat mahal harganya ketika suatu hari ada orang berdiri di samping mejamu dan bertanya, “kira-kira berapa lama?”') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w05-20-setelah-mengabari-terlambat',
    title: 'Baru Mengabari Terlambat? Jangan Tutup Laptop Dulu',
    excerpt: 'Beberapa menit setelah kamu mengirim kabar terlambat adalah waktu terbaik untuk melihat perkiraan lama. Ini yang perlu dibuka selagi ingatan masih segar.',
    tags: ['Estimasi', 'Evaluasi'],
    lead: 'Pesan permintaan maaf sudah terkirim, dan yang kamu inginkan sekarang hanya menutup hari. Tahan sebentar. Ada informasi yang besok pagi sudah tidak seterang malam ini.',
    sections: [
      { id: 'momen', title: 'Dua centang biru, lalu sunyi', body:
        p('Kamu sedang membuat halaman pendaftaran untuk sebuah klinik. Janjinya selesai hari ini, dan sejam lalu kamu sadar itu tidak akan terjadi.') +
        chat('Kabar yang akhirnya dikirim', 'Pesannya baik-baik saja. Yang menarik adalah kata “kebetulan”.',
          { who: 'Kamu', text: 'Maaf Bu, pendaftaran online belum bisa besok. Kebetulan data jadwal dokternya ternyata beda format.', me: true },
          { who: 'Admin klinik', text: 'Oh, baik. Jadi kapan ya?' },
          { who: 'Kamu', text: 'Dua hari lagi, Bu.', me: true }) +
        p('Ada dua hal yang terjadi di percakapan itu. Kamu menyebut penyebabnya kebetulan, lalu kamu menyebut angka baru dengan cara yang persis sama seperti angka yang baru saja gagal.') },
      { id: 'terjadi', title: 'Apa yang sedang terjadi', body:
        p('Orang yang baru meminta maaf ingin cepat memulihkan suasana. Angka yang pendek terasa seperti ganti rugi, jadi angka kedua sering lebih optimis daripada angka pertama. Padahal kali ini taruhannya lebih besar. Terlambat sekali masih dianggap wajar. Terlambat dua kali pada hal yang sama membuat orang berhenti mempercayai kalendermu.',
          'Pada saat yang sama, kamu sedang memegang data yang sangat baik. Kamu tahu persis berapa lama bagian yang sudah jadi, apa yang mengejutkan, dan apa yang belum disentuh. Informasi semacam itu cepat luntur. Seminggu lagi kamu hanya akan ingat bahwa “waktu itu agak molor”.') },
      { id: 'tanda', title: 'Tanda bahwa ini mungkin berulang', body:
        p('Sebelum percaya bahwa kejadian ini kebetulan, periksa tanda-tanda berikut:') +
        ul('Kamu pernah menulis pesan yang nadanya mirip dalam sebulan terakhir. Coba cari kata “maaf” di riwayat obrolan kerjamu.',
          'Penyebabnya terdengar biasa: format data, menunggu akses, satu kasus yang terlewat. Hal biasa akan datang lagi.',
          'Kamu tidak bisa menyebutkan tugas terakhir yang selesai lebih cepat dari dugaan.',
          'Rekanmu tidak tampak kaget. Mungkin mereka sudah melihat polanya lebih dulu darimu.') +
        p('Satu tanda belum berarti apa-apa. Dua atau tiga cukup menjadi alasan untuk membuka catatan sekarang juga.') },
      { id: 'sepuluh', title: 'Sepuluh menit sebelum menutup laptop', body:
        p('Kamu tidak sedang membuat laporan evaluasi. Tugasnya hanya menangkap angka selagi masih mudah ditemukan.') +
        story('Sepuluh menit setelah minta maaf', 'Pembagian menitnya contoh. Yang tidak boleh hilang adalah baris perbandingannya.',
          { at: 'Menit 0–2', title: 'Tulis tugas ini', text: 'Perkiraan dua hari. Terpakai dua hari, dan sisanya masih separuh.' },
          { at: 'Menit 2–5', title: 'Cari dua tugas lama', text: 'Buka tiket yang sudah tutup. Salin angka awal dan tanggal selesainya.' },
          { at: 'Menit 5–7', title: 'Bandingkan arahnya', text: 'Semua kependekan, atau ada yang kepanjangan?', tag: 'inti latihan' },
          { at: 'Menit 7–9', title: 'Periksa angka baru', text: 'Pakai laju yang nyata. Separuh pertama makan dua hari, kenapa separuh sisanya lebih cepat?' },
          { at: 'Menit 10', title: 'Koreksi bila perlu', text: 'Lebih baik memperbaiki janji malam ini daripada lusa.', mood: 'up' }) +
        p('Pertanyaan di menit ketujuh biasanya paling menampar. Jika separuh pekerjaan menghabiskan dua hari, separuh sisanya belum punya alasan untuk selesai dalam satu hari. Bisa saja lebih cepat, asalkan kamu bisa menyebutkan sebabnya.') },
      { id: 'koreksi', title: 'Kalau angka barunya terlanjur keluar', body:
        p('Mengirim koreksi beberapa menit setelah pesan sebelumnya memang canggung. Namun canggung malam ini jauh lebih ringan daripada permintaan maaf kedua. Tulis singkat dan sebutkan dasarnya:') +
        quote('“Bu, saya hitung ulang dari pekerjaan yang sudah berjalan. Lebih aman empat hari. Besok sore saya kabari apakah jadwal dokternya sudah terbaca semua.”') +
        p('Kata “hitung ulang” menunjukkan bahwa angka ini berbeda jenisnya dari angka tadi. Kabar besok sore memberi Admin klinik satu titik untuk memeriksa, sehingga ia tidak perlu menunggu empat hari dalam gelap.') },
      { id: 'jangan', title: 'Kapan sebaiknya ditunda', body:
        p('Kalau pendaftaran klinik itu sedang rusak dan pasien tertahan di depan loket, bereskan dulu. Catatan bisa menunggu sampai keadaan tenang.',
          'Begitu juga kalau kamu sudah terlalu lelah. Tabel yang diisi sambil kesal mudah berubah menjadi daftar kesalahan orang lain. Cukup simpan dua angka untuk tugas ini, tidur, dan lanjutkan perbandingannya besok. Asal dua angka itu sudah tertulis, sisanya tidak akan hilang.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w05-21-arah-meleset',
    title: 'Meleset Itu Wajar, Arahnya yang Perlu Dibaca',
    excerpt: 'Perkiraan yang kadang panjang dan kadang pendek berbeda dengan yang selalu kependekan. Mengenali bedanya menentukan cara memperbaiki perkiraanmu.',
    tags: ['Estimasi', 'Cara berpikir'],
    lead: 'Tidak ada orang yang bisa menebak masa depan dengan tepat terus-menerus. Kabar baiknya, kamu tidak perlu tepat untuk menjadi jauh lebih baik.',
    sections: [
      { id: 'timbangan', title: 'Dua timbangan di warung', body:
        p('Sebuah warung punya dua timbangan. Yang pertama jarumnya goyang: satu kilo gula kadang terbaca 950 gram, kadang 1.050. Yang kedua jarumnya mantap, tetapi selalu menunjuk 200 gram lebih ringan.',
          'Mana yang lebih buruk? Timbangan pertama tampak kacau, padahal kalau ditimbang berkali-kali hasilnya berkumpul di sekitar angka benar. Timbangan kedua tampak meyakinkan dan selalu salah. Namun begitu kamu tahu ia kurang 200 gram, kamu bisa membetulkannya dengan satu penjumlahan.',
          'Perkiraan waktu punya dua jenis kesalahan yang sama. Kesalahan pertama disebut ' + b('sebaran') + ': hasilnya berserak ke dua arah. Yang kedua disebut ' + b('bias') + ': hasilnya condong ke satu arah.') },
      { id: 'beda', title: 'Obatnya tidak sama', body:
        p('Membedakan keduanya penting karena cara memperbaikinya berlainan. Kalau kamu salah mengenali jenisnya, kamu akan bekerja keras di tempat yang keliru.') +
        table(['', 'Sebaran', 'Bias'],
          ['Tandanya', 'Kadang kepanjangan, kadang kependekan', 'Hampir selalu ke arah yang sama'],
          ['Artinya', 'Tugasnya memang sulit ditebak', 'Ada hal yang terus lupa dihitung'],
          ['Obatnya', 'Pecah tugas, periksa lebih dulu, pakai rentang', 'Cari yang terlupa, lalu geser angkanya'],
          ['Contoh', 'Mencari penyebab bug langka', 'Selalu lupa waktu uji dan menunggu ulasan']) +
        p('Kebanyakan catatan nyata memuat keduanya. Biasnya lebih enak dikerjakan dulu, karena satu penyebab yang ditemukan bisa memperbaiki banyak perkiraan sekaligus.') },
      { id: 'kenapa', title: 'Kenapa kependekan lebih sering terjadi', body:
        p('Ada alasan yang masuk akal kenapa perkiraan pekerjaan cenderung condong ke pendek. Sebuah tugas yang kamu kira dua hari paling cepat mungkin selesai dalam satu hari. Ke arah sebaliknya, ia bisa menjadi lima atau sepuluh hari. Ruang untuk lebih cepat itu sempit, sedangkan ruang untuk lebih lambat hampir tidak berujung.') +
        range('Ruang untuk meleset tidak seimbang', 'Contoh satu tugas yang diperkirakan dua hari. Perhatikan panjang batangnya.', 'hari', 10,
          { name: 'Kalau lebih cepat', from: 1, to: 2, note: 'mentok di sini' },
          { name: 'Kalau lebih lambat', from: 2, to: 10, note: 'masih bisa bertambah' }) +
        p('Ditambah lagi, hal yang bisa kamu bayangkan hanya pekerjaan yang sudah kelihatan. Bagian yang belum kelihatan tidak ikut dijumlahkan, dan ia hanya bisa menambah. Karena itu bias pendek bukan soal kemalasan atau kurang pengalaman. Ia muncul dari cara menghitung.') },
      { id: 'jalan', title: 'Contoh dari perjalanan sehari-hari', body:
        p('Kamu bilang ke teman, “dua puluh menit sampai”. Dua puluh menit itu waktu di atas motor. Belum termasuk mencari kunci, menunggu pengemudi ojek menemukan gang rumahmu, dan berjalan dari tempat turun ke meja di pojok.',
          'Kalau kamu selalu terlambat sepuluh menit, saran “berangkat lebih semangat” tidak menolong. Perjalanannya sendiri sudah benar kamu taksir. Yang terlupa adalah pinggirannya, dan pinggiran itu ada setiap kali.',
          'Pekerjaan perangkat lunak punya pinggiran serupa: membaca kode lama, menyiapkan data uji, menunggu ulasan, memperbaiki setelah diulas, dan mendampingi rilis. Menulis kodenya mungkin memang dua hari.') },
      { id: 'cari', title: 'Dari arah ke penyebab', body:
        p('Setelah tahu arahnya, telusuri isinya. Ambil dua tugas yang melesetnya paling jauh, lalu tanyakan ke mana jam tambahannya pergi. Cari kegiatan yang muncul di keduanya.',
          'Jika “menunggu ulasan” muncul dua kali, jadikan ia baris tetap di perkiraan berikutnya. Itu lebih baik daripada menambah cadangan tanpa nama, karena baris yang bernama bisa dibicarakan. Mungkin timmu bisa mengulas lebih cepat, dan barisnya mengecil.') },
      { id: 'batas', title: 'Kapan konsep ini tidak berlaku', body:
        p('Arah baru bermakna kalau tugasnya cukup sebanding. Mencampur perbaikan label dengan pemindahan basis data akan menghasilkan arah yang tidak menjelaskan apa pun.',
          'Hati-hati juga dengan catatan yang tampak sempurna. Kalau semua tugas selesai tepat pada harinya, bisa jadi pekerjaannya dipotong diam-diam agar pas, atau perkiraannya diubah di tengah jalan. Dan kalau semuanya selesai jauh lebih cepat, kamu juga punya bias, hanya ke arah lain. Itu pun ada harganya: orang menolak pekerjaan yang sebenarnya muat.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w05-22-kalikan-dua',
    title: 'Mitos “Kalikan Dua Saja, Pasti Aman”',
    excerpt: 'Mengalikan setiap perkiraan dengan dua terasa bijak dan kadang kebetulan tepat. Sayangnya, kamu tidak tahu kapan ia tepat, dan orang lain hafal triknya.',
    tags: ['Estimasi', 'Mitos'],
    lead: 'Nasihat ini biasanya diberikan oleh orang yang lebih senior, sambil tertawa, dan ada benarnya. Karena ada benarnya itulah ia bertahan begitu lama.',
    sections: [
      { id: 'percaya', title: 'Kenapa nasihat ini terasa benar', body:
        p('Hampir semua orang yang pernah menjanjikan tanggal pernah meleset ke arah lambat. Maka ketika seseorang berkata “berapa pun tebakanmu, kalikan dua”, kamu langsung ingat beberapa kejadian yang cocok.',
          'Rumusnya juga murah. Kamu tidak perlu membuka kode, tidak perlu bertanya, dan mendapat rasa aman seketika. Bandingkan dengan memeriksa data asli selama setengah jam. Tidak heran perkalian menang.') },
      { id: 'rusak', title: 'Satu pengali untuk tugas yang berbeda', body:
        p('Masalahnya muncul saat pengali yang sama dipakai untuk semua jenis pekerjaan. Bayangkan kamu mengerjakan aplikasi sekolah dan menerima tiga permintaan sekaligus.') +
        table(['Tugas', 'Tebakan', 'Dikali dua', 'Kenyataan (contoh)'],
          ['Menambah kolom di daftar siswa, sudah sering', '1 hari', '2 hari', '1 hari'],
          ['Mencetak rapor, pernah sekali', '2 hari', '4 hari', '4 hari'],
          ['Menyambung ke layanan pembayaran SPP, belum pernah', '3 hari', '6 hari', '12 hari']) +
        p('Baris tengah tepat, dan baris itulah yang akan kamu ceritakan ke orang lain. Baris atas menjadi terlalu longgar, sehingga pekerjaan lain tertahan tanpa alasan. Baris bawah tetap meleset jauh, padahal di situlah kamu paling membutuhkan perlindungan.',
          'Perkalian menggelembungkan apa yang sudah kamu lihat. Risiko terbesar datang dari apa yang belum kamu lihat, dan ukurannya tidak ada hubungannya dengan tebakan awalmu.') },
      { id: 'harga', title: 'Harga yang dibayar diam-diam', body:
        p('Setelah beberapa kali, orang yang mendengar akan mengenali kebiasaanmu. Lalu dimulailah permainan yang melelahkan.') +
        receipt('Nota sebuah angka yang digelembungkan', 'Tiap baris wajar jika berdiri sendiri. Jumlahnya merusak percakapan.', 'angka yang tidak dipercaya siapa pun',
          ['Kamu mengalikan dua', 'Rasa aman sementara'],
          ['Pendengar membagi dua', 'Cadanganmu hilang'],
          ['Kamu mengalikan tiga', 'Kepercayaan'],
          ['Pertanyaan “kenapa selama itu?”', 'Jawaban yang mengarang']) +
        p('Baris terakhir paling mahal. Kalau ditanya kenapa enam hari, jawaban jujurnya adalah “tiga, lalu kukalikan dua”. Karena itu terdengar aneh, kamu tergoda mengarang alasan teknis. Sekali alasan itu ketahuan dikarang, angka-angkamu yang jujur pun ikut diragukan.',
          'Ada satu biaya lagi. Waktu longgar jarang kembali sebagai hari kosong. Pekerjaan cenderung melebar mengisi tempat yang tersedia, misalnya dengan merapikan hal yang sebenarnya bisa menunggu. Jadi tugas ringan yang diberi dua hari bisa sungguh menghabiskan dua hari, lalu tampak membuktikan bahwa rumusnya benar.') },
      { id: 'ganti', title: 'Ganti dengan cadangan yang punya nama', body:
        p('Kamu tetap boleh menambah waktu. Bedanya, setiap tambahan punya pemilik. Untuk pembayaran SPP, percakapannya bisa berbunyi seperti ini:') +
        ul(b('Tiga hari') + ' untuk menulis alur bayar dan halaman riwayatnya.',
          b('Dua sampai lima hari') + ' menunggu akun uji dari penyedia pembayaran. Ini di luar kendali tim.',
          b('Dua hari') + ' untuk kasus uang masuk tetapi status belum berubah.',
          b('Satu hari') + ' untuk dicoba bersama bagian keuangan sekolah.') +
        p('Totalnya delapan sampai sebelas hari. Dalam contoh tadi kenyataannya dua belas, jadi masih meleset, tetapi jauh lebih dekat daripada enam. Kamu juga punya bahan untuk berunding. Sekolah bisa meminta akun ujinya dari sekarang dan memangkas penantian.',
          'Kalau kamu memang ingin memakai pengali, ambil dari riwayatmu sendiri dan pisahkan menurut jenis tugas. “Tiga tugas integrasi terakhir memakan sekitar tiga kali tebakanku” adalah alasan yang bisa diperlihatkan.') },
      { id: 'benar', title: 'Kapan kali dua boleh dipakai', body:
        p('Mitos ini punya wilayah yang sah. Ketika kamu harus menyebut angka sekarang juga untuk menyusun gambaran kasar, dan semua orang tahu itu kasar, kali dua lebih baik daripada tebakan mentah. Hal yang sama berlaku kalau kamu belum punya catatan sama sekali.',
          'Syaratnya, katakan apa adanya: “ini tebakan yang sudah kulonggarkan, belum kuperiksa”. Anggap ia pelampung untuk hari pertama. Setelah ada beberapa baris riwayat, kamu tidak perlu terus memakainya.') },
      { id: 'uji', title: 'Uji cepat untuk angkamu', body:
        p('Ambil angka terakhir yang kamu sebutkan, lalu bayangkan seseorang bertanya dengan nada penasaran, “boleh tahu isinya apa saja?” Kalau kamu bisa menguraikannya dalam empat baris, cadanganmu sehat. Kalau jawabannya hanya “biar aman”, luangkan sepuluh menit untuk mencari tahu aman dari apa.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w05-23-tabel-tiga-kolom',
    title: 'Membuat Tabel Tiga Kolom dalam Lima Belas Menit',
    excerpt: 'Tugas, perkiraan, kenyataan. Panduan mengisi catatan estimasi dari riwayat yang sudah ada, membacanya, dan merawatnya tanpa menjadi beban baru.',
    tags: ['Estimasi', 'Panduan'],
    lead: 'Catatan estimasi yang rumit biasanya mati di minggu kedua. Versi ini sengaja dibuat begitu kecil sampai kamu tidak punya alasan untuk melewatkannya.',
    sections: [
      { id: 'siap', title: 'Yang perlu disiapkan', body:
        p('Kamu butuh satu tempat menulis dan satu sumber tanggal. Tempat menulisnya boleh lembar kerja, berkas teks, atau halaman belakang buku. Sumber tanggalnya adalah apa saja yang mencatat waktu tanpa kamu minta: tiket, commit, atau obrolan grup.',
          'Sebagai contoh, bayangkan kamu merawat aplikasi perpustakaan kota. Pekerjaanmu campuran: memperbaiki pencarian, menambah laporan, sesekali menolong petugas yang tidak bisa masuk.') },
      { id: 'langkah', title: 'Mengisi empat baris pertama', body:
        ol(b('Pilih empat tugas terakhir') + ' yang pernah kamu beri angka. Ambil berurutan, jangan memilih yang paling memalukan atau paling membanggakan.',
          b('Tulis perkiraan pertama.') + ' Kalau angkanya sempat direvisi, pakai yang paling awal. Itulah yang dulu dipercaya orang.',
          b('Tulis kenyataan dengan satuan yang sama.') + ' Kalau perkiraanmu berarti hari di kalender, hitung juga hari kalender dari mulai sampai rilis.',
          b('Jumlahkan kedua kolom.'),
          b('Tulis satu kalimat') + ' tentang penyebab yang paling sering muncul.') +
        p('Langkah ketiga paling sering keliru. Tiga hari kerja penuh dan tiga hari kalender yang terpotong rapat adalah dua hal berbeda. Pilih salah satu untuk seluruh tabel. Hari kalender lebih mudah ditelusuri, dan biasanya itu juga yang dimaksud orang ketika bertanya “berapa lama”.') },
      { id: 'contoh', title: 'Contoh yang sudah terisi', body:
        table(['Tugas', 'Perkiraan', 'Kenyataan'],
          ['Cari buku berdasarkan pengarang', '2 hari', '3 hari'],
          ['Laporan buku terlambat', '1 hari', '4 hari'],
          ['Ganti teks di halaman depan', '1 hari', '1 hari'],
          ['Perpanjang pinjaman dari HP', '4 hari', '7 hari'],
          [b('Jumlah'), b('8 hari'), b('15 hari')]) +
        quote('Penyebab tersering: aturan yang baru ketahuan di tengah jalan. Laporan terlambat ternyata harus mengabaikan hari libur. Perpanjangan ditolak kalau bukunya sudah dipesan orang lain.') +
        p('Kalimat penyebab itulah hasil sesungguhnya. Dari situ kamu tahu kebiasaan apa yang perlu ditambahkan: sebelum menyebut angka, tanyakan kepada petugas perpustakaan kapan aturan ini tidak berlaku.',
          'Baris ketiga juga berharga, walau tampak membosankan. Ia menunjukkan bahwa untuk perubahan teks, nalurimu sudah bisa dipercaya dan tidak perlu ditambah apa-apa.') },
      { id: 'pakai', title: 'Memakainya saat tugas baru datang', body:
        p('Suatu pagi, petugas meminta laporan baru: buku yang paling sering dipinjam. Nalurimu berkata satu hari.') +
        fig('Dari naluri ke angka yang punya dasar', 'Kotak yang disorot adalah alasan tabel ini ada.',
          row(node('Naluri', '1 hari'), arr(), node('Baris serupa', 'Laporan terlambat: 1 menjadi 4', true), arr(), node('Bandingkan', 'Aturan liburnya sudah ada'), arr(), node('Jawaban', '2 sampai 4 hari'))) +
        p('Kamu tidak menyalin angka empat begitu saja. Sebagian pekerjaan laporan sebelumnya bisa dipakai lagi, jadi ada alasan untuk berharap lebih cepat. Baris lama memberi titik tolak, lalu penilaianmu menggesernya.') },
      { id: 'rawat', title: 'Merawat tanpa merasa terbebani', body:
        p('Tempelkan pengisian tabel pada kejadian yang sudah pasti ada. Saat menutup tiket, tambah satu baris. Saat menerima tugas baru, isi dua kolom pertamanya sebelum mulai bekerja, karena perkiraan yang ditulis belakangan cenderung menyesuaikan diri dengan hasilnya.') +
        checks('Pemeriksaan tabelmu',
          'Perkiraan ditulis sebelum pekerjaan dimulai, atau disalin dari pesan lama.',
          'Kedua kolom memakai satuan yang sama.',
          'Tugas yang batal atau tertunda tetap dicatat dengan keterangan singkat.',
          'Ada satu kalimat penyebab, ditulis tanpa menyalahkan orang.',
          'Tabel bisa kubuka dalam waktu kurang dari satu menit.') },
      { id: 'jaga', title: 'Menjaga isinya tetap jujur', body:
        p('Tabel ini milikmu. Begitu ia dipakai untuk menilai siapa yang paling cepat, orang akan mulai menulis perkiraan yang gampang dicapai, dan catatannya kehilangan guna. Kalau tim ingin belajar bersama, bagikan kalimat penyebabnya. Angka per orang tidak perlu ikut.',
          'Jangan menambah kolom sebelum tiga kolom pertama bertahan sebulan. Kolom tingkat kesulitan, label, atau grafik memang menggoda. Tanyakan dulu keputusan apa yang akan berubah karenanya. Kalau tidak ada, biarkan tabelmu tetap jelek dan tetap terisi.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w05-24-seberapa-jauh-meleset',
    title: 'Seberapa Jauh Tebakanmu Biasanya Meleset?',
    excerpt: 'Refleksi terpandu dari satu tugas yang baru selesai: apa yang dulu kamu kira, apa yang terjadi, dan apa yang perlu diperiksa lebih awal lain kali.',
    tags: ['Refleksi', 'Estimasi'],
    lead: 'Ambil satu tugas yang baru saja selesai. Jangan pilih bencana terbesar atau kemenangan terbaikmu. Yang biasa-biasa saja justru paling banyak bercerita.',
    sections: [
      { id: 'angka', title: 'Mulai dari dua angka', body:
        p('Tulis dua angka: berapa lama kamu kira di awal, dan berapa lama kenyataannya. Berhenti di situ dulu. Perhatikan apakah kamu langsung ingin menambahkan penjelasan seperti “tapi waktu itu kan ada...”. Dorongan itu wajar, dan isinya akan kita pakai sebentar lagi.',
          'Sebagai teman berpikir, bayangkan tugasnya menambahkan pilihan kursi di aplikasi tiket konser. Perkiraan tiga hari, kenyataan enam. Ganti dengan tugasmu sendiri sambil membaca.') },
      { id: 'tahu', title: 'Apa yang sekarang kamu tahu?', body:
        p('Pertanyaan pertama: ' + b('apa yang kamu tahu sekarang, yang tidak kamu tahu saat menyebut angka pertama?') + ' Jawab dengan kejadian yang spesifik.',
          'Untuk pilihan kursi, jawabannya mungkin begini: dua orang bisa memilih kursi yang sama pada detik yang sama, dan kursi yang ditinggalkan di tengah pembayaran harus dilepas lagi.') +
        iceberg('Perkiraan awal dan sisanya', 'Isi bagian bawah dengan temuanmu sendiri. Dua atau tiga sudah cukup.', '“Tampilkan denah, orang pilih kursi”',
          'Dua orang memilih kursi yang sama', 'Kursi tertahan lalu ditinggalkan', 'Denah berbeda di tiap gedung', 'Layar kecil dengan ratusan kursi') +
        p('Kalau daftarmu berisi hal yang sudah diketahui orang lain di tim, kamu mungkin kurang bertanya. Kalau berisi hal yang tertulis di kode, kamu mungkin menyebut angka sebelum melihatnya. Kalau berisi hal yang tidak mungkin diketahui siapa pun di awal, angka tunggalmu yang terlalu percaya diri.') },
      { id: 'kapan', title: 'Kapan kamu mulai tahu akan meleset?', body:
        p('Hampir selalu ada jarak antara saat kamu curiga dan saat kamu mengabarkannya. Ingat-ingat keduanya.') +
        ul(b('Jaraknya beberapa jam.') + ' Kamu termasuk orang yang nyaman membawa kabar buruk. Pertahankan, dan fokuskan perbaikan pada tebakan awal.',
          b('Jaraknya satu atau dua hari.') + ' Biasanya ada harapan untuk mengejar. Tanyakan, pernahkah harapan itu berhasil?',
          b('Orang lain yang lebih dulu bertanya.') + ' Angka yang meleset mungkin bukan masalah utamamu. Orang lebih mudah memaafkan enam hari yang dikabari di hari kedua daripada empat hari yang mengejutkan.') +
        p('Pertanyaan ini layak dijawab jujur, karena memperbaiki waktu mengabari sering lebih gampang daripada memperbaiki kemampuan menebak.') },
      { id: 'arah', title: 'Satu kejadian atau kebiasaan?', body:
        p('Sekarang ingat tiga tugas lain. Tidak perlu angka persis. Cukup arahnya: lebih cepat, pas, atau lebih lambat.') +
        dots('Membaca jawabanmu', 'Titiknya menggambarkan seberapa perlu kamu mengubah cara memperkirakan, sekadar pembanding.',
          ['Arahnya campur', 2, 'Tebakanmu cukup seimbang. Perkecil jarak melesetnya dengan memecah tugas.'],
          ['Semua lebih lambat', 5, 'Ada yang selalu terlupa. Cari kegiatan yang muncul berulang.'],
          ['Semua lebih cepat', 3, 'Kamu mungkin melonggarkan terlalu banyak karena takut meleset.'],
          ['Tidak ingat', 4, 'Kamu belum punya bahan. Mulai mencatat dari tugas ini.']) +
        p('“Tidak ingat” adalah jawaban yang paling umum dan tidak perlu disesali. Ingatan memang tidak dirancang untuk menyimpan durasi. Itulah pekerjaan catatan.') },
      { id: 'penjelasan', title: 'Kembali ke penjelasan tadi', body:
        p('Ambil lagi kalimat “tapi waktu itu kan ada...” yang tadi kamu tahan. Uji dengan satu pertanyaan: seberapa besar kemungkinan hal semacam itu datang lagi dalam sebulan ke depan?',
          'Server yang mati karena banjir mungkin tidak. Rekan yang sakit, rapat mendadak, dan data yang tidak rapi hampir pasti datang lagi, hanya dengan nama lain. Penjelasan golongan kedua sebaiknya pindah tempat, dari alasan setelah terlambat menjadi baris dalam perkiraan.') +
        anatomy('Mengubah alasan menjadi baris', 'Kalimat yang sama, dipakai lebih awal.',
          ['Rekan pengulas sedang penuh,', 'Hal biasa yang akan terulang. Beri tempat.'],
          ['jadi menunggu dua hari.', 'Ukurannya sudah kamu tahu dari kejadian ini. Pakai sebagai angka awal.']) },
      { id: 'langkah', title: 'Satu langkah berikutnya', body:
        p('Pilih satu saja dari temuanmu, yang paling mungkin terulang, lalu tulis sebagai pertanyaan untuk tugas berikutnya. Dari contoh tiket konser, pertanyaannya adalah: “apa yang terjadi kalau dua orang melakukan ini bersamaan?”',
          'Tempelkan pertanyaan itu di tempat kamu biasa menerima tugas. Setelah tugas berikutnya selesai, lihat lagi dua angkanya. Mungkin tetap meleset. Kalau penyebabnya sudah berbeda, berarti kamu belajar sesuatu.') },
    ],
  },
];
