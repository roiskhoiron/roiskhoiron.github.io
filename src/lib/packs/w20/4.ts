import { p, ul, ol, b, table, fig, node, arr, row, vs, checks, chat, story, anatomy, screens, dots, quote } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w20-19-tiga-kalimat-kabar-pertama',
    title: 'Kabar Pertama yang Hanya Tiga Kalimat',
    excerpt: 'Tidak ada penyebab, tidak ada jam selesai, dan justru karena itu tidak ada yang bisa salah. Bedah kabar pertama yang selesai ditulis dalam hitungan menit.',
    tags: ['Menulis', 'Insiden'],
    lead: 'Kabar pertama sering dibayangkan sebagai pengumuman resmi yang harus lengkap. Padahal tugasnya sangat sempit: membuat orang yang terjebak tahu harus melakukan apa sampai kabar berikutnya.',
    sections: [
      { id: 'draf', title: 'Tiga kalimat di hadapan orang yang ragu', body:
        p('Kembali ke palang parkir yang menolak orang yang sudah membayar. Kamu di layanan pelanggan, bosan menunggu izin. Daripada bertanya lagi “boleh bilang apa?”, kamu menulis tiga kalimat, lalu menyodorkannya kepada programmer yang bertugas dengan satu pertanyaan: “Mana yang salah?”') +
        anatomy('Kabar pertama', 'Coba cari kalimat yang masih bisa meleset.',
          ['Sejak sekitar pukul 15.40, sebagian pengguna yang sudah membayar ditolak di palang keluar.', 'Apa yang gagal, siapa yang kena, sejak kapan.'],
          ['Tunjukkan layar bertuliskan Lunas kepada petugas, palang akan dibukakan.', 'Apa yang bisa dilakukan pada menit ini juga.'],
          ['Kami sedang menanganinya dan akan memberi kabar lagi pukul 17.15, selesai atau belum.', 'Ada orang yang bekerja, dan ada jam untuk ditunggu.']) +
        p('Ia membaca, mencari alasan untuk menahan, dan tidak menemukannya. Pertanyaan “mana yang salah?” memindahkan beban pembuktian. Sebelumnya kamu harus membuktikan bahwa bicara itu aman. Sekarang ia harus menunjuk kalimat yang tidak aman.') },
      { id: 'tidak-ada', title: 'Yang sengaja tidak ditulis', body:
        p('Kekuatan kabar ini banyak datang dari isinya yang ditinggalkan. Tidak ada penyebab, jadi tidak ada dugaan yang harus ditarik. Tidak ada jam selesai, jadi tidak ada janji yang bergantung pada nasib. Tidak ada istilah teknis, jadi petugas parkir pun bisa membacakannya.',
          'Ada satu kata kecil yang bekerja keras, yaitu “sebagian”. Tanpa kata itu, orang yang belum mengalami masalah akan ikut panik. Ada pula “sekitar” di depan pukul 15.40, karena kamu tahu dari laporan pertama dan bukan dari catatan yang pasti. Kejujuran kecil seperti ini tidak melemahkan kabar.') },
      { id: 'berubah', title: 'Apa yang berubah setelah terkirim', body:
        p('Palangnya tetap rusak. Tidak ada satu baris kode pun yang bergerak karena tiga kalimat itu. Yang berubah adalah cara orang menunggu.') +
        vs('Di dalam mobil, sebelum dan sesudah', 'Tanpa kabar', 'Setelah tiga kalimat',
          ['Menekan tombol berulang', 'Memanggil petugas'],
          ['Menimbang membayar lagi', 'Tahu bahwa Lunas sudah cukup'],
          ['Menulis “sudah bisa belum?”', 'Menunggu pukul 17.15']) +
        p('Di dalam kantor pun ada perubahan. Pertanyaan yang sama mulai jarang, sehingga pesan yang tersisa bisa dibaca satu per satu. Di antara sisa itulah biasanya ada kasus khusus yang membutuhkan manusia.') },
      { id: 'kirim', title: 'Kirim ke mana saja', body:
        p('Teks yang bagus tidak menolong kalau berhenti di satu tempat. Untuk kejadian ini ada tiga tujuan: semua percakapan yang sedang terbuka, halaman bantuan yang akan dibuka orang berikutnya, dan pengelola gedung yang petugasnya menjalankan jalan darurat.',
          'Pakai kata-kata yang sama di ketiganya. Kalau halaman bantuan menulis “petugas akan membantu” sementara pesan ke pengelola menulis “tolong buka untuk yang lapor saja”, dua orang akan berdebat di depan palang dengan dua versi di tangan.') },
      { id: 'menit', title: 'Berapa lama menulisnya', body:
        p('Menulis tiga kalimat seperti ini bisa selesai dalam beberapa menit. Yang lama adalah masa sebelum menulis, ketika semua orang mengira bahannya belum ada. Coba periksa gangguan terakhirmu: kapan fakta terakhir yang dipakai di kabar pertama sebenarnya diketahui? Selisih antara jam itu dan jam kabar terkirim adalah waktu yang bisa kamu hemat.',
          'Kalau selisihnya besar, penyebabnya jarang pada kemampuan menulis. Lebih sering karena tidak ada yang merasa bertugas menulis, atau tidak ada yang berani menekan kirim.') },
      { id: 'pertama', title: 'Kenapa kabar pertama paling menentukan', body:
        p('Kabar kedua dan seterusnya dibaca oleh orang yang sudah tahu ada yang mengurus. Kabar pertama dibaca oleh orang yang belum tahu apa-apa, sering kali sambil berdiri, dengan satu tangan, dan dengan klakson di belakangnya. Ia tidak punya waktu untuk mencari bagian yang penting.',
          'Karena itu urutannya juga berarti. Kalimat keadaan membuat ia yakin bahwa pesan ini tentang dirinya. Kalimat tindakan menggerakkannya. Kalimat waktu membolehkannya berhenti memantau. Kalau kalimat waktu dipasang di depan, ia akan bertanya-tanya jam itu untuk apa. Kalau kalimat tindakan ditaruh setelah paragraf panjang, mungkin ia sudah telanjur membayar lagi.',
          'Kamu bisa mengujinya dengan membacakan teksnya kepada seseorang tanpa memperlihatkan layar. Setelah selesai, minta ia mengulang apa yang harus dilakukan. Bila ia bisa menjawab tanpa meminta dibacakan ulang, kabarnya siap.') },
      { id: 'batas', title: 'Batas tiga kalimat', body:
        p('Angka tiga hanya pegangan. Kalau ada dua kelompok yang harus melakukan hal berbeda, tulis dua kabar terpisah daripada satu kabar yang bercabang. Kalau keselamatan terlibat, peringatannya didahulukan dan orang yang berwenang ikut memeriksa.',
          'Kabar pertama juga menciptakan utang. Kalimat ketiganya menyebut jam, dan jam itu akan datang. Jangan mengirimnya kalau tidak ada yang mau memegang tugas pukul 17.15.',
          'Di luar itu, jangan menunggu tulisannya indah. Seorang pengemudi yang tertahan tidak akan menilai gayamu. Ia akan membaca sekali, menoleh, lalu menyadari ada petugas di sebelah kanannya.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w20-20-mana-yang-salah',
    title: '“Mana yang Salah?” dan Laptop yang Menutupi Kode',
    excerpt: 'Draf kabar sudah jadi, orang yang harus menyetujui sedang tenggelam dalam pekerjaan. Cara meminta persetujuan yang bisa dijawab dalam hitungan detik.',
    tags: ['Kerja tim', 'Persetujuan'],
    lead: 'Kamu sudah tiga kali bertanya dan tiga kali dijawab “sebentar”. Yang keempat, kamu tidak bertanya. Kamu datang membawa kalimat jadi.',
    sections: [
      { id: 'momen', title: 'Dua orang, satu draf', body:
        p('Kasir di jaringan toko roti tidak bisa mencetak struk sejak pagi. Pembeli yang memerlukan struk untuk penggantian uang kantor mulai menumpuk di depan. Kamu menulis kabar untuk semua cabang, dan tinggal satu persetujuan yang kurang, yaitu dari orang yang sedang membongkar masalah pencetaknya.',
          'Ia duduk membungkuk ke layar. Kamu bisa menunggu ia menoleh, atau kamu bisa meletakkan draf di tempat yang mustahil tidak dilihat.') +
        chat('Dua cara meminta', 'Pertanyaan kedua lebih berani, dan jauh lebih mudah dijawab.',
          { who: 'Kamu', text: 'Aku boleh kabari cabang belum ya?', me: true },
          { who: 'Programmer', text: 'Bentar.' },
          { who: 'Kamu', text: 'Ini tiga kalimat yang mau kukirim. Mana yang salah?', me: true },
          { who: 'Programmer', text: '…Struk lama bisa dicetak ulang besok, jangan bilang hari ini. Sisanya benar.' }) },
      { id: 'terjadi', title: 'Yang sebenarnya sedang terjadi', body:
        p('Pertanyaan “boleh belum?” meminta orang mengambil keputusan besar. Ia harus membayangkan isi kabarmu, membayangkan akibatnya, lalu menanggung jawabannya. Bagi kepala yang sedang penuh, jawaban paling hemat adalah menunda.',
          'Pertanyaan “mana yang salah?” meminta tugas yang jauh lebih kecil: membandingkan tiga kalimat dengan yang ia tahu. Itu jenis pekerjaan yang memang sedang ia lakukan sejak pagi. Orang yang ahli juga cenderung sulit membiarkan kesalahan lewat, jadi ia akan membaca dengan sungguh-sungguh.',
          'Ketika ia terdiam lama setelah membaca, jangan buru-buru mengisi keheningan. Ia mungkin sedang mencari alasan untuk berkata jangan, dan perlahan menyadari bahwa alasannya tidak ada.') },
      { id: 'tanda', title: 'Tanda kamu perlu berhenti bertanya', body:
        ul('Jawaban “sebentar” sudah datang dua kali tanpa menyebut jam.',
          'Kamu bertanya hal yang sama dengan kata-kata yang makin sopan.',
          'Orang di luar mulai membuat keputusan sendiri, misalnya cabang menulis struk tangan dengan format berbeda-beda.',
          'Kamu sebenarnya sudah tahu isi kabarnya, dan hanya mencari seseorang untuk ikut menanggung.') +
        p('Tanda terakhir layak diakui dengan jujur. Mencari teman untuk menanggung itu manusiawi. Draf yang jelas membuat beban yang dibagi menjadi kecil.') },
      { id: 'sepuluh', title: 'Sepuluh menit bersama draf itu', body:
        story('Dari draf ke terkirim', 'Waktunya contoh.',
          { at: 'Menit 0–3', title: 'Tulis dan pangkas', text: 'Tiga kalimat. Buang dugaan sebelum orang lain sempat membacanya.' },
          { at: 'Menit 3–4', title: 'Sodorkan', text: 'Tunjukkan di layar atau cetak. Tanyakan mana yang salah.' },
          { at: 'Menit 4–5', title: 'Diam', text: 'Biarkan ia membaca sampai selesai.' },
          { at: 'Menit 5–6', title: 'Perbaiki di tempat', text: 'Ubah kalimat yang ditunjuk sambil ia melihat.', mood: 'up' },
          { at: 'Menit 6–10', title: 'Kirim dan laporkan', text: 'Beri tahu ia bahwa sudah terkirim dan jam berapa kamu akan kembali.' }) +
        p('Langkah “perbaiki di tempat” mencegah putaran kedua. Kalau kamu pergi dulu untuk merapikan, kamu harus mengganggunya lagi untuk memastikan.') },
      { id: 'jauh', title: 'Kalau ia tidak satu ruangan', body:
        p('Meletakkan laptop di atas papan ketik orang tentu tidak bisa dilakukan dari jauh. Versi jarak jauhnya: kirim draf dalam satu pesan utuh, tulis bahwa kamu hanya memerlukan jawaban atas “mana yang salah?”, lalu telepon sebentar untuk memberi tahu bahwa pesannya menunggu.',
          'Jangan memecah draf menjadi beberapa pesan pendek. Orang yang sibuk mungkin hanya membaca potongan terakhir dan menyetujui sesuatu yang belum ia lihat seluruhnya.') },
      { id: 'alasan', title: 'Kalau jawabannya “jangan dulu” lagi', body:
        p('Kadang ia sudah membaca, tidak menemukan yang salah, dan tetap berkata jangan dulu. Tanyakan apa yang akan ia ketahui nanti dan belum ia ketahui sekarang. Mungkin jawabannya masuk akal: lima menit lagi hasil uji cetak ulang keluar, dan itu akan mengubah kalimat kedua. Baik, tunggu lima menit.',
          'Kalau ia tidak bisa menyebutkannya, tawarkan pembagian yang ringan. Kalimat pertama dikirim sekarang, sisanya menyusul. Cabang jadi tahu bahwa masalahnya sudah diketahui, dan ia tetap memegang bagian yang membuatnya ragu.',
          'Kamu juga boleh bertanya siapa yang bisa memutuskan kalau ia terlalu sibuk. Memindahkan keputusan kepada orang yang punya waktu sering menjadi kelegaan bagi kalian berdua. Programmer yang sedang mengejar penyebab jarang ingin menjadi penjaga gerbang untuk kata-kata.') },
      { id: 'hati', title: 'Yang perlu dijaga', body:
        p('Cara ini tidak boleh berubah menjadi paksaan. Kalau ia berkata satu kalimat salah, hapus, walau kalimat itu favoritmu. Kalau ia meminta satu menit untuk memeriksa data, beri satu menit, karena pertanyaanmu memang mengundang pemeriksaan.',
          'Pilih juga waktunya. Jangan menutup layar orang yang sedang mengetik perintah ke sistem yang dipakai pembeli. Lihat dulu tangannya. Tunggu sampai ia berhenti mengetik, dan baru sodorkan.',
          'Setelah hari itu selesai, bicarakan supaya kejadiannya tidak berulang. Mungkin untuk struk yang gagal tercetak, kabar ke cabang boleh dikirim tanpa menunggu siapa pun. Persetujuan yang sama untuk ketiga kalinya biasanya sudah layak menjadi aturan.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w20-21-kabar-mengubah-cara-menunggu',
    title: 'Kabar Pendek Tidak Memperbaiki, Tetapi Mengubah Penantian',
    excerpt: 'Lama gangguannya sama, rasanya bisa sangat berbeda. Tiga hal yang membuat penantian lebih ringan, dan kenapa tim yang memperbaiki ikut merasakan manfaatnya.',
    tags: ['Pengalaman pengguna', 'Cara berpikir'],
    lead: 'Menunggu dua puluh menit di halte dengan papan jadwal dan tanpa papan jadwal adalah dua pengalaman yang berbeda, walau busnya datang pada detik yang sama.',
    sections: [
      { id: 'prinsip', title: 'Prinsipnya', body:
        p('Lamanya gangguan ditentukan oleh perbaikan. Beratnya gangguan ditentukan juga oleh hal lain, yaitu seberapa banyak yang harus ditebak orang selama menunggu. ' + b('Kabar bekerja pada bagian yang kedua') + '.',
          'Karena itulah kabar pendek bisa terasa menolong walau tidak memperbaiki apa pun. Ia tidak menipu orang supaya merasa lebih baik. Ia mengambil alih pekerjaan menebak yang tadinya mereka lakukan sendiri.') },
      { id: 'tiga', title: 'Tiga tebakan yang diangkat', body:
        table(['Yang ditebak orang', 'Selama masih ditebak', 'Setelah dikabari'],
          ['Apakah ini hanya terjadi padaku?', 'Memeriksa ponsel, menyalakan ulang, menyalahkan diri', 'Berhenti memeriksa'],
          ['Apakah ada jalan lain?', 'Mencoba segala cara, termasuk yang merugikan', 'Memakai satu cara yang aman'],
          ['Sampai kapan aku begini?', 'Tidak berani beranjak', 'Pergi dulu, kembali pada jamnya']) +
        p('Baris ketiga paling sering diremehkan. Orang yang tidak tahu kapan akan mendengar sesuatu harus terus berjaga. Ia tidak bisa makan, tidak bisa menjemput anak, tidak bisa mengerjakan hal lain dengan tenang. Satu jam yang disebutkan mengembalikan kebebasan itu kepadanya, walau pada jam tersebut gangguannya mungkin belum selesai.') },
      { id: 'contoh', title: 'Dua layar untuk gangguan yang sama', body:
        p('Lihat aplikasi pemesanan lapangan bulu tangkis yang tidak bisa menampilkan jadwal. Kerusakannya sama, pengetahuan timnya sama.') +
        screens('Pukul 18.10 di dua dunia', 'Perbedaannya hanya kalimat.',
          { name: 'Tanpa kabar', state: 'loading', text: 'Memuat jadwal…' },
          { name: 'Dengan kabar', state: 'error', text: 'Jadwal belum bisa tampil. Pesanan malam ini tetap berlaku. Kabar lagi 18.40.', button: 'Lihat pesananku' }) +
        p('Pemain di layar kiri tidak tahu apakah lapangannya masih miliknya. Ia mungkin menelepon pengelola, atau membatalkan teman-temannya. Pemain di layar kanan mengikat tali sepatu dan berangkat. Kalimat “pesanan malam ini tetap berlaku” sudah menyelesaikan masalahnya, sekalipun jadwalnya baru tampil dua jam kemudian.') },
      { id: 'dua-sisi', title: 'Tim yang memperbaiki ikut tertolong', body:
        p('Manfaat kabar juga mengalir ke arah sebaliknya. Pertanyaan berkurang, tentu saja. Yang lebih penting, tekanan untuk mengambil jalan pintas ikut turun.',
          'Selama orang di luar menebak-nebak, setiap menit terasa mahal, dan tim terdorong memasang perbaikan yang belum diperiksa. Setelah pemain tahu pesanannya berlaku, tidak ada yang rugi kalau jadwal diperbaiki dengan benar. Kabar membeli waktu untuk bekerja hati-hati.') +
        dots('Siapa yang merasakan manfaatnya', 'Perkiraan untuk membandingkan, tanpa pengukuran.',
          ['Orang yang sedang tertahan', 5, 'Tahu harus melakukan apa.'],
          ['Tim layanan', 4, 'Punya kalimat yang seragam.'],
          ['Tim yang memperbaiki', 3, 'Lebih jarang disela, lebih berani teliti.'],
          ['Kerusakannya sendiri', 0, 'Tidak berubah sama sekali.']) },
      { id: 'isi', title: 'Pendek boleh, kosong jangan', body:
        p('Kabar tidak harus panjang untuk mengubah penantian, tetapi ia harus mengangkat setidaknya satu tebakan. “Kami menyadari adanya kendala” hanya menjawab tebakan pertama, dan itu pun setengah, karena pemain belum tahu apakah kendalanya sama dengan yang ia alami.',
          'Coba hitung dengan cara ini. Ambil kabarmu, lalu cocokkan dengan tiga baris di tabel tadi. Kalimat yang tidak mengangkat satu baris pun boleh dibuang. Kalau hasilnya hanya dua kalimat, berarti dua kalimat memang cukup.',
          'Panjang justru bisa menambah beban. Orang yang cemas akan membaca pengumuman panjang sambil mencari satu kepastian yang ia perlukan, dan setiap paragraf yang tidak memuatnya menambah kecurigaan bahwa ada sesuatu yang disembunyikan.') },
      { id: 'lain', title: 'Di luar aplikasi pun berlaku', body:
        p('Tukang yang memperbaiki atap rumahmu berkata, “Hari ini baru membongkar, jadi nanti malam masih bocor. Pindahkan kasur ke kamar depan, besok sore saya tutup.” Atapmu belum lebih baik. Malammu sudah.',
          'Guru yang belum selesai memeriksa ujian bisa menulis, “Baru setengah yang terkoreksi. Nilai kubagikan Kamis, dan tidak ada yang perlu remedial sebelum itu.” Murid tetap belum tahu nilainya, tetapi mereka bisa berhenti mengira-ngira apakah harus belajar malam ini.') },
      { id: 'batas', title: 'Jangan memakainya sebagai obat bius', body:
        p('Prinsip ini berhenti berlaku ketika kabar dipakai untuk membuat orang menerima gangguan yang seharusnya tidak terjadi. Pengumuman yang ramah setiap minggu tentang jadwal yang rusak setiap minggu akhirnya terbaca sebagai ejekan. Kabar yang baik membeli waktu, dan waktu itu harus benar-benar dipakai untuk memperbaiki.',
          'Kabar juga hampir tidak mengubah apa-apa bagi orang yang kerugiannya nyata dan tidak punya jalan lain. Seseorang yang kehilangan uang karena gangguanmu tidak perlu ditenangkan. Ia perlu diurus.',
          'Untuk mengetahui apakah kabarmu bekerja, tanyakan satu hal setelah membacanya: ' + b('apakah orang ini sekarang bisa melakukan sesuatu yang tadi tidak bisa ia lakukan?') + ' Pergi, menunggu dengan tenang, atau memakai cara lain, semuanya dihitung. Kalau tidak ada yang berubah, kabarnya masih berupa hiasan.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w20-22-mohon-maaf-atas-ketidaknyamanan',
    title: 'Mitos: Permintaan Maaf yang Sopan Sudah Cukup Jadi Kabar',
    excerpt: '“Mohon maaf atas ketidaknyamanannya” sopan tetapi kosong. Kenapa permintaan maaf perlu diletakkan setelah informasi, dan cara membuatnya terdengar sungguhan.',
    tags: ['Menulis', 'Empati'],
    lead: '“Mohon maaf atas ketidaknyamanannya.” Kamu pasti pernah menerimanya. Mungkin kamu bahkan bisa mengucapkannya tanpa melihat teks. Justru karena itu, kalimatnya sudah tidak lagi terdengar.',
    sections: [
      { id: 'nyaman', title: 'Kenapa kalimat ini begitu disukai', body:
        p('Tidak ada yang akan menegurmu karena menulis “mohon maaf atas ketidaknyamanannya”. Kalimatnya sopan, bisa dipakai untuk semua kejadian, dan tidak menjanjikan apa pun. Bagi orang yang takut salah bicara, ia adalah tempat berlindung yang sempurna.',
          'Ada niat baik di sana juga. Kamu merasa tidak enak, dan meminta maaf adalah hal pertama yang diajarkan sejak kecil ketika merugikan orang. Jadi ia muncul di baris pertama, lalu sering kali menjadi satu-satunya baris.') },
      { id: 'baca', title: 'Cara orang membacanya', body:
        p('Seorang pembeli tiket konser sudah berada di depan pintu masuk. Kode tiketnya tidak muncul di aplikasi. Ia membuka halaman bantuan dan menemukan ini:') +
        quote('Kepada pelanggan setia, saat ini sedang terjadi kendala teknis. Mohon maaf atas ketidaknyamanannya. Terima kasih atas pengertian dan kesabarannya.') +
        p('Ia membaca tiga kalimat dan tidak membawa pulang apa pun. Kendala apa? Apakah tiketnya masih sah? Apakah ia harus tetap berdiri di sini? Permintaan maaf itu ditujukan kepadanya, tetapi tidak menjawab satu pun kecemasannya.',
          'Kata “ketidaknyamanan” malah menambah jarak. Bagi orang yang membeli tiket berbulan-bulan lalu dan mendengar lagu pertama dari luar pagar, kejadiannya jauh lebih besar daripada rasa tidak nyaman. Terima kasih atas kesabaran yang belum ia berikan juga terdengar seperti perintah.') },
      { id: 'biaya', title: 'Yang hilang bersama kalimat kosong', body:
        p('Kerugiannya lebih dari soal rasa. Karena sudah ada pengumuman, tim merasa kewajibannya selesai. Halaman bantuan tampak terisi, sehingga tidak ada yang sadar bahwa informasi terpentingnya belum ditulis. Pengumuman kosong bisa lebih berbahaya daripada halaman kosong, sebab ia menghentikan orang mencari.',
          'Kerugian berikutnya baru terasa lain kali. Permintaan maaf yang dipakai untuk semua hal kehilangan bobotnya. Saat kamu benar-benar perlu meminta maaf atas kesalahan yang serius, kata-katanya sudah aus.') },
      { id: 'susun', title: 'Letakkan maaf setelah tiga hal', body:
        p('Kamu tidak perlu membuang permintaan maaf. Pindahkan saja. Informasi lebih dulu, karena itulah yang sedang dicari. Setelah kebutuhannya terjawab, orang punya ruang untuk mendengar bahwa kamu menyesal.') +
        anatomy('Untuk orang di depan pintu konser', 'Permintaan maafnya menjadi bagian terakhir, dan menyebut hal yang benar-benar ia alami.',
          ['Sejak sekitar pukul 18.30, kode tiket tidak muncul di aplikasi.', 'Yang gagal, dan sejak kapan.'],
          ['Tiket tetap sah. Tunjukkan surel pembelian dan kartu identitas di pintu B.', 'Kecemasan terbesar dijawab, lalu jalannya.'],
          ['Kabar berikutnya pukul 18.50.', 'Jam untuk ditunggu.'],
          ['Maaf, malam yang kamu tunggu lama jadi dimulai dengan antre.', 'Maaf yang hanya cocok untuk kejadian ini.']) },
      { id: 'sungguh', title: 'Maaf yang terdengar seperti maaf', body:
        p('Ada uji sederhana. Kalau kalimat maafmu bisa disalin ke gangguan lain tanpa mengubah satu kata pun, orang akan merasakannya sebagai teks otomatis. Kalimat yang menyebut kejadiannya hanya cocok untuk satu tempat, dan itulah yang membuatnya hidup.') +
        ul('Sebut akibat yang ia rasakan, dengan ukuran yang wajar. Jangan membesar-besarkan.',
          'Hindari “apabila ada yang merasa dirugikan”. Kata “apabila” meragukan pengalaman mereka.',
          'Jangan menyelipkan pembelaan. “Maaf, tetapi ini di luar kendali kami” akan terbaca mulai dari kata “tetapi”.',
          'Kalau ada hal yang bisa diganti, sebutkan caranya. Untuk yang belum diputuskan, katakan kapan keputusannya keluar.') },
      { id: 'ganti', title: 'Membersihkan templat lama', body:
        p('Kalimat semacam ini sering hidup di tempat yang tidak diperiksa siapa pun: balasan otomatis, halaman galat, atau dokumen templat yang dibuat bertahun-tahun lalu. Cari kata “ketidaknyamanan” di semua tempat itu, lalu lihat apa yang ada di sekitarnya.',
          'Untuk setiap temuan, tambahkan satu informasi yang berguna. Halaman galat bisa menyebut bahwa isian orang belum hilang. Balasan otomatis bisa menyebut kapan manusia akan membacanya. Kalau tidak ada informasi yang bisa ditambahkan, pertimbangkan apakah pesan itu perlu dikirim sama sekali.') },
      { id: 'benar', title: 'Kapan maaf boleh berdiri paling depan', body:
        p('Mitos ini punya sisi benar. Permintaan maaf memang penting, dan ada saat ia harus datang paling awal. Kalau kamu membalas satu orang yang kehilangan sesuatu karena kesalahanmu, membuka dengan “ini salah kami” lebih pantas daripada langsung menyodorkan prosedur. Dalam percakapan langsung, kamu bisa membaca wajah dan menyesuaikan urutannya.',
          'Untuk layanan tertentu, permintaan maaf juga punya akibat hukum atau aturan yang mengikat. Kalau tempatmu seperti itu, tanyakan dulu kepada orang yang berwenang soal kata-katanya.',
          'Selain itu, coba lakukan percobaan ini pada pengumuman terakhir timmu. Tutup kalimat maaf dan ucapan terima kasihnya dengan tangan. Baca yang tersisa. Kalau tidak ada yang tersisa, kamu tahu apa yang harus ditulis lebih dulu lain kali.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w20-23-templat-kabar-tinggal-isi',
    title: 'Templat Kabar Pertama yang Tinggal Diisi',
    excerpt: 'Satu paragraf dengan lima ruang kosong untuk menit-menit paling sibuk. Lengkap dengan contoh pengisian dari aplikasi laundry dan cara menangani ruang yang sulit.',
    tags: ['Template', 'Menulis'],
    lead: 'Templat ini sengaja membosankan. Di menit yang tegang kamu tidak perlu mencari kata yang bagus, kamu hanya perlu mengisi ruang yang kosong dengan benar.',
    sections: [
      { id: 'templat', title: 'Teksnya', body:
        quote('Sejak sekitar pukul [jam], [siapa] tidak bisa [melakukan apa]. Untuk sementara, [yang bisa dilakukan sekarang]. Kami sedang menanganinya dan akan memberi kabar lagi pukul [jam], selesai atau belum.') +
        p('Salin dan simpan di tempat yang bisa kamu buka dari ponsel. Kata “selesai atau belum” jangan dihapus walau terasa berlebihan. Frasa itulah yang membuat pembaca tahu bahwa jam tersebut adalah jam kabar, dan mencegahnya dibaca sebagai janji beres.') },
      { id: 'isi', title: 'Mengisi lima ruang', body:
        p('Contohnya aplikasi laundry antar jemput. Sejak pagi, pelanggan tidak bisa memilih jam penjemputan. Kurir tetap jalan, dan cucian yang sudah masuk aman.') +
        table(['Ruang', 'Isi yang kurang menolong', 'Isi yang lebih baik'],
          ['[jam] mulai', 'Hari ini', '08.20'],
          ['[siapa]', 'Pengguna kami', 'Pelanggan yang memesan jemputan baru'],
          ['[melakukan apa]', 'Mengakses modul jadwal', 'Memilih jam penjemputan'],
          ['[yang bisa dilakukan]', 'Mohon bersabar', 'Balas pesan ini dengan alamat dan jam, kurir akan kami jadwalkan'],
          ['[jam] kabar', 'Secepatnya', '09.15']) +
        p('Hasilnya: “Sejak sekitar pukul 08.20, pelanggan yang memesan jemputan baru tidak bisa memilih jam penjemputan. Untuk sementara, balas pesan ini dengan alamat dan jam yang diinginkan, kurir akan kami jadwalkan. Kami sedang menanganinya dan akan memberi kabar lagi pukul 09.15, selesai atau belum.”') },
      { id: 'sulit', title: 'Kalau ada ruang yang sulit diisi', body:
        ol(b('Jam mulainya tidak tahu.') + ' Pakai jam laporan pertama dan tulis “sejak sekitar”. Perbaiki di kabar berikutnya kalau ternyata lebih awal.',
          b('Siapa yang kena belum jelas.') + ' “Sebagian pelanggan” sudah jujur. Jangan menulis “semua” hanya karena pesannya ramai.',
          b('Belum ada jalan sementara.') + ' Ganti kalimat kedua dengan “Untuk sementara belum ada jalan lain”. Tambahkan apa yang sebaiknya tidak dilakukan, misalnya jangan memesan berulang kali.',
          b('Bingung memilih jam kabar.') + ' Pilih jam yang pasti sanggup kamu tepati, dan yang masih pantas untuk orang yang sedang menunggu.') +
        p('Kalau dua ruang atau lebih tidak bisa diisi, mungkin gangguannya memang belum dipastikan. Luangkan beberapa menit untuk memeriksanya, lalu kembali ke templat ini.') },
      { id: 'kirim', title: 'Kirim satu teks ke tiga tempat', body:
        fig('Satu sumber, tiga tujuan', 'Teksnya disalin utuh. Tidak ada yang menulis ulang dengan gayanya sendiri.',
          row(node('Teks jadi', 'Satu versi', true), arr(), node('Yang tertahan', 'Balasan di percakapan'), node('Yang akan datang', 'Halaman bantuan'), node('Jalan darurat', 'Grup kurir'))) +
        p('Kurir sering terlewat, padahal merekalah yang akan ditanya di depan pintu. Untuk mereka, tambahkan satu baris di bawah teks yang sama: “Kalau pelanggan bertanya, bacakan saja teks di atas.” Dengan begitu tidak lahir versi kedua di lapangan.') },
      { id: 'cek', title: 'Periksa sebelum mengirim', body:
        checks('Satu menit terakhir',
          'Tidak ada lagi tanda kurung siku yang tertinggal.',
          'Orang di luar tim mengerti setiap kata.',
          'Jalan sementaranya sudah dicoba atau dipastikan ke orang yang menjalankannya.',
          'Ada orang yang akan mengirim kabar pada jam yang disebut.',
          'Teks di ketiga tempat sama persis.') +
        p('Butir pertama terdengar sepele, sampai kamu menerima pesan dari sebuah layanan yang berbunyi “sejak pukul [jam]”. Tidak ada yang lebih cepat mengubah kabar menjadi bahan tertawaan.') },
      { id: 'kedua', title: 'Menyiapkan penyambungnya sekalian', body:
        p('Templat pertama selalu berujung pada kabar kedua, jadi simpan pasangannya di dokumen yang sama. Ada dua bentuk yang paling sering dipakai.') +
        ul(b('Belum selesai:') + ' “Pukul [jam] ini [apa yang gagal] masih belum bisa. [Yang bisa dilakukan] tetap berlaku. Yang sudah kami pastikan: [satu fakta]. Kabar berikutnya pukul [jam].”',
          b('Sudah pulih:') + ' “Sejak pukul [jam], [melakukan apa] sudah bisa lagi. [Hal yang perlu diperiksa pengguna, atau tidak perlu melakukan apa-apa].”') +
        p('Untuk laundry tadi, kabar penutupnya perlu menyebut pelanggan yang telanjur memesan lewat balasan pesan. Mereka harus tahu bahwa jemputannya sudah tercatat, supaya tidak memesan sekali lagi lewat aplikasi begitu jadwalnya tampil kembali.') },
      { id: 'ubah', title: 'Menyesuaikan tanpa merusak', body:
        p('Ganti sapaannya supaya cocok dengan cara timmu berbicara. “Kak”, “Bapak/Ibu”, atau tanpa sapaan sama sekali, semuanya boleh. Permintaan maaf bisa ditambahkan di akhir. Kalau pembacamu campuran beberapa bahasa, siapkan terjemahannya sekarang, jangan saat gangguan.',
          'Yang sebaiknya tidak diubah adalah urutannya. Orang yang panik sering hanya membaca dua baris pertama, jadi keadaan dan jalan keluarnya harus berada di sana.',
          'Templat ini tidak dibuat untuk semua kejadian. Jangan memakainya untuk membalas satu orang yang punya masalah pribadi dengan akunnya, dan jangan mengandalkannya untuk kebocoran data atau hal yang menyangkut keselamatan. Untuk selebihnya, latih sekali hari ini: isi kelima ruangnya dengan gangguan terakhir yang kamu ingat, lalu hitung berapa menit yang kamu perlukan.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w20-24-tulis-tiga-kalimat-versimu',
    title: 'Tulis Tiga Kalimatmu dan Lihat Mana yang Paling Seret',
    excerpt: 'Latihan menulis kabar untuk gangguan yang pernah kamu alami. Kalimat yang paling sulit keluar akan menunjukkan apa yang sebenarnya belum disepakati timmu.',
    tags: ['Refleksi', 'Menulis'],
    lead: 'Siapkan kertas atau catatan kosong. Bagian ini lebih banyak kamu yang menulis, dan hasilnya hanya untuk matamu sendiri.',
    sections: [
      { id: 'pilih', title: 'Pilih gangguannya', body:
        p('Ingat gangguan terakhir yang kamu alami. Boleh sebagai pembuat, boleh juga sebagai pengguna yang kesal. Kalau kamu pengguna, bayangkan kamu tiba-tiba dipindahkan ke kursi pengirim kabar, dengan pengetahuan yang mungkin mereka punya saat itu.',
          'Jangan memilih gangguan yang paling dramatis. Aplikasi absensi yang menolak masuk pada Senin pagi sudah cukup. Beri dirimu lima menit, lalu tulis tiga kalimat: apa yang gagal, apa yang bisa dilakukan sekarang, dan kapan kabar berikutnya. Berhenti ketika waktunya habis, sekalipun belum rapi.') },
      { id: 'seret', title: 'Kalimat mana yang paling lama?', body:
        p('Lihat lagi tulisanmu. Salah satu dari tiga kalimat itu mungkin membuatmu berhenti, menghapus, atau mengarang. Kalimat yang seret biasanya tidak menunjukkan kelemahan menulis. Ia menunjukkan informasi atau kesepakatan yang tidak ada.') +
        table(['Yang seret', 'Yang mungkin hilang', 'Pertanyaan untuk timmu'],
          ['Kalimat keadaan', 'Cara melihat dampak dengan cepat', 'Di mana kita bisa melihat siapa saja yang kena?'],
          ['Kalimat tindakan', 'Jalan darurat yang disiapkan', 'Kalau fitur ini mati, orang harus lewat mana?'],
          ['Kalimat waktu', 'Orang yang bertugas mengabari', 'Siapa yang menepati jamnya?'],
          ['Tidak ada yang seret', 'Mungkin izin mengirimnya', 'Boleh dikirim tanpa menunggu siapa?']) +
        p('Untuk absensi yang menolak masuk, kalimat kedua sering macet. Bolehkah karyawan mencatat jam masuk di kertas? Siapa yang akan memasukkannya nanti? Tidak ada kata-kata yang bisa menutupi pertanyaan yang belum dijawab itu.') },
      { id: 'tanya', title: 'Empat pertanyaan untuk drafmu', body:
        ol(b('Apa yang refleks kamu tulis pertama kali?') + ' Kalau itu permintaan maaf atau penyebab, kamu sedang menulis dari sudut pandang tim.',
          b('Kata mana yang hanya dimengerti rekanmu?') + ' Lingkari, lalu ganti.',
          b('Kalimat mana yang tidak berani kamu kirim sendirian?') + ' Tulis nama orang yang ingin kamu tanyai. Itulah jalur persetujuanmu yang sebenarnya, entah pernah disepakati atau belum.',
          b('Kalau kamu menerima pesan ini, apa pertanyaan pertamamu?') + ' Tambahkan jawabannya, atau buang kalimat yang menimbulkannya.') },
      { id: 'baca', title: 'Apa yang terbaca dari jawabanmu', body:
        p('Kalau kamu menulis penyebab lebih dulu, tidak apa-apa. Itu bagian yang paling lama kamu pikirkan, wajar ia keluar pertama. Biasakan saja menulisnya di baris lain, lalu mencoretnya sebelum mengirim.',
          'Kalau kamu melingkari banyak kata, coba minta bantuan orang yang tidak pernah membuka kode. Mereka cepat menemukan kata yang kamu kira biasa. “Server”, “sinkronisasi”, dan “sesi” terdengar sehari-hari hanya di mejamu.',
          'Kalau kamu tidak berani mengirimnya sendirian, periksa apa yang kamu takutkan. Takut faktanya keliru bisa diselesaikan dengan satu pertanyaan kepada orang yang tepat. Takut dimarahi karena melangkahi memerlukan kesepakatan, dan tidak akan hilang dengan menulis lebih baik.',
          'Dan kalau pertanyaan keempat tidak menghasilkan apa-apa, bacakan drafmu kepada orang di rumah. Mereka tidak punya alasan untuk berpura-pura mengerti.') },
      { id: 'banding', title: 'Bandingkan dengan yang terjadi', body:
        p('Sekarang ingat kabar yang benar-benar dikirim waktu itu, kalau ada. Letakkan berdampingan dengan tulisanmu.') +
        vs('Contoh: absensi Senin pagi', 'Yang dulu dikirim', 'Tiga kalimat versi latihan',
          ['Sistem sedang dalam perbaikan', 'Sejak sekitar 07.10, absen masuk dari ponsel ditolak'],
          ['Harap maklum', 'Tulis jam datang di buku satpam, tidak dihitung terlambat'],
          ['(tidak ada)', 'Kabar lagi pukul 08.00']) +
        p('Kalau versi latihanmu lebih baik, ingat bahwa kamu menulisnya tanpa tekanan dan dengan pengetahuan yang utuh. Jangan memakainya untuk menghakimi pengirim yang dulu. Pakailah sebagai bukti bahwa kalimatnya memang bisa disiapkan ketika tenang.',
          'Kalau versi lama ternyata sudah baik, simpan. Contoh nyata dari tempatmu sendiri lebih mudah ditiru daripada contoh siapa pun.') },
      { id: 'langkah', title: 'Satu langkah berikutnya', body:
        p('Ambil kalimat yang paling seret, dan cari satu orang yang bisa membantu melonggarkannya. Untuk contoh absensi, tanyakan ke bagian personalia, “Kalau absen dari ponsel mati, apakah buku satpam diakui?” Satu jawaban “ya” akan membuat kalimat kedua siap dipakai kapan saja.',
          'Jangan mencoba membereskan ketiganya. Satu kesepakatan yang benar-benar terjadi lebih berguna daripada tiga rencana. Kalau kamu ingin tahu apakah latihannya berguna, ulangi dengan gangguan berikutnya dan perhatikan apakah kalimat yang sama masih membuatmu berhenti.',
          'Terakhir, simpan hasil latihannya di tempat yang bisa ditemukan rekanmu. Suatu pagi, orang yang membukanya mungkin tidak pernah membaca apa pun tentang cara menulis kabar. Ia hanya butuh contoh tiga kalimat, dan milikmu sudah ada di sana.') },
    ],
  },
];
