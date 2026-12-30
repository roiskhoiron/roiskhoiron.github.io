import { p, ul, ol, b, c, quote, table, vs, checks, story, chat, receipt, fig, node, ask, arr, row, cycle } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w46-25-wajib-saran-tanya',
    title: 'Wajib, Saran, Tanya: Memberi Bobot pada Komentar',
    excerpt: 'Sepuluh komentar tanpa label terbaca sebagai sepuluh perintah. Satu kata di depan memberi tahu mana yang harus beres dan mana yang boleh ditolak.',
    tags: ['Code review', 'Komunikasi'],
    lead: 'Di kepalamu, sepuluh komentar itu punya bobot yang berbeda-beda. Di layar penerimanya, semuanya setinggi dan setebal yang sama.',
    sections: [
      { id: 'rata', title: 'Sepuluh komentar dengan tinggi yang sama', body:
        p('Kamu memeriksa halaman pemesanan lapangan futsal buatan rekan baru. Ada satu masalah besar: dua orang bisa memesan lapangan yang sama pada jam yang sama. Ada juga beberapa hal kecil tentang nama, susunan, dan panjang baris.',
          'Kamu mengirim sepuluh komentar. Besoknya semua dikerjakan, dengan urutan dari atas ke bawah. Nama variabel diganti. Baris dipendekkan. Satu bagian yang tadinya rapi menjadi berantakan karena dua komentarmu saling bertentangan. Pemesanan ganda dikerjakan terakhir, sebentar sebelum pulang, dan masih bisa terjadi.',
          'Rekanmu tidak salah memilih urutan. Ia tidak pernah diberi tahu bahwa ada pilihan.',
          'Hal seperti ini paling mudah menimpa orang baru. Ia belum tahu siapa yang suka bercanda, siapa yang sangat teliti, dan komentar siapa yang biasanya dilewati. Tanpa petunjuk itu, pilihan teraman adalah mengerjakan semuanya.') },
      { id: 'tiga', title: 'Tiga kata yang cukup', body:
        table(['Label', 'Artinya bagi penerima', 'Contoh'],
          [b('Wajib'), 'Harus beres sebelum digabungkan', '“Dua orang bisa memesan jam yang sama.”'],
          [b('Saran'), 'Boleh ditolak, tidak perlu minta izin', '“Harga per jam mungkin enak dijadikan fungsi.”'],
          [b('Tanya'), 'Aku ingin tahu, jawab saja', '“Kenapa jam tutupnya ditulis 23.59?”']) +
        p('Tim lain memakai nama berbeda atau menambah tingkatan. Tiga sudah cukup untuk memulai, karena penerima hanya perlu tahu apa yang ia lakukan sesudah membaca: memperbaiki, menimbang, atau menjawab.',
          'Kata “Tanya” sering diremehkan. Tanpa label, “kenapa jam tutupnya 23.59?” terdengar seperti teguran, dan banyak orang langsung mengubah kodenya tanpa menjawab. Padahal mungkin ada alasan yang bagus, dan sekarang alasan itu hilang bersama baris yang dihapus.',
          'Mungkin pengelola lapangan memang menutup gerbang tepat sebelum tengah malam. Mungkin juga angkanya disalin dari contoh. Kamu tidak akan tahu sebelum ia menjawab.') },
      { id: 'ulang', title: 'Sepuluh komentar, ditimbang ulang', body:
        p('Coba pasang label pada kesepuluh komentar tadi. Hasilnya sering membuat pipi hangat.') +
        receipt('Struk review lapangan futsal', 'Angka contoh. Yang penting adalah perbandingannya: satu hal besar bersembunyi di antara sembilan hal kecil.', '10 komentar, 1 yang harus beres',
          ['Wajib: pesanan ganda', '1'], ['Saran: susunan dan nama', '3'], ['Tanya: alasan yang belum jelas', '2'], ['Dihapus: cuma selera', '4']) +
        p('Empat komentar yang dihapus adalah hadiah tersembunyi dari cara ini. Kamu tidak bisa menulis “wajib” di depan “aku lebih suka baris kosong di sini” tanpa merasa konyol. Menulis “saran” pun terasa berlebihan. Label memaksamu menimbang, dan sebagian komentar tidak lolos dari timbangannya sendiri.',
          'Di tangan penerima, daftar yang sama sekarang menjadi rencana kerja. Yang wajib dikerjakan pertama, selagi pikirannya segar. Dua pertanyaan dijawab dalam beberapa menit. Tiga saran ditimbang: satu dipakai, dua ditolak dengan alasan.',
          'Persetujuan darimu juga menjadi lebih mudah diperkirakan. Ia tahu bahwa begitu pesanan ganda tidak bisa terjadi lagi dan kedua pertanyaan terjawab, tidak ada syarat tersembunyi yang akan muncul besok pagi.') },
      { id: 'tolak', title: 'Penolakan yang sehat', body:
        chat('Saran yang ditolak dengan alasan', 'Kalimat seperti ini hampir tidak pernah muncul kalau semua komentar terdengar wajib.',
          { who: 'Kamu', text: 'Saran: harga per jam mungkin enak dijadikan fungsi sendiri?', me: true },
          { who: 'Rekan', text: 'Aku biarkan dulu ya. Bulan depan harganya pindah ke pengaturan, jadi bagian ini akan dihapus.' },
          { who: 'Kamu', text: 'Oh, masuk akal. Sip.', me: true }) +
        p('Perhatikan apa yang baru saja kamu dapat: keterangan tentang rencana bulan depan yang tidak kamu ketahui. Rekan yang merasa boleh menolak akan menjelaskan. Rekan yang merasa harus menurut hanya akan menulis “baik, sudah diubah”.') },
      { id: 'harga', title: 'Yang diminta dari dirimu', body:
        p('Memberi label tidak gratis. Review yang biasanya setengah jam bisa menjadi hampir satu jam, sebab setiap komentar harus ditimbang sebelum dikirim. Setelah terbiasa waktunya turun, tetapi jarang kembali ke semula.',
          'Kamu juga harus rela melihat hal yang tidak kamu sukai tetap ada di sana. Nama yang menurutmu kurang enak akan masuk ke kode utama, dan kamu akan melewatinya setiap minggu dengan mata yang sedikit gatal. Itu bagian dari kesepakatannya.') },
      { id: 'batas', title: 'Label tidak bekerja sendirian', body:
        ul('Label yang tidak disepakati bisa ditafsirkan lain. Jelaskan artinya sekali kepada timmu, atau tulis di keterangan pertama.',
          'Kalau semua diberi “wajib”, kamu kembali ke awal. Yang benar-benar wajib biasanya sedikit.',
          'Label tidak melunakkan kalimat yang kasar. “Saran: masa begini saja tidak bisa” tetap menyakitkan.',
          'Untuk satu komentar tentang salah ketik, tidak perlu label apa pun.') +
        p('Pada review berikutnya, tulis dulu semua komentar seperti biasa. Lalu, sebelum mengirim, pasang satu kata di depan setiap kalimat. Hitung berapa yang wajib. Kalau jawabannya satu, letakkan yang satu itu paling atas.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w46-26-komentarku-kemarin-berantakan',
    title: '“Komentarku Kemarin Berantakan. Boleh Kuulang?”',
    excerpt: 'Komentarmu sudah dikerjakan semua, dan hasilnya malah lebih buruk. Begini rasanya kembali ke meja rekan yang lebih baru lalu mengulang dari awal.',
    tags: ['Code review', 'Kerja tim'],
    lead: 'Mengirim komentar butuh satu klik. Menariknya kembali butuh berjalan beberapa langkah dan sedikit menelan ludah.',
    sections: [
      { id: 'meja', title: 'Beberapa langkah yang terasa jauh', body:
        p('Kemarin kamu memeriksa halaman jadwal aplikasi penitipan kucing. Sepuluh komentar terkirim. Pagi ini kamu membuka hasilnya, dan perutmu turun. Rekan barumu mengerjakan semuanya dengan patuh. Yang tadinya rapi menjadi janggal, dan masalah yang sesungguhnya, yaitu kucing yang bisa terdaftar di dua kandang, masih ada.',
          'Mejanya hanya beberapa langkah dari mejamu. Ia baru sebulan bekerja di sini, dan kamu sudah lebih lama. Di antara kalian ada pertanyaan yang belum pernah kamu ucapkan kepada orang yang lebih junior: boleh aku mengulang?',
          'Kamu bisa saja menunggu sampai ada yang menyadarinya. Tetapi semakin siang, semakin banyak kode lain yang akan ia tulis di atas hasil yang keliru itu.') },
      { id: 'mengapa', title: 'Yang membuat kakimu berat', body:
        p('Ada bisikan bahwa reviewer harus terlihat yakin. Kalau kamu menarik komentar, nanti yang berikutnya tidak dipercaya. Ada juga pilihan yang lebih nyaman: diam-diam memperbaiki, atau berharap ia menyadarinya sendiri.',
          'Dari kursinya, keadaan terlihat lain. Ia sudah menghabiskan sore untuk komentarmu dan melihat kodenya memburuk. Ia tidak berani mengatakannya, sebab mungkin memang ia yang kurang mengerti. Selama kamu diam, ia menyimpulkan bahwa kode yang berantakan itulah yang kamu inginkan. Pelajaran itu akan ia bawa ke fitur berikutnya.',
          'Jadi yang kamu timbang sebenarnya rasa malu selama satu menit melawan kebiasaan yang bisa menetap berbulan-bulan.',
          'Dilihat dari sisi itu, berjalan ke mejanya termasuk pekerjaan paling murah yang bisa kamu lakukan pagi ini.') +
        vs('Diam dan mengulang, dari dua kursi', 'Kalau kamu diam', 'Kalau kamu mengulang',
          ['Kamu aman dari rasa malu', 'Kamu malu sekitar satu menit'],
          ['Ia mengira standarnya memang begitu', 'Ia tahu mana yang penting'],
          ['Ia belajar menurut', 'Ia belajar bahwa komentar bisa keliru']) },
      { id: 'tanda', title: 'Tanda bahwa review-mu perlu diulang', body:
        ul('Semua komentar dikerjakan tanpa satu pun pertanyaan.',
          'Hasil akhirnya lebih sulit dibaca daripada versi awal.',
          'Ada dua komentarmu yang meminta hal berlawanan.',
          'Masalah paling besar dikerjakan paling akhir, atau terlewat.',
          'Kamu sendiri tidak bisa menyebutkan mana yang paling penting tanpa membaca ulang.') +
        p('Tanda terakhir adalah yang paling jujur. Kalau penulis komentarnya saja harus mencari, penerimanya tidak punya harapan.',
          'Satu tanda sudah cukup untuk membuka utasnya lagi. Tiga tanda atau lebih berarti lebih cepat menghampiri orangnya daripada menambahkan komentar kesebelas.') },
      { id: 'sepuluh', title: 'Sepuluh menit di samping mejanya', body:
        chat('Pembukaan yang tidak berputar-putar', 'Pengakuan pendek, lalu langsung ke rencana.',
          { who: 'Kamu', text: 'Komentarku kemarin berantakan. Boleh kuulang?', me: true },
          { who: 'Rekan', text: 'Eh, iya, boleh. Yang mana?' },
          { who: 'Kamu', text: 'Yang harus beres cuma soal kucing di dua kandang. Sisanya kutandai ulang, dan beberapa kuhapus.', me: true },
          { who: 'Rekan', text: 'Jadi nama variabelnya boleh balik seperti semula?' },
          { who: 'Kamu', text: 'Boleh. Versimu lebih jelas.', me: true }) +
        ol('Katakan bahwa komentarnya yang bermasalah. Jangan meminta maaf berkepanjangan sampai ia yang harus menghiburmu.',
          'Sebut satu hal yang benar-benar harus beres.',
          'Izinkan ia mengembalikan yang lain ke versi awal. Dengan Git, ini biasanya mudah.',
          'Kembali ke mejamu dan pasang satu kata di depan setiap komentar lama: wajib, saran, atau tanya.') },
      { id: 'berhenti', title: 'Saat kamu mulai mengetik “wajib”', body:
        p('Komentar pertama yang kamu buka tentang nama variabel. Tanganmu mengetik “wajib”, lalu berhenti. Apa yang akan terjadi kalau namanya tetap begitu? Tidak ada kucing yang salah kandang. Tidak ada pemilik yang bingung. Kamu menghapus kata itu.',
          'Lalu kamu mencoba “saran”. Alasannya apa? Kamu lebih suka yang lain. Kamu menghapus komentarnya sekalian.',
          'Gerakan kecil ini, mengetik lalu menghapus, adalah inti dari seluruh kegiatan mengulang. Kemarin tidak ada yang memaksamu berhenti. Hari ini satu kata pendek melakukannya sepuluh kali berturut-turut.',
          'Kamu mungkin akan sampai di komentar terakhir dengan daftar yang jauh lebih pendek, dan dengan satu hal di puncaknya yang seharusnya sudah ada di sana sejak kemarin.') +
        p('Tulis perubahan itu di utasnya juga. Orang lain mungkin membaca percakapan lama tersebut dan mengira kesepuluh permintaan masih berlaku. Satu baris cukup: “Komentar kemarin kuganti. Yang berlaku hanya yang berlabel.”') },
      { id: 'sesudah', title: 'Yang mungkin berubah sesudahnya', body:
        p('Jangan berharap terlalu cepat. Bisa saja jawabannya tetap pendek hari itu. Tetapi perhatikan utas berikutnya. Kalau rekanmu menulis kalimat yang lebih panjang daripada “baik”, misalnya “yang ini kubiarkan karena...”, berarti pintunya sudah terbuka.',
          'Kalau kalian bekerja jarak jauh, semua ini bisa dilakukan lewat pesan atau panggilan lima menit. Suara biasanya lebih menolong daripada teks, karena ia bisa mendengar bahwa kamu sungguh-sungguh.',
          'Dan kalau ternyata sebagian besar komentarmu memang tepat, ulangi hanya urutannya. Kadang yang berantakan cuma itu.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w46-27-satu-kata-di-depan-komentar',
    title: 'Mengapa Satu Kata di Depan Komentar Bekerja',
    excerpt: 'Label pada komentar review menolong dua orang sekaligus: penerima tahu harus berbuat apa, dan penulisnya terpaksa menimbang sebelum mengirim.',
    tags: ['Code review', 'Konsep'],
    lead: 'Kasir apotek menaruh stiker merah kecil pada obat yang harus dihabiskan. Isi obatnya tidak berubah. Cara orang meminumnya berubah.',
    sections: [
      { id: 'dua', title: 'Dua keterangan dalam satu kalimat', body:
        p('Setiap komentar membawa dua keterangan. Yang pertama adalah isinya: ada sesuatu di baris ini. Yang kedua adalah bobotnya: seberapa penting, dan apakah boleh tidak dituruti.',
          'Isi hampir selalu tertulis. Bobot hampir selalu tertinggal di kepala penulisnya. Kamu tahu bahwa komentar tentang spasi itu sambil lalu saja. Kamu tahu bahwa komentar tentang kata sandi itu genting. Penerimanya melihat dua kalimat dengan huruf dan ukuran yang sama.',
          'Kalau bobot tidak tertulis, orang tidak membiarkannya kosong. Mereka mengisinya dengan dugaan, dan dugaan itu bergantung pada siapa yang membaca.',
          'Tiga orang yang sama pintarnya bisa membaca daftar komentar yang sama, lalu memulai dari tiga tempat yang berbeda.') +
        table(['Siapa yang membaca', 'Dugaan yang umum', 'Akibatnya'],
          ['Orang baru', 'Semua ini perintah', 'Selera pun dikerjakan'],
          ['Orang lama', 'Semua ini pendapat', 'Yang genting ikut dilewati'],
          ['Orang yang sedang terburu-buru', 'Yang paling mudah dulu', 'Yang sulit tertinggal']) },
      { id: 'kedua', title: 'Penerima kedua: dirimu sendiri', body:
        p('Kerja label yang lebih menarik terjadi sebelum komentar terkirim. Untuk memilih satu kata, kamu harus menjawab pertanyaan yang tadi bisa kamu lompati: apa yang terjadi kalau ini dibiarkan?') +
        cycle('Yang terjadi di kepalamu saat memilih label', 'Putaran ini memakan beberapa detik per komentar. Sebagian komentar berhenti di langkah ketiga.', 'Label',
          ['Menemukan', 'Ada baris yang mengganggu.'], ['Memilih kata', 'Wajib, saran, atau tanya?'], ['Mencari alasan', 'Siapa yang terkena kalau dibiarkan?'], ['Memutuskan', 'Kirim, ubah, atau hapus.']) +
        p('Tanpa label, perasaan “ini mengganggu” langsung berubah menjadi komentar. Dengan label, ada pos pemeriksaan di tengah jalan. Karena itulah orang yang mulai memakai label sering mendapati jumlah komentarnya berkurang.',
          'Berkurangnya jumlah itu tidak berarti ketelitiannya turun. Yang hilang adalah komentar yang sejak awal tidak punya jawaban atas pertanyaan “kalau dibiarkan, lalu kenapa?”.') },
      { id: 'mengapa', title: 'Mengapa di depan, dan mengapa satu kata', body:
        p('Letaknya di depan supaya terbaca lebih dulu. Orang yang melihat “Saran:” membaca sisanya dengan bahu yang lebih rendah. Kalau kata “cuma saran kok” diletakkan di akhir, ia sudah terlanjur tegang selama tiga kalimat.',
          'Satu kata supaya murah. “Ini menurutku pribadi agak penting tapi kalau kamu punya alasan lain silakan” menyampaikan bobot juga, hanya saja setiap komentar harus dibongkar dulu untuk menemukannya. Kata yang sama, dipakai berulang, menjadi tanda yang bisa dikenali dalam sekejap.',
          'Ada keuntungan sampingan. Label bisa dipindai. Pada review dengan dua belas komentar, penerima cukup mencari kata “Wajib” untuk mengetahui apa yang menahan pekerjaannya hari itu.',
          'Rekan ketiga yang datang belakangan pun terbantu. Ia bisa melihat dalam beberapa detik apakah utas itu masih terbuka karena masalah sungguhan atau karena obrolan tentang nama.') },
      { id: 'lain', title: 'Bobot yang tertulis, di luar kode', body:
        ul(b('Di ruang gawat darurat,') + ' pasien dikelompokkan menurut kegentingannya, sehingga urutan penanganan tidak bergantung pada siapa yang paling keras mengeluh.',
          b('Di soal ujian,') + ' tulisan “20 poin” membantu murid membagi waktu tanpa harus bertanya.',
          b('Di resep masakan,') + ' keterangan “boleh dilewati” di samping daun jeruk menyelamatkan orang yang hanya punya garam dan bawang.') +
        p('Ketiganya bekerja dengan cara serupa. Orang yang tahu urutan kepentingan menuliskannya, supaya orang yang tidak tahu tetap bisa mengambil keputusan yang baik sendirian.') },
      { id: 'patah', title: 'Kapan prinsip ini melemah', body:
        p('Label hanya sebaik kejujuran di belakangnya. Ada beberapa keadaan yang membuatnya kehilangan arti:') +
        ul('Penulisnya menulis “saran”, lalu menagih kalau tidak dikerjakan. Setelah dua kali, semua orang membaca “saran” sebagai “wajib”.',
          'Labelnya terlalu banyak. Delapan tingkat kepentingan membuat orang berdebat tentang tingkatnya.',
          'Kekuasaannya timpang. “Saran” dari atasan langsung tetap terasa berat, jadi ia perlu menambahkan bahwa menolak sungguh tidak apa-apa, dan membuktikannya.',
          'Timnya hanya dua orang yang duduk bersebelahan. Mereka mungkin cukup saling menoleh.') +
        quote('Label adalah janji kecil: kalau kutulis boleh ditolak, aku tidak akan kecewa saat kamu menolaknya.') +
        p('Janji itulah yang membuatnya bekerja. Katanya sendiri cuma tiga sampai lima huruf.',
          'Orang di sekitarmu akan menguji janji itu pada penolakan pertama, jadi jawablah penolakan itu dengan tenang dan singkat.') },
      { id: 'coba', title: 'Percobaan kecil', body:
        p('Ambil satu review lama milikmu yang berisi lebih dari lima komentar. Minta seorang rekan menebak bobot setiap komentar tanpa bertanya kepadamu. Lalu bandingkan dengan jawabanmu.',
          'Setiap tebakan yang meleset adalah tempat di mana penerima aslinya mungkin juga meleset. Kamu tidak perlu menghitung nilainya. Cukup lihat komentar mana yang kamu anggap sambil lalu dan ia anggap genting, lalu bayangkan sore yang dihabiskan seseorang untuk mengerjakannya.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w46-28-saran-tidak-akan-dikerjakan',
    title: '“Kalau Kutulis Saran, Pasti Tidak Dikerjakan”',
    excerpt: 'Sebagian saran memang akan ditolak, dan di situlah gunanya. Kalau penolakan itu membuatmu kecewa, mungkin labelnya yang perlu diperiksa ulang.',
    tags: ['Code review', 'Mitos'],
    lead: 'Kamu menawarkan teh atau kopi, tamumu memilih air putih. Apakah tawaranmu gagal?',
    sections: [
      { id: 'takut', title: 'Kekhawatiran yang masuk akal', body:
        p('Kamu mengusulkan label untuk review di timmu. Seorang rekan langsung keberatan: “Kalau dikasih tahu itu cuma saran, ya jelas dilewati. Nanti kualitas kodenya turun.”',
          'Ia punya alasan. Semua orang punya tenggat. Kalau ada dua belas komentar dan sembilan di antaranya boleh dilewati, orang yang terburu-buru akan melewati kesembilannya. Selama ini, komentar tanpa label memang lebih sering dikerjakan, karena tidak ada yang tahu bahwa itu boleh ditolak.',
          'Justru kalimat terakhir itu yang perlu dilihat lebih dekat. Kepatuhan itu ada karena penerimanya tidak diberi tahu keadaan sebenarnya.') },
      { id: 'harga', title: 'Harga dari kepatuhan yang tidak sengaja', body:
        p('Misalkan kamu memeriksa halaman anggaran untuk aplikasi panitia acara desa. Kamu berkomentar bahwa kolom total sebaiknya dipindah ke kiri. Menurutmu itu soal selera. Rekanmu menghabiskan dua jam memindahkannya, lalu memperbaiki tampilan ponsel yang ikut rusak.') +
        story('Dua jam untuk sebuah selera', 'Contoh. Tidak satu pun orang di cerita ini berniat buruk.',
          { at: '13.00', title: 'Komentar datang', text: '“Total mungkin lebih enak di kiri.” Tanpa keterangan bobot.' },
          { at: '13.10', title: 'Dikerjakan', text: 'Penerimanya mengira ini syarat supaya disetujui.' },
          { at: '15.00', title: 'Selesai, ada yang rusak', text: 'Tampilan ponsel bergeser dan harus dibetulkan.', mood: 'down' },
          { at: '16.30', title: '“Oh, padahal nggak harus”', text: 'Kamu mengatakannya dengan santai. Ia tersenyum tipis.', tag: 'yang diingat' }) +
        p('Setelah kejadian semacam itu, orang belajar satu dari dua hal. Ada yang belajar mengerjakan semuanya tanpa berpikir. Ada yang belajar bertanya untuk setiap komentar, “ini harus nggak?” Keduanya lebih lambat daripada satu kata di depan kalimat.',
          'Perhatikan juga dirimu dalam cerita itu. Kamu tidak berniat menyuruh siapa pun, jadi kamu mungkin merasa tidak ikut bertanggung jawab. Padahal hanya kamu yang tahu bobotnya, dan hanya kamu yang bisa menuliskannya.') },
      { id: 'cermin', title: 'Kecewa sebagai alat periksa', body:
        p('Bagian yang paling berguna dari mitos ini adalah rasa kecewa di dalamnya. Saat saranmu ditolak dan kamu merasa terganggu, jangan buru-buru mengejar. Tanyakan pada dirimu mengapa.') +
        fig('Saranmu ditolak, dan kamu kecewa', 'Tidak ada cabang yang berisi “desak sampai ia mau”.',
          row(ask('Ada yang dirugikan kalau dibiarkan?'), arr('ya'), node('Labelnya salah', 'Ganti ke wajib, jelaskan akibatnya', true)),
          row(ask('Ada yang dirugikan kalau dibiarkan?'), arr('tidak'), node('Memang pilihan', 'Biarkan, lanjutkan harimu'))) +
        p('Contohnya begini. Kamu menulis “Saran: mungkin batasi panjang nama kegiatan?” dan ia menolak. Kamu gelisah, lalu mencari tahu sebabnya: nama yang sangat panjang membuat cetakan laporan untuk bendahara terpotong, sehingga angkanya tidak terbaca. Ternyata itu wajib. Kesalahannya ada pada labelmu, dan alasannya belum pernah kamu sebut.') +
        chat('Mengganti label dengan terbuka', 'Mengakui salah label tidak mengurangi wibawa. Mengejar “saran” yang ditolak justru mengurangi.',
          { who: 'Kamu', text: 'Aku ganti yang ini jadi wajib ya, tadi salah label. Kalau namanya lebih dari 60 huruf, angka di laporan cetak terpotong.', me: true },
          { who: 'Rekan', text: 'Oh, kalau itu iya. Kukira cuma soal rapi.' }) },
      { id: 'pemilik', title: 'Siapa yang akan tinggal di sana', body:
        p('Penulis kode akan merawat bagian itu besok, lusa, dan mungkin tahun depan. Untuk hal yang memang bisa dipilih, wajar kalau pilihannya yang dipakai. Kamu tamu yang memberi tahu bahwa sofanya mungkin lebih enak di dekat jendela.',
          'Orang yang bebas menolak juga lebih ringan menerima. Saran yang diambil dengan sukarela dipahami alasannya, sehingga muncul lagi di pekerjaan berikutnya tanpa diminta. Yang dikerjakan karena takut biasanya berhenti di satu berkas itu saja.',
          'Kamu juga mendapat keuntungan. Orang yang kemarin bebas menolak saranmu akan lebih percaya ketika hari ini kamu menulis “wajib”.',
          'Kata itu menjadi jarang, sehingga orang berhenti dan membacanya.') },
      { id: 'ganti', title: 'Yang lebih layak dipercaya', body:
        ul('Saran yang baik dibaca karena alasannya, jadi tulis alasannya.',
          'Saran yang ditolak dengan alasan tetap menghasilkan sesuatu: kamu jadi tahu konteksnya.',
          'Ukuran keberhasilan review adalah masalah pentingnya beres. Jumlah komentar yang dituruti tidak mengukur itu.') +
        p('Kalau sebuah saran terus muncul di setiap review, berhentilah menulisnya satu per satu. Bawa ke tim, putuskan bersama, dan tuliskan. Setelah disepakati, ia boleh menjadi wajib, atau lebih baik lagi, dikerjakan otomatis oleh alat perapi kode.') },
      { id: 'benar', title: 'Kapan kekhawatiran itu terbukti', body:
        p('Kadang memang ada tim yang melewati semua saran, berbulan-bulan, sampai kodenya sulit disentuh. Kalau itu yang terjadi, masalahnya tidak akan selesai dengan menyamarkan saran sebagai perintah. Mungkin tenggatnya terlalu rapat. Mungkin tidak ada waktu yang disediakan untuk merapikan.',
          'Coba hitung sendiri pada lima review terakhir: berapa saran yang diterima, berapa yang ditolak dengan alasan, dan berapa yang tidak dijawab sama sekali. Yang perlu dibicarakan adalah kelompok ketiga. Penolakan masih sebuah percakapan. Diam belum tentu.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w46-29-lima-pertanyaan-memilih-label',
    title: 'Lima Pertanyaan untuk Memilih Label',
    excerpt: 'Bingung sebuah komentar termasuk wajib atau saran? Jawab lima pertanyaan berurutan dan berhenti di “ya” pertama. Dikerjakan pada tujuh komentar.',
    tags: ['Code review', 'Praktik'],
    lead: 'Aturannya mudah: ajukan pertanyaan dari atas, dan berhentilah pada jawaban “ya” yang pertama.',
    sections: [
      { id: 'lima', title: 'Urutannya', body:
        table(['No.', 'Pertanyaan', 'Kalau ya'],
          ['1', 'Kalau dibiarkan, ada pengguna atau data yang dirugikan?', b('Wajib') + ', sebut akibatnya'],
          ['2', 'Melanggar kesepakatan tim yang sudah tertulis?', b('Wajib') + ', beri tautannya'],
          ['3', 'Aku belum mengerti alasannya?', b('Tanya')],
          ['4', 'Ada cara yang menurutku lebih enak dibaca, dan aku bisa menyebut sebabnya?', b('Saran') + ', sebut sebabnya'],
          ['5', 'Cuma selera?', 'Hapus']) +
        p('Urutannya disengaja. Kerugian ditanyakan paling dulu supaya hal genting tidak tersamar sebagai saran. Ketidaktahuan ditanyakan sebelum pendapat, karena pendapat tentang sesuatu yang belum kamu mengerti sering harus ditarik kembali.',
          'Catat semua komentar mentahmu dulu sebelum memakai tabel ini. Memberi label sambil membaca kode membuat perhatianmu terpecah, dan kamu akan melewatkan hal yang tidak sempat dicatat.') },
      { id: 'bahan', title: 'Tujuh komentar dari satu review', body:
        p('Bayangkan kamu baru selesai memeriksa fitur langganan makan siang di aplikasi katering kantor. Pelanggan bisa memilih hari dan menandai pantangan makanan. Catatan mentahmu berisi tujuh butir:') +
        ol('Pantangan makanan tidak ikut tercetak di label kotak.', 'Tidak ada test untuk langganan yang dijeda, padahal pedoman tim memintanya.', 'Kenapa hari Jumat dikecualikan?', 'Fungsi hitungTagihan panjang sekali, 90 baris.', 'Aku lebih suka tanda kutip tunggal.', 'Kalau alamatnya diubah siang ini, kotak hari ini ikut pindah.', 'Nama prosesData kurang jelas.') },
      { id: 'jalan', title: 'Dijalankan satu per satu', body:
        p(b('Butir 1.') + ' Ada yang dirugikan? Ya, orang yang alergi kacang bisa menerima kotak yang salah. Wajib, dan berhenti di situ.',
          b('Butir 2.') + ' Kerugiannya tidak langsung, jadi lanjut. Kesepakatan tertulis? Ya, ada di pedoman. Wajib, dengan tautan ke bagian pedomannya.',
          b('Butir 3.') + ' Kerugian belum diketahui, kesepakatan tidak ada, dan kamu memang tidak mengerti. Tanya. Mungkin dapurnya libur hari Jumat, mungkin juga ini sisa percobaan.',
          b('Butir 4.') + ' Bisa disebut sebabnya? Bagian potongan harga dan bagian pajak tercampur, sehingga sulit dites terpisah. Saran. Kalau kamu hanya bisa menjawab “kepanjangan”, gali lagi atau hapus.',
          b('Butir 5.') + ' Selera. Hapus. Kalau timmu peduli, serahkan kepada alat perapi kode.',
          b('Butir 6.') + ' Di sini orang sering ragu. Kelihatannya seperti kasus langka, tetapi kurir yang sudah berangkat akan mengantar ke tempat lama, dan pelanggan tidak makan siang. Apakah kotak hari ini memang seharusnya ikut pindah? Kamu tidak tahu aturan bisnisnya. Jawaban pertama yang jujur adalah tanya, dengan menyebut akibatnya. Kalau jawabannya “seharusnya tidak”, ganti ke wajib.',
          b('Butir 7.') + ` Sebabnya bisa disebut: ada tiga fungsi bernama mirip, dan kamu salah membuka dua kali. Saran, lengkap dengan usul nama seperti ${c('jadwalkanKotak')}.`) },
      { id: 'hasil', title: 'Yang sampai ke penerima', body:
        vs('Dari catatan mentah ke review', 'Catatan mentah', 'Yang terkirim',
          ['Label kotak tanpa pantangan', '“Wajib: pantangan tidak tercetak di label kotak. Yang alergi bisa salah terima.”'],
          ['Test jeda belum ada', '“Wajib: test langganan yang dijeda belum ada, lihat pedoman bagian test.”'],
          ['Alamat berubah siang hari', '“Tanya: kalau alamat diubah siang ini, kotak hari ini ikut pindah. Memang begitu maunya?”'],
          ['Tanda kutip', '(dihapus)']) +
        p('Total akhirnya dua wajib, dua tanya, dan dua saran. Susun dengan yang wajib di atas. Banyak alat review menampilkan komentar menurut letak barisnya, jadi tulis ringkasan pendek di keterangan umum: “Dua yang wajib: label pantangan dan test jeda. Sisanya bebas.”') },
      { id: 'ragu', title: 'Kalau tetap ragu', body:
        ul('Ragu antara wajib dan saran: tulis akibat terburuk yang masuk akal dalam satu kalimat. Kalau kalimatnya membuatmu tidak nyaman, itu wajib.',
          'Ragu antara tanya dan saran: pilih tanya. Pertanyaan bisa naik menjadi saran, sedangkan saran yang keliru harus ditarik.',
          'Merasa semuanya wajib: istirahat lima menit, lalu urutkan dari yang paling merugikan. Biasanya ada jurang yang jelas di tengah daftar.') +
        p('Keraguan tentang kerugian boleh dibawa ke orang yang tahu bisnisnya. Reviewer tidak harus memutuskan semuanya sendirian.',
          'Pada contoh tadi, orang yang paling tahu tentang kotak yang berpindah alamat adalah petugas pengiriman. Satu pesan kepadanya lebih cepat daripada dua programmer yang berdebat tentang niat pelanggan.',
          'Tulis jawabannya di utas supaya tidak ditanyakan lagi.') },
      { id: 'pakai', title: 'Daftar untuk ditempel', body:
        checks('Sebelum menekan Kirim',
          'Setiap komentar punya satu label.',
          'Yang wajib menyebut akibat atau tautan kesepakatan.',
          'Yang tanya benar-benar belum kuketahui jawabannya.',
          'Yang saran punya sebab selain kebiasaanku.',
          'Yang cuma selera sudah kuhapus.',
          'Ringkasannya menyebut apa saja yang menahan persetujuan.') +
        p('Setelah tiga atau empat review, kamu akan memilih label tanpa melihat tabelnya. Simpan saja pertanyaan nomor satu di kepala. Pertanyaan itu yang paling sering menyelamatkan orang yang tidak pernah kamu temui.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w46-30-bagaimana-timmu-tahu-mana-wajib',
    title: 'Dari Mana Timmu Tahu Mana yang Wajib?',
    excerpt: 'Tanpa kesepakatan, setiap orang memakai kamusnya sendiri. Telusuri bagaimana bobot komentar disampaikan di timmu dan di mana salah pahamnya muncul.',
    tags: ['Refleksi', 'Budaya tim'],
    lead: 'Coba tanyakan kepada tiga rekan: “Kalau aku menulis ‘mungkin bisa dirapikan’, itu harus dikerjakan atau tidak?” Simpan jawabannya sebelum meneruskan membaca.',
    sections: [
      { id: 'kamus', title: 'Kamus yang tidak pernah ditulis', body:
        p('Hampir setiap tim punya cara menyampaikan bobot, walaupun tidak pernah dibicarakan. Yang satu memakai emoji. Yang lain memakai tanda seru. Ada yang berkata “mungkin” untuk hal yang menurutnya wajib, karena merasa tidak enak memerintah.') +
        table(['Yang ditulis', 'Maksud penulis A', 'Maksud penulis B'],
          ['“Mungkin bisa dirapikan”', 'Harus, tapi aku sungkan', 'Terserah kamu'],
          ['“Ini kenapa ya?”', 'Ini salah', 'Aku sungguh ingin tahu'],
          ['“Nanti saja”', 'Sebelum rilis', 'Kapan-kapan'],
          ['(tanda jempol)', 'Setuju, gabungkan', 'Sudah kubaca']) +
        p('Isi tabel yang sama untuk timmu. Ambil tiga ungkapan yang paling sering muncul di kolom review, lalu tulis dua tafsiran yang mungkin untuk masing-masing. Kalau kamu hanya bisa menemukan satu tafsiran, tanyakan kepada anggota paling baru.',
          'Jangan mencari tafsiran yang benar dulu. Untuk saat ini, cukup lihat betapa wajarnya kedua tafsiran itu bagi orang yang berbeda.') },
      { id: 'tipe', title: 'Timmu ada di mana?', body:
        ul(b('Memakai label.') + ' Periksa apakah kata “saran” sungguh boleh ditolak. Cari satu contoh penolakan dalam sebulan terakhir. Kalau tidak ada satu pun, labelnya mungkin tinggal hiasan.',
          b('Sudah sama-sama tahu.') + ' Ini bisa berjalan baik di tim kecil yang lama bersama. Periksa siapa yang tidak ikut tahu: orang baru, tim lain, atau rekan yang jarang bicara.',
          b('Masih saling menebak.') + ' Periksa berapa banyak percakapan yang berisi “ini harus nggak?” atau pekerjaan yang ternyata tidak perlu.',
          b('Bertanya langsung kepada orangnya.') + ' Bagus, selama orangnya selalu ada. Periksa apa yang terjadi ketika ia cuti.') +
        p('Anggota yang paling lama bekerja biasanya paling yakin bahwa semuanya sudah jelas. Itu wajar, karena mereka yang membuat kamusnya.',
          'Jadi kalau kamu termasuk anggota lama, perlakukan rasa yakinmu sebagai bahan yang perlu diperiksa. Tanyakan kepada orang yang bergabung terakhir, komentar mana yang dulu paling membingungkannya.') },
      { id: 'salah', title: 'Satu salah paham, ditelusuri mundur', body:
        p('Ingat satu kejadian ketika bobot sebuah komentar keliru dibaca. Telusuri dari akhir ke awal, seperti contoh aplikasi kasir toko buku ini.') +
        fig('Dari akibat ke asalnya', 'Contoh. Bacalah dari kiri: apa yang terjadi, lalu mengapa.',
          row(node('Rilis mundur sehari', 'Menunggu perapian'), arr(), node('Dikira syarat', 'Padahal selera'), arr(), node('“Sebaiknya dipecah”', 'Tanpa keterangan bobot', true))) +
        ol('Apa yang tertulis, kata demi kata?', 'Apa yang dimaksud penulisnya?', 'Apa yang dipahami penerimanya, dan dari mana ia mengira begitu?', 'Kata apa yang akan mencegahnya?') +
        p('Pertanyaan keempat sering dijawab dengan satu atau dua kata saja. Bandingkan harga kata itu dengan sehari yang hilang.',
          'Kalau kamu berada di sisi penerima waktu itu, tambahkan satu pertanyaan lagi: apa yang membuatmu tidak menanyakannya? Mungkin takut terlihat tidak mengerti, mungkin orangnya selalu tampak sibuk. Jawaban itu menunjukkan bagian yang tidak bisa dibereskan oleh label.') },
      { id: 'dirimu', title: 'Sekarang giliran tulisanmu', body:
        p('Buka lima komentar terakhir yang kamu kirim. Tutup nama penerimanya, lalu tebak: dari tulisan ini saja, apakah orang bisa tahu mana yang harus dikerjakan?') +
        ul('Kalau sebagian besar jelas, lihat apa yang membuatnya jelas. Mungkin kamu selalu menyebut akibatnya.',
          'Kalau sebagian besar kabur, periksa ke arah mana kaburnya. Ada orang yang terlalu halus sehingga hal genting terdengar sepele. Ada yang terlalu tegas sehingga selera terdengar genting.',
          'Kalau berbeda-beda menurut penerimanya, tanyakan siapa yang selalu mendapat versi kaburnya.') +
        p('Orang yang terlalu halus jarang ditegur, sebab tidak ada yang merasa disakiti. Padahal bug yang disampaikan sebagai “mungkin, kalau sempat” bisa sampai ke pengguna dengan sangat sopan.',
          'Pilih satu dari kelima komentar itu dan tulis ulang supaya bobotnya terbaca. Bandingkan panjangnya. Biasanya hanya bertambah beberapa kata.',
          'Itu harga yang ringan.') },
      { id: 'mulai', title: 'Membuka obrolan tanpa membuat aturan', body:
        chat('Usul yang ringan', 'Coba dulu sendiri. Orang lebih mudah meniru daripada disuruh.',
          { who: 'Kamu', text: 'Mulai hari ini komentarku kuberi kata di depan: wajib, saran, atau tanya. Yang saran sungguh boleh ditolak.', me: true },
          { who: 'Rekan', text: 'Aku boleh ikut?' },
          { who: 'Kamu', text: 'Boleh banget. Dua minggu lagi kita lihat menolong atau tidak.', me: true }) +
        p('Batas waktu dua minggu membuat usul ini mudah diterima. Tidak ada yang merasa terikat selamanya, dan kalian akan menilai dengan contoh nyata, jauh dari perdebatan di awang-awang.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Kembali ke tiga jawaban yang kamu kumpulkan di awal. Kalau ketiganya sama, timmu punya kamus yang bekerja, dan kamu tinggal menuliskannya untuk orang baru. Kalau berbeda, tunjukkan perbedaannya kepada mereka bertiga sekaligus.') +
        quote('“Lucu, kita bertiga membaca kalimat yang sama dengan tiga cara. Mau kita samakan?”') +
        p('Biarkan mereka tertawa dulu. Setelah itu, biasanya ada yang bercerita tentang sore yang habis untuk mengerjakan sesuatu yang ternyata tidak perlu.') },
    ],
  },
];
