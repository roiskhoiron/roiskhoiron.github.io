import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, iceberg, quad, screens, stack } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w48-07-baru-satu-kata-sudah-dua-halaman-rencana',
    title: 'Baru Bisa Satu Kata, Rencananya Sudah Dua Halaman',
    excerpt: 'Setelah program pertama jalan, daftar ide langsung meledak. Hitungannya keliru jauh, tetapi kekeliruan itulah yang membuat orang kembali duduk besok.',
    tags: ['Belajar koding', 'Motivasi'],
    lead: 'Gim balap. Pencatat utang. Program yang mengerjakan PR sendiri. Kemampuanmu saat menulis daftar itu: menampilkan satu kata, dan itu pun baru sejak sore.',
    sections: [
      { id: 'malam', title: 'Malam setelah program pertama', body:
        p('Ada malam yang khas dalam hidup orang yang baru belajar menulis kode. Komputernya sudah dimatikan, tetapi kepalamu belum. Kamu mengambil buku apa saja yang dekat dan mulai menulis daftar di halaman belakangnya.',
          'Isinya campur aduk. Ada gim yang ingin kamu mainkan bersama teman, alat untuk membantu orang rumah, dan mesin ajaib yang bisa menebak nilai ulangan. Ukurannya tidak kamu pikirkan. Semua ide berdiri sejajar karena dari tempatmu berdiri, semuanya terlihat sama: sesuatu yang muncul di layar kalau disuruh.',
          'Orang dewasa yang membaca daftar itu mungkin tersenyum. Orang yang pernah menulisnya biasanya diam sebentar, lalu ingat daftarnya sendiri.') },
      { id: 'dekat', title: 'Kenapa semuanya tampak dekat', body:
        p('Bayangkan kamu baru saja membuat program yang menanyakan nama, lalu menyapa balik. Komputer ternyata bisa bertanya! Dari sana rasanya hanya butuh beberapa baris lagi untuk membuatnya bercakap-cakap, mengingat jawaban, dan akhirnya menjadi permainan.',
          'Kekeliruannya bisa dimengerti. Kamu mengukur jarak dari kemajuan yang baru saja terjadi, dan kemajuan itu memang luar biasa. Kemarin komputer adalah kotak tertutup. Hari ini ia menurut. Kalau sehari bisa sejauh itu, sepekan tentu bisa sampai mana-mana.') +
        iceberg('Gim balap di dalam daftar', 'Bagian bawah baru terlihat setelah kamu mulai membuatnya.', '“Karakter berlari, yang duluan sampai menang”',
          'Gambar yang digeser berkali-kali per detik', 'Tombol dua pemain yang dibaca bersamaan', 'Tabrakan dengan garis akhir', 'Layar awal, layar menang, dan main lagi', 'Apa yang terjadi kalau seri') +
        p('Tidak ada pemula yang bisa melihat bagian bawah itu, dan tidak ada gunanya memarahi mereka karenanya. Pengetahuan tentang apa yang belum diketahui memang datang paling akhir.') },
      { id: 'untung', title: 'Untungnya kamu tidak tahu', body:
        p('Coba bayangkan malam itu ada orang yang sangat ahli duduk di sebelahmu. Ia membaca daftarmu dan menjelaskan dengan jujur: gim itu butuh berbulan-bulan, peramal nilai tidak mungkin tepat, dan program pengerja PR adalah bidang penelitian tersendiri. Semua penjelasannya benar.',
          'Apa yang akan kamu lakukan keesokan harinya? Banyak orang akan memakai uang jajannya untuk bakso saja.',
          'Ketidaktahuan itu bekerja sebagai pelindung. Ia menahan berita tentang jarak sampai kamu cukup betah untuk menerimanya sedikit demi sedikit. Ketika akhirnya kamu sadar gimnya tidak akan jadi, kamu sudah telanjur bisa menggambar kotak, membaca tombol, dan mengulang perintah.') +
        vs('Kabar yang sama, waktu yang berbeda', 'Didengar di malam pertama', 'Ditemukan sendiri di pekan kelima',
          ['“Ini butuh berbulan-bulan”', '“Ternyata menggerakkan kotak saja seru”'],
          ['Berhenti sebelum mulai', 'Mengecilkan rencananya'],
          ['Merasa bodoh', 'Merasa tahu apa yang perlu dicari']) },
      { id: 'nasib', title: 'Nasib daftar itu', body:
        p('Mari jujur soal akhirnya. Hampir semua isi daftar tidak pernah selesai. Gimnya berhenti di layar pembuka. Peramal nilai hanya mengeluarkan angka acak. Orang yang mau dibuatkan pencatat utang tetap memakai kertas, dan kertasnya bekerja dengan baik.',
          'Kalau daftar itu kamu nilai sebagai kumpulan janji, hasilnya menyedihkan. Coba nilai sebagai alasan untuk datang lagi, dan angkanya berubah. Setiap ide memberimu satu pertanyaan yang benar-benar ingin kamu jawab. “Bagaimana cara membuat gambar bergerak?” terasa berbeda ketika ada karakter yang harus kamu larikan.',
          'Latihan dari buku jarang punya tarikan seperti itu. Menghitung luas segitiga dengan kode tetap bermanfaat, tetapi tidak ada yang begadang menulis daftar luas segitiga.',
          'Ada pula ide yang diam-diam berganti bentuk. Pencatat utang yang gagal bisa membuatmu paham cara menyimpan data, lalu dua tahun kemudian pengetahuan itu terpakai untuk daftar hadir pengajian. Kamu tidak akan menyadari hubungannya kecuali sengaja menengok ke belakang.') },
      { id: 'sekarang', title: 'Kalau kamu sedang di malam itu', body:
        p('Biarkan daftarnya panjang. Jangan coret ide yang terdengar mustahil, dan jangan minta pendapat orang tentang semuanya. Yang kamu butuhkan hanya dua hal:') +
        ol('Pilih satu ide yang paling membuatmu senyum. Ukuran dan kegunaannya diabaikan dulu.',
          'Cari potongan pertamanya yang bisa terlihat di layar dalam satu sore. Untuk gim balap, cukup satu kotak yang bergeser.') +
        p('Sisanya tetap di buku. Kamu akan membukanya lagi beberapa bulan kemudian dengan mata yang berbeda, dan mungkin menemukan bahwa salah satunya sekarang masuk akal.',
          'Kalau kamu sudah lama melewati malam itu dan ada pemula yang menunjukkan daftarnya, ingat bahwa ia sedang menceritakan alasan untuk kembali besok. Pertanyaan “yang mana yang mau kamu coba duluan?” memberi ia pijakan. Daftar kesulitan bisa menyusul, karena kodenya sendiri akan memberitahukannya tanpa diminta.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w48-08-orang-pertama-yang-mencoba-programmu',
    title: 'Saat Orang Pertama Mencoba Programmu',
    excerpt: 'Seseorang mengetik namanya, lalu layar menyapa balik. Apa yang terjadi pada menit itu, dan cara memakainya untuk belajar tanpa merusak senangnya.',
    tags: ['Belajar koding', 'Pengguna'],
    lead: '“Sini sebentar,” katamu. Ia datang dengan tangan masih memegang gorengan, membaca layar, lalu mengetik dengan dua jari. Kamu menahan napas.',
    sections: [
      { id: 'momen', title: 'Kagum pada hal yang baru saja ia ketik', body:
        p('Programnya sederhana. Ia bertanya nama, lalu menyapa. Orang yang kamu panggil mengetik namanya sendiri, menekan Enter, dan layar menjawab dengan nama itu. Lalu keluar komentar yang membuatmu tertawa: “Lho, kok tahu?”') +
        chat('Percakapan di depan layar', 'Tiga pihak hadir di sini. Dua manusia dan satu program berisi empat baris.',
          { who: 'Layar', text: 'Siapa namamu?' },
          { who: 'Pencoba', text: '(mengetik pelan, dua jari)' },
          { who: 'Layar', text: 'Halo, [nama].' },
          { who: 'Pencoba', text: 'Lho, kok tahu?' },
          { who: 'Kamu', text: 'Kan barusan kamu ketik sendiri!', me: true }) +
        p('Kamu tahu tidak ada keajaiban di sana. Jawabannya disimpan sebentar, lalu ditempelkan ke kalimat berikutnya. Orang di sebelahmu tidak tahu, dan untuk beberapa detik ia memperlakukan programmu sebagai sesuatu yang hidup.') },
      { id: 'terjadi', title: 'Apa yang berubah pada detik itu', body:
        p('Sampai tadi, programmu hanya punya satu pemakai yang tahu semua rahasianya. Sekarang ada orang yang masuk tanpa petunjuk. Ini pertama kalinya kode buatanmu menimbulkan sesuatu di kepala orang lain: heran, tertawa, atau bingung.',
          'Rasanya berbeda dari melihat program jalan sendirian. Banyak orang yang akhirnya menekuni pekerjaan ini mengingat raut muka penonton pertamanya lebih jelas daripada kodenya. Kalau kamu merasakan sentakan senang di sini, catat. Mungkin yang kamu sukai dari koding adalah akibatnya pada orang.') },
      { id: 'tanda', title: 'Tanda bahwa ia sedang bingung', body:
        p('Kagum dan bingung kadang memakai wajah yang sama. Orang yang sayang padamu juga cenderung berkata “bagus” apa pun yang terjadi. Maka perhatikan tangannya, jangan hanya mulutnya.') +
        table(['Yang ia lakukan', 'Yang mungkin sedang terjadi'],
          ['Menoleh kepadamu sebelum mengetik', 'Pertanyaan di layar belum jelas baginya'],
          ['Mengetik, lalu menunggu', 'Tidak tahu harus menekan Enter'],
          ['Mengetik “iya”', 'Mengira ditanya kesediaan, belum membaca'],
          ['Menekan Enter tanpa mengisi', 'Ingin melihat apa yang terjadi, atau tak sengaja'],
          ['Mengulang dengan nama lain', 'Senang. Ia mulai bermain']) +
        p('Baris keempat sering membuka bug pertama yang ditemukan orang lain. Dengan nama kosong, sapaannya menjadi “Halo, ” lalu tidak ada apa-apa. Kamu tidak pernah melihatnya karena kamu selalu mengisi nama.') },
      { id: 'sepuluh', title: 'Sepuluh menit yang sebaiknya kamu jaga', body:
        story('Menemani tanpa mengambil alih', 'Waktunya contoh. Urutannya yang membantu.',
          { at: 'Sebelum', title: 'Satu kalimat saja', text: '“Coba ini, aku lagi belajar.” Jangan jelaskan cara kerjanya.' },
          { at: 'Menit 1–3', title: 'Tangan di bawah meja', text: 'Biarkan ia salah tekan. Hitung sampai lima sebelum membantu.', tag: 'paling sulit' },
          { at: 'Menit 4–6', title: 'Nikmati', text: 'Kalau ia tertawa, ikut tertawa. Belum waktunya mencatat.', mood: 'up' },
          { at: 'Menit 7–8', title: 'Tanya satu hal', text: '“Tadi waktu berhenti, kamu mikir apa?”' },
          { at: 'Menit 9–10', title: 'Tulis satu temuan', text: 'Satu kalimat tentang kejadian, dengan kata-katanya sendiri.', mood: 'up' }) +
        p('Godaan terbesar adalah menunjuk layar dan berkata “tekan yang itu”. Begitu kamu melakukannya, ia berhenti membaca programmu dan mulai mengikuti jarimu. Kamu kehilangan satu-satunya kesempatan melihat orang bertemu programmu untuk pertama kali.') },
      { id: 'jenis', title: 'Memilih siapa yang dipanggil pertama', body:
        p('Kalau ada pilihan, panggil orang yang tidak bisa koding dan tidak sungkan kepadamu. Teman yang juga belajar akan langsung bertanya memakai bahasa apa. Ia melewati bagian yang ingin kamu lihat, yaitu orang biasa yang bertemu layar asing.',
          'Penjaga kantin, sepupu, atau bapak yang sedang menunggu cucian selesai adalah pencoba yang baik. Mereka tidak tahu apa yang seharusnya terjadi, jadi mereka akan melakukan hal yang tidak terpikir olehmu. Cukup pastikan ia sedang punya waktu dan boleh berhenti kapan saja. Orang yang dipaksa mencoba hanya akan menekan tombol secepat mungkin supaya bisa pergi.') },
      { id: 'jawab', title: 'Kalau reaksinya biasa saja', body:
        p('Tidak semua penonton terkejut. Ada yang melihat, mengangguk, lalu kembali ke gorengannya. Ada yang bertanya kenapa tidak dibuat berwarna. Rasanya seperti menunjukkan foto bayi kepada orang yang sedang mengejar bus.',
          'Reaksi datar tidak mengukur programmu, apalagi dirimu. Ia tidak tahu kemarin kamu belum bisa apa-apa. Kalau mau, ceritakan bagian itu: “Kemarin ini masih kosong.” Perubahan dari kosong ke jalan lebih mudah dihargai daripada hasilnya sendiri.',
          'Pilih juga penontonnya. Untuk program yang masih rapuh, cari orang yang senang melihatmu senang. Orang yang suka mengkritik berguna nanti, ketika kamu memang ingin memperbaiki.') },
      { id: 'sesudah', title: 'Sesudah ia pergi', body:
        p('Kamu punya dua hal sekarang: sedikit keberanian dan satu temuan. Gunakan temuannya selagi ingatan masih segar. Kalau ia bingung harus menekan apa, tambahkan “lalu tekan Enter” pada pertanyaannya. Kalau nama kosong membuat sapaan janggal, beri jawaban khusus untuk nama kosong.',
          'Lalu panggil ia sekali lagi, atau cari orang kedua. Melihat orang melewati bagian yang tadinya macet, tanpa kamu berkata apa-apa, adalah rasa senang jenis lain. Programmer yang sudah bertahun-tahun bekerja pun jarang mendapatkannya secara langsung, jadi nikmati selagi pemakaimu duduk tepat di sebelahmu.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w48-09-percaya-diri-yang-salah-hitung',
    title: 'Percaya Diri yang Salah Hitung Kadang Menolong',
    excerpt: 'Pemula sering menaksir terlalu dekat, dan taksiran itu membuatnya mau mulai. Kapan salah hitung ini menolong, dan kapan ia mulai merugikan orang lain?',
    tags: ['Belajar koding', 'Pola pikir'],
    lead: 'Kalau semua orang tahu persis berapa lama belajar sesuatu, kelas hari pertama akan kosong. Ada jenis kekeliruan yang bekerja seperti bahan bakar.',
    sections: [
      { id: 'prinsip', title: 'Keliru soal jarak, benar soal arah', body:
        p('Seseorang yang baru bisa menampilkan nama di layar berkata, “Bulan depan aku mau bikin media sosial sendiri.” Pernyataan itu memuat dua hal yang perlu dipisahkan. Yang pertama taksiran jarak, dan taksirannya meleset jauh. Yang kedua keinginan untuk berjalan, dan keinginan itu sungguhan.',
          'Orang di sekitarnya cenderung menanggapi yang pertama. Mereka membetulkan angkanya. Padahal pada tahap ini angka hampir tidak berguna, karena ia belum akan membangun apa pun yang bergantung pada angka itu. Yang menentukan nasibnya adalah apakah besok ia membuka laptop lagi.',
          'Prinsipnya: ' + b('selama akibat salah hitungnya hanya ditanggung sendiri, percaya diri yang berlebihan lebih sering menolong daripada mencelakakan.')) },
      { id: 'kenapa', title: 'Kenapa kekeliruan ini tahan uji', body:
        p('Pertama, belajar punya bagian awal yang melelahkan dan sedikit hasilnya. Orang butuh alasan untuk melewatinya, dan bayangan tentang hasil akhir yang dekat menyediakan alasan itu dengan murah.',
          'Kedua, koreksinya otomatis. Kode sangat jujur. Ketika kamu mencoba membuat layar masuk dan ternyata harus memikirkan kata sandi, penyimpanan, dan orang yang lupa kata sandinya, taksiranmu menyesuaikan diri tanpa ceramah siapa pun.',
          'Ketiga, tujuan yang terlalu besar membuatmu melewati banyak keterampilan yang tidak akan kamu cari sendiri. Kamu datang untuk media sosial dan pulang membawa pemahaman tentang daftar, gambar, dan tanggal.') +
        stack('Yang menopang orang kembali besok', 'Lapisan bawah sering kelihatan paling konyol, padahal ia menahan yang di atasnya.',
          { name: 'Keterampilan', does: 'Bertambah dari potongan yang dicoba', without: 'rencana tinggal rencana' },
          { name: 'Kebiasaan duduk lagi', does: 'Memberi waktu bagi keterampilan', without: 'belajar berhenti di pekan kedua' },
          { name: 'Keyakinan “aku bisa”', does: 'Membuat orang mau duduk lagi', without: 'tidak ada yang dimulai' }) },
      { id: 'kebun', title: 'Kebun di belakang rumah', body:
        p('Lihat orang yang baru berkebun. Setelah satu pot cabai berbuah, ia menggambar denah: tomat di kiri, melon di pagar, mungkin kolam lele. Ia sudah membayangkan tidak perlu ke pasar lagi.',
          'Tetangga yang berpengalaman tahu soal hama, tanah yang harus digemburkan, dan musim yang tidak mau menunggu. Kalau ia menyebutkan semuanya di pagar, denah itu mungkin dilipat. Kalau ia berkata, “Tomatnya dulu, dekat keran biar gampang nyiram,” maka sore itu ada lubang yang digali.',
          'Tiga bulan kemudian tidak ada kolam lele. Ada empat batang tomat, dua di antaranya sehat, dan seseorang yang sekarang mengerti kenapa keran itu penting.') },
      { id: 'retak', title: 'Kapan bahan bakarnya jadi api', body:
        p('Prinsip tadi punya syarat yang jelas: akibatnya ditanggung sendiri. Begitu orang lain ikut bersandar pada taksiranmu, percaya diri yang sama berubah sifat.') +
        quad('Boleh nekat atau hitung dulu?', 'Kotak yang disorot adalah tempat paling aman untuk mimpi yang kebesaran.',
          ['Ditanggung sendiri', 'Ditanggung orang lain'], ['Mudah dibatalkan', 'Sulit dibatalkan'],
          [['Nekat saja', 'Gim untuk dimainkan sendiri'], ['Beri tahu batasnya', 'Halaman jadwal untuk teman sekelas'], ['Pikir dua kali', 'Berhenti kerja demi satu ide'], ['Hitung dulu', 'Menyimpan uang atau data orang']], 0) +
        p('Menerima bayaran untuk sistem kasir setelah dua pekan belajar berada di pojok kanan bawah. Pemilik warung akan memakai angkanya untuk belanja. Di sana rasa yakin harus diganti dengan kalimat jujur tentang apa yang sudah dan belum pernah kamu buat.',
          'Percaya diri juga berhenti menolong ketika ia menolak bukti. Kalau potongan pertama gagal lima kali dan kamu tetap menjanjikan tanggal yang sama, koreksi otomatis tadi sedang kamu matikan.',
          'Sebaliknya, taksiran yang terlalu rendah tentang diri sendiri juga salah hitung. Orang yang yakin tidak akan pernah bisa tidak mendapat koreksi apa pun, karena ia tidak pernah mencoba. Di antara dua kekeliruan itu, yang pertama setidaknya menghasilkan percobaan.') },
      { id: 'pakai', title: 'Menanggapi rencana yang kebesaran', body:
        p('Suatu saat kamu akan berada di pagar kebun itu, mendengarkan rencana orang lain. Ada tanggapan yang menjaga apinya sekaligus menurunkan ukurannya.') +
        table(['Yang sering diucapkan', 'Yang lebih menolong'],
          ['“Itu susah, lho.”', '“Bagian mana yang mau kamu lihat jalan duluan?”'],
          ['“Sudah ada yang bikin.”', '“Punyamu bedanya di mana?”'],
          ['“Belajar dasarnya dulu.”', '“Untuk bagian itu, kamu butuh belajar satu hal ini.”']) +
        p('Kalimat di kolom kanan tidak berbohong. Kamu tidak mengatakan rencananya mudah. Kamu hanya menyerahkan penjelasan tentang jarak kepada pihak yang paling bisa dipercaya, yaitu percobaannya sendiri.',
          'Untuk dirimu sendiri, terapkan dengan cara serupa. Saat ide besar datang dan suara di kepalamu mulai menghitung alasan kenapa tidak mungkin, tanyakan siapa yang rugi kalau kamu mencoba dan gagal. Kalau jawabannya hanya satu malam milikmu, mulailah.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w48-10-proyek-tidak-selesai-berarti-gagal',
    title: 'Mitos: Proyek yang Tidak Selesai Berarti Gagal',
    excerpt: 'Folder berisi gim yang berhenti di menu utama terlihat seperti kuburan. Cara menilainya lagi, memungut yang berguna, dan tahu kapan harus selesai.',
    tags: ['Belajar koding', 'Proyek'],
    lead: 'Buka folder proyek lamamu. gim-baru. gim-baru-2. catatan-app. catatan-app-FIX. Tidak satu pun selesai, dan kamu menutup foldernya dengan perasaan seperti ditagih.',
    sections: [
      { id: 'terasa', title: 'Dari mana rasa bersalah itu datang', body:
        p('Sejak kecil kita dinilai dari yang selesai. PR yang setengah jadi tidak dapat setengah nilai. Makanan harus dihabiskan. Di tempat kerja, tiket yang berhenti di tengah akan ditanyakan setiap pagi.',
          'Aturan itu masuk akal ketika ada orang yang menunggu hasilnya. Lalu tanpa sadar kamu membawanya ke folder pribadi, tempat tidak ada siapa pun yang menunggu. Gim yang berhenti di menu utama mendapat vonis yang sama dengan pesanan pelanggan yang tidak dikirim.',
          'Media sosial menambah bebannya. Yang diunggah orang adalah peluncuran. Folder yang ditinggalkan tidak pernah difoto, sehingga kamu mengira hanya kamu yang memilikinya.') },
      { id: 'biaya', title: 'Harga percaya pada mitos ini', body:
        ul(b('Kamu berhenti memulai.') + ' Kalau setiap awal adalah utang, cara teraman adalah tidak pernah punya ide.',
          b('Kamu bertahan di proyek yang sudah mati.') + ' Dua bulan dihabiskan demi kata selesai, pada sesuatu yang rasa ingin tahunya sudah habis di pekan pertama.',
          b('Kamu melewatkan hasil yang nyata.') + ' Karena yang dicari hanya peluncuran, potongan yang sudah berfungsi tidak pernah dihitung.') +
        p('Yang ketiga paling merugikan. Orang bisa menulis belasan proyek setengah jadi, menguasai banyak hal darinya, lalu tetap berkata dengan yakin bahwa ia belum pernah membuat apa-apa.') },
      { id: 'pungut', title: 'Bongkar, jangan kubur', body:
        p('Bengkel motor tidak memandang motor tua sebagai kegagalan. Mereka melihat lampu yang masih bagus, setang yang lurus, dan baut yang ukurannya langka. Perlakukan folder lamamu dengan cara yang sama.') +
        table(['Proyek yang berhenti', 'Yang masih bisa dipungut'],
          ['Gim yang cuma punya menu utama', 'Cara membuat menu dan berpindah layar'],
          ['Aplikasi catatan, baru bisa satu catatan', 'Cara menyimpan dan membaca data'],
          ['Bot yang salah menjawab', 'Cara menyambung ke layanan orang lain'],
          ['Situs yang hanya halaman depan', 'Tata letak yang rapi di layar HP']) +
        p('Untuk setiap folder, tulis satu kalimat: “Di sini aku belajar ___.” Kalau kalimatnya terisi, proyek itu sudah membayar dirinya. Kalau kosong, itu juga keterangan. Mungkin kamu hanya menyalin, atau berhenti sebelum sampai ke bagian yang baru.') +
        vs('Isi folder yang sama', 'Dibaca sebagai utang', 'Dibaca sebagai bengkel',
          ['Tujuh proyek gagal', 'Tujuh hal yang pernah dicoba'],
          ['Malu dibuka', 'Dibuka saat butuh contoh'],
          ['“Harus kulanjutkan”', '“Bagian mana yang terpakai?”']) },
      { id: 'hitung', title: 'Tentukan arti selesai sejak awal', body:
        p('Sebagian besar rasa gagal muncul karena garis akhirnya tidak pernah ditulis. “Membuat gim” tidak punya ujung. Selalu ada tingkat baru, musik, atau karakter yang bisa ditambahkan, jadi kapan pun kamu berhenti, rasanya selalu di tengah.',
          'Coba tulis tujuannya sebagai hal yang ingin kamu ketahui: “Aku ingin tahu cara membuat karakter melompat dan jatuh lagi.” Begitu karakternya melompat dan mendarat, pertanyaannya terjawab. Proyek itu selesai menurut ukuranmu sendiri, walaupun orang lain hanya melihat kotak yang naik turun.',
          'Cara ini juga membantu membedakan dua jenis pekerjaan. Yang satu dibuat untuk menjawab rasa penasaran, yang satu dibuat untuk dipakai orang. Keduanya sah, dan hanya yang kedua yang perlu dinilai dari peluncuran.') },
      { id: 'benar', title: 'Kapan tidak selesai memang masalah', body:
        p('Mitos ini tidak sepenuhnya kosong. Menyelesaikan sesuatu mengajarkan hal yang tidak pernah muncul di awal: merapikan kasus aneh, menulis petunjuk, memasang di perangkat orang lain, dan menerima bahwa hasilnya tidak sempurna. Kalau semua proyekmu berhenti di titik yang sama, misalnya tepat ketika harus menyimpan data, kemungkinan ada satu keterampilan yang sedang kamu hindari.',
          'Tidak selesai juga jadi persoalan ketika ada orang yang bergantung. Kamu menjanjikan halaman pendaftaran lomba untuk karang taruna, lalu menghilang. Dalam keadaan itu yang wajib diselesaikan minimal kabarnya, supaya mereka bisa menyiapkan formulir kertas.',
          'Dan kalau kamu sedang mencari kerja, satu proyek kecil yang utuh lebih mudah diceritakan daripada delapan awal yang menarik. Pilih satu, kecilkan, dan tutup dengan rapi.') },
      { id: 'tutup', title: 'Menutup proyek dengan sengaja', body:
        p('Pengganti mitos ini adalah kebiasaan memutuskan. Proyek yang ditinggalkan tanpa keputusan akan terus mengganggu. Proyek yang ditutup bisa dilupakan dengan tenang. Lima menit cukup:') +
        ol('Buka programnya sekali lagi dan jalankan bagian yang bisa.',
          'Ambil satu tangkapan layar.',
          'Tulis tiga baris di berkas teks: apa ini, sampai mana, apa yang kupelajari.',
          'Pindahkan ke folder bernama “bengkel” atau “arsip”.') +
        quote('gim-lompat, berhenti di menu utama. Sudah bisa: pindah layar, suara tombol. Belajar: gambar harus dimuat dulu sebelum ditampilkan. Ditutup karena sudah tidak penasaran.') +
        p('Kalimat terakhir di contoh itu boleh kamu pakai apa adanya. Hilangnya rasa penasaran adalah alasan yang sah untuk proyek yang kamu mulai karena penasaran. Bulan depan, ketika proyek lain butuh layar menu, kamu tahu harus mencari di mana.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w48-11-mengecilkan-ide-sampai-muat-satu-sore',
    title: 'Mengecilkan Ide Besar Sampai Muat dalam Satu Sore',
    excerpt: 'Dari “gim balap karung” ke satu kotak yang bergerak. Ikuti pengecilannya langkah demi langkah, lengkap dengan kode yang bisa langsung kamu jalankan.',
    tags: ['Belajar koding', 'Proyek'],
    lead: 'Ambil satu ide yang terlalu besar. Di sini kita pakai gim balap karung untuk dua pemain. Sebelum magrib, sesuatu harus sudah bergerak di layar.',
    sections: [
      { id: 'saring', title: 'Saringan pertama: apa yang harus terlihat?', body:
        p('Tulis idenya dalam satu kalimat, lalu garis bawahi semua kata bendanya. “Dua pemain melompat di lintasan sampai garis akhir, yang duluan menang, ada suara penonton.” Ada pemain, lintasan, garis akhir, pemenang, suara.',
          'Sekarang ajukan satu pertanyaan ke daftar itu: kalau hanya satu hal yang boleh muncul di layar sore ini, mana yang membuat orang bisa menebak bahwa ini balapan? Suara penonton tanpa pemain tidak berarti apa-apa. Garis akhir tanpa yang berlari hanyalah garis. Jawabannya: ' + b('sesuatu yang maju ketika tombol ditekan') + '.') +
        table(['Potongan', 'Sore ini?', 'Alasannya'],
          ['Satu pemain maju', 'Ya', 'Inti balapan'],
          ['Pemain kedua', 'Nanti', 'Salinan dari yang pertama'],
          ['Garis akhir dan pemenang', 'Nanti', 'Butuh pemain yang sudah maju'],
          ['Gambar karung', 'Nanti', 'Kotak sudah cukup mewakili'],
          ['Suara', 'Nanti', 'Hiasan, bisa kapan saja']) },
      { id: 'kecil', title: 'Saringan kedua: buang sampai agak malu', body:
        p('Ukuran yang tepat biasanya terasa memalukan. Kalau kamu masih bisa membanggakannya di depan teman sebelum dibuat, kemungkinan besar itu masih kebesaran.') +
        screens('Tiga ukuran dari ide yang sama', 'Mulai dari kiri. Dua yang lain menunggu giliran.',
          { name: 'Sore ini', state: 'ok', text: 'Satu kotak maju tiap tombol ditekan' },
          { name: 'Sore lain', state: 'empty', text: 'Dua kotak dan garis akhir' },
          { name: 'Entah kapan', state: 'loading', text: 'Karung, penonton, papan skor' }) +
        p('Tulis batas selesainya dalam satu kalimat yang bisa dijawab ya atau tidak: “Kalau aku menekan spasi, kotaknya pindah ke kanan.” Tidak ada kata bagus, rapi, atau seru di sana, sebab ketiganya tidak pernah selesai.') },
      { id: 'buat', title: 'Buat hanya itu', body:
        p('Simpan teks berikut sebagai ' + c('balap.html') + ' lalu buka dengan peramban. Tidak perlu memasang apa pun.') +
        pre('<div id="kotak"\n  style="width:40px;height:40px;background:tomato"></div>\n\n<script>\n  let x = 0;\n  const kotak = document.getElementById("kotak");\n\n  document.addEventListener("keydown", (e) => {\n    if (e.code !== "Space" || e.repeat) return;\n    e.preventDefault();\n    x += 20;\n    kotak.style.transform = `translateX(${x}px)`;\n  });\n</script>') +
        ul(c('x') + ' menyimpan posisi. Setiap tekanan menambahnya dua puluh piksel.',
          c('e.repeat') + ' bernilai benar kalau tombolnya ditahan, sehingga pemain harus benar-benar menekan berkali-kali seperti melompat.',
          c('e.preventDefault()') + ' mencegah spasi menggulung halaman.') +
        p('Kalau kotaknya diam, klik dulu halamannya supaya peramban tahu tombol itu ditujukan ke sana. Masih diam? Tekan F12, buka bagian Console, dan baca pesannya. Di HP tanpa papan ketik, ganti ' + c('keydown') + ' menjadi ' + c('pointerdown') + ' dan hapus dua baris pertama di dalam fungsinya, lalu ketuk layar.') },
      { id: 'tunjukkan', title: 'Tunjukkan sebelum menambah', body:
        p('Pada titik ini jarimu ingin langsung membuat kotak kedua. Tahan sepuluh menit dan panggil satu orang. Katakan, “Tekan spasi secepat mungkin.”',
          'Kamu akan segera tahu apakah menekan tombol berulang itu menyenangkan. Kalau orang itu tertawa dan minta diadu, kamu punya alasan kuat untuk pemain kedua. Kalau ia berhenti setelah empat tekanan, lompatannya mungkin terlalu kecil, dan kamu mengetahuinya setelah satu sore, tanpa kehilangan sebulan.') },
      { id: 'lanjut', title: 'Potongan berikutnya', body:
        p('Kalau masih ingin lanjut, tambah satu hal yang membuat potongan tadi sedikit lebih mirip balapan. Satu per sesi, dan setiap akhir sesi programnya harus tetap bisa dimainkan.') +
        ol('Garis akhir: kalau ' + c('x') + ' melewati angka tertentu, tampilkan “Sampai!”.',
          'Pemain kedua: kotak lain dengan tombol lain.',
          'Tombol ulang, supaya tidak perlu memuat ulang halaman.') +
        p('Urutan ini sengaja membuat setiap berhenti menjadi tempat berhenti yang layak. Kalau kamu bosan setelah garis akhir, kamu tetap punya permainan satu orang yang bisa ditamatkan.') },
      { id: 'lain', title: 'Saringan yang sama untuk ide lain', body:
        p('Cara ini tidak hanya berlaku untuk gim. Untuk aplikasi pencatat utang pulsa, hal pertama yang harus terlihat adalah satu nama dan satu angka yang bertambah saat tombol ditekan. Halaman masuk, daftar pelanggan, dan pengingat jatuh tempo menyusul.',
          'Untuk bot pengingat minum obat, potongan pertamanya adalah satu kalimat yang muncul setelah sepuluh detik. Jadwal tiga kali sehari belum perlu. Setelah kalimat itu muncul, kamu sudah tahu cara membuat komputer menunggu, dan sisanya adalah mengganti angka serta memutuskan ke mana pesannya dikirim.',
          'Perhatikan bahwa kedua potongan itu diambil dari tengah, dari kejadian yang menjadi alasan programnya ada. Pemula sering memulai dari layar masuk karena itulah layar pertama yang dilihat pemakai. Padahal layar masuk menghabiskan sorenya tanpa menjawab apakah idenya menarik.') },
      { id: 'pakai', title: 'Pakai untuk idemu sendiri', body:
        checks('Ide sudah cukup kecil kalau',
          'Batas selesainya satu kalimat, dijawab ya atau tidak.',
          'Ada sesuatu yang terlihat, terdengar, atau berubah di layar.',
          'Tidak butuh akun, server, atau persetujuan orang lain.',
          'Paling banyak satu hal di dalamnya yang belum pernah kamu coba.',
          'Kamu tahu siapa yang akan kamu panggil untuk mencobanya.') +
        p('Poin keempat sering menentukan. Dua hal baru sekaligus membuat kesalahan sulit dilacak, karena kamu tidak tahu yang mana yang keliru. Kalau idemu butuh tiga hal baru, kamu punya tiga sore, dan sore pertama hanya untuk satu di antaranya.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w48-12-membuka-lagi-ide-paling-muluk',
    title: 'Membuka Lagi Ide Paling Muluk Waktu Baru Belajar',
    excerpt: 'Robot pengerja PR, media sosial sendiri, gim terbesar sedunia. Lihat lagi rencana lamamu dan temukan keinginan yang mungkin masih menunggu di dalamnya.',
    tags: ['Refleksi', 'Motivasi'],
    lead: 'Rencana yang kebesaran biasanya kita ceritakan sambil tertawa. Kali ini tertawalah sebentar, lalu baca lagi dengan lebih teliti.',
    sections: [
      { id: 'panggil', title: 'Panggil idenya', body:
        p('Pilih satu ide paling muluk yang pernah kamu punya saat kemampuanmu masih sedikit. Kalau lupa, cari di halaman belakang buku tulis, catatan HP lama, atau tanya teman yang dulu kamu ajak membuat “perusahaan” saat jam istirahat.',
          'Tulis idenya apa adanya, dengan bahasa waktu itu. Jangan dirapikan. “Robot yang ngerjain PR matematika terus tulisannya mirip tulisanku” menyimpan lebih banyak keterangan daripada “aplikasi bantu belajar”.') },
      { id: 'tanya', title: 'Empat pertanyaan untuk ide itu', body:
        ol(b('Untuk siapa kamu ingin membuatnya?') + ' Dirimu sendiri, kakak, teman sebangku, atau orang banyak yang belum punya wajah?',
          b('Apa yang kamu bayangkan terjadi setelah jadi?') + ' Orang tertawa, pekerjaan membosankan hilang, namamu dikenal, atau kamu bisa memainkannya sendiri?',
          b('Sampai mana jadinya?') + ' Judul, layar pembuka, satu tombol, atau tidak pernah dibuka lagi?',
          b('Apa yang menghentikannya?') + ' Bosan, buntu, kehabisan waktu, atau ada yang bilang tidak mungkin?') +
        p('Jawab dengan satu kalimat pendek untuk masing-masing. Pertanyaan kedua layak diberi waktu lebih lama. Di sanalah biasanya keinginan aslinya bersembunyi.') },
      { id: 'arti', title: 'Keinginan di balik benda', body:
        p('Gim, robot, dan media sosial hanyalah bentuk yang tersedia di kepalamu saat itu. Di belakangnya ada sesuatu yang lebih awet, dan sering masih cocok dengan dirimu yang sekarang.') +
        table(['Yang kamu bayangkan', 'Yang mungkin kamu sukai', 'Bentuk kecilnya sekarang'],
          ['Teman-teman berebut memainkannya', 'Membuat orang tertawa', 'Kuis konyol untuk arisan keluarga'],
          ['PR selesai sendiri', 'Menghapus kerja membosankan', 'Skrip yang merapikan nama berkas'],
          ['Kakak tidak lupa lagi siapa berutang', 'Menolong orang yang kamu kenal', 'Lembar hitung yang mudah diisi'],
          ['Semua orang memakainya', 'Dilihat dan diakui', 'Satu tulisan atau alat kecil yang dibagikan'],
          ['Bisa melihat cara kerjanya', 'Memahami isi sesuatu', 'Membongkar alat yang kamu pakai tiap hari']) +
        p('Tabel ini alat bantu menebak. Kalau tidak ada yang pas, buat barismu sendiri. Kolom tengah yang perlu kamu isi dengan jujur, termasuk kalau jawabannya “ingin dianggap pintar”. Keinginan itu manusiawi dan sudah mengantar banyak orang belajar hal yang sulit.') },
      { id: 'henti', title: 'Yang diceritakan oleh tempat berhenti', body:
        ul(b('Berhenti karena bosan.') + ' Rasa penasaranmu sudah terjawab. Tidak ada yang perlu disesali.',
          b('Berhenti karena buntu.') + ' Coba lihat lagi kebuntuannya sekarang. Hal yang dulu menghentikanmu selama sebulan mungkin hari ini hanya butuh satu pencarian. Mengukur diri dengan cara ini lebih adil daripada membandingkan diri dengan orang lain.',
          b('Berhenti karena waktu.') + ' Ujian, pekerjaan, atau komputer yang rusak. Idenya tidak pernah benar-benar ditolak, hanya tertinggal.',
          b('Berhenti karena diremehkan.') + ' Ini yang paling berat. Perhatikan apakah kalimat orang itu masih kamu ucapkan kepada dirimu sendiri saat punya ide baru.') +
        p('Dua orang dengan ide yang sama bisa berhenti karena alasan yang berbeda, dan langkah berikutnya ikut berbeda. Karena itu jangan lompat ke kesimpulan “aku memang tidak pernah menyelesaikan apa-apa”.',
          'Kalau idemu ternyata sempat jadi, walaupun kecil dan jelek, beri tempat khusus dalam ingatanmu. Tanyakan apa yang membuat ide yang satu itu bertahan sementara yang lain gugur. Sering jawabannya sepele: ada teman yang menagih, waktunya bertepatan dengan liburan, atau potongan pertamanya kebetulan kecil. Syarat sepele seperti itu bisa kamu siapkan lagi dengan sengaja.') },
      { id: 'surat', title: 'Kalimat untuk dirimu yang dulu', body:
        p('Sekarang bayangkan ia datang membawa ide itu, matanya berbinar, kemampuannya baru satu kata di layar. Kamu tahu seberapa jauh jaraknya. Apa yang akan kamu katakan?') +
        quote('“Ide [nama ide] itu besar sekali, dan kamu belum tahu sebesar apa. Tidak apa-apa. Coba bikin [satu bagian kecil] dulu, lalu tunjukkan kepadaku.”') +
        p('Isi dua bagian kosongnya. Kalimat ini sekaligus melatihmu menanggapi orang yang sedang belajar di dekatmu, dan menanggapi dirimu sendiri saat ide berikutnya muncul. Banyak orang berbicara jauh lebih kejam kepada idenya sendiri daripada kepada ide anak kecil.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Kamu tidak perlu menghidupkan lagi ide lama itu. Ambil isi kolom tengahnya saja, lalu cari bentuk yang muat dalam satu sore.') +
        checks('Sebelum menutup halaman ini',
          'Ide lamaku sudah tertulis dengan kata-kata aslinya.',
          'Aku bisa menyebut keinginan di baliknya dalam satu kalimat.',
          'Aku punya satu bentuk kecil yang bisa dicoba dalam satu sore.') +
        p('Kalau setelah dipikir-pikir keinginan itu sudah tidak ada, itu pun jawaban. Orang berubah, dan ide yang cocok untuk anak tiga belas tahun boleh tetap menjadi miliknya. Simpan halamannya. Ia bukti bahwa kamu pernah berani menulis sesuatu yang belum bisa kamu kerjakan.') },
    ],
  },
];
