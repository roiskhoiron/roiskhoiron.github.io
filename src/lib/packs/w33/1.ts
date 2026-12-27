import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, anatomy, dots, receipt } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w33-01-dua-pekan-tanpa-fitur-baru',
    title: 'Dua Pekan Kerja Keras, Lalu Ditanya “Fitur Barunya Mana?”',
    excerpt: 'Kamu membereskan bagian paling rapuh di aplikasi, dan di rapat tidak ada yang bisa ditunjukkan. Begini membuat pekerjaan yang tersembunyi terlihat nilainya.',
    tags: ['Utang teknis', 'Komunikasi'],
    lead: 'Ada jenis pekerjaan yang makin baik hasilnya, makin tidak kelihatan. Kalau tidak ada yang menceritakannya, orang wajar mengira pekerjaan itu tidak pernah ada.',
    sections: [
      { id: 'layar', title: 'Delapan baris di layar proyektor', body:
        p('Bayangkan kamu mengurus aplikasi antrean sebuah klinik. Di rapat dua mingguan, daftar pekerjaanmu tampil di layar. Ada delapan baris, dan lima di antaranya mirip: “refactor modul antrean”, “refactor modul antrean lanjutan”, “rapikan antrean”.',
          'Kepala operasional membacanya dari atas sampai bawah, lalu menoleh. “Fitur barunya mana?”',
          'Kamu menjawab jujur: belum ada, sedang merapikan yang lama. Ia bertanya lagi apakah yang lama rusak. Kamu bilang tidak rusak, hanya kodenya berantakan. Dari jawaban itu ia menarik kesimpulan yang masuk akal: dua pekan ini dipakai untuk membetulkan sesuatu yang tidak rusak.',
          'Tidak ada yang berbohong dalam percakapan ini, dan kamu tetap kalah. Pekerjaan yang baru sepertiga jalan dihentikan, lalu menggantung di sebuah branch.') },
      { id: 'dua-arti', title: 'Kata “rusak” punya dua arti di ruangan itu', body:
        p('Buat programmer, “rusak” berarti fiturnya gagal. Karena antrean masih bisa dipakai, kamu menjawab tidak rusak. Padahal kamu tahu hal lain: setiap perubahan kecil di sana memicu kesalahan di tempat yang tidak terduga, dan tidak ada yang berani menyentuhnya pada hari kerja.',
          'Buat kepala operasional, “tidak rusak” berarti tidak ada alasan mengeluarkan biaya. Ia mendengar persis apa yang kamu ucapkan. Pengetahuan tentang bahayanya masih tersimpan di kepalamu.') +
        iceberg('Isi baris “refactor modul antrean”', 'Yang di atas air muncul di rapat. Yang di bawahnya hanya diketahui oleh orang yang membuka kodenya.', '“Refactor modul antrean, dua pekan”',
          'Nomor antrean pernah terpanggil dua kali', 'Perubahan kecil butuh berhari-hari', 'Hanya satu orang yang berani menyentuhnya', 'Fitur berikutnya bergantung pada bagian ini') +
        p('Empat hal di bawah air itulah yang layak masuk rapat. Kata “refactor” hanyalah nama tindakanmu, dan nama tindakan jarang menjelaskan alasannya.') },
      { id: 'utang', title: 'Kenapa ini disebut utang teknis', body:
        p('Utang teknis adalah kemudahan yang diambil di masa lalu dan dibayar pelan-pelan sesudahnya. Dulu ada jalan pintas supaya fitur cepat rilis. Jalan pintas itu mungkin keputusan yang tepat pada waktunya. Sekarang setiap pekerjaan di sekitarnya menjadi lebih lama, dan kelebihan waktu itulah bunganya.',
          'Istilah ini membantu karena semua orang mengenal cicilan. Namun ada satu perbedaan penting: utang di bank punya buku catatan yang bisa dibaca siapa saja, sedangkan utang di kode hanya terlihat oleh tim teknis. Kalau kamu tidak membuat catatannya, orang yang memegang anggaran akan terus melihat saldo nol.') },
      { id: 'terlihat', title: 'Tunjukkan yang berhenti terjadi', body:
        p('Fitur baru menambah sesuatu ke layar. Pembenahan mengurangi sesuatu dari keseharian orang: kesalahan, penantian, atau kerja manual. Jadi laporannya perlu menyebut hal yang berkurang itu, lengkap dengan orang yang merasakannya.') +
        vs('Laporan yang sama, dua cara menulis', 'Nama tindakan', 'Yang berubah bagi orang',
          ['Refactor modul antrean', 'Nomor yang sama tidak lagi terpanggil dua kali'],
          ['Refactor lanjutan', 'Loket baru bisa ditambah tanpa mematikan aplikasi'],
          ['Rapikan antrean', 'Belum terasa pengguna; menyiapkan antrean daring']) +
        p('Baris ketiga patut diperhatikan. Tidak semua pekerjaan punya hasil yang terasa hari itu, dan mengakuinya lebih baik daripada mengarang manfaat. Cukup sebutkan pekerjaan berikutnya yang dimungkinkan olehnya.') +
        p('Tulis perubahan itu selagi pekerjaannya berjalan. Menjelang rapat, ingatanmu tinggal nama modul dan rasa capek, sementara kejadian yang membuatmu memulai sudah terlupakan.') },
      { id: 'sebelum', title: 'Percakapan yang seharusnya lebih awal', body:
        p('Menulis laporan dengan bagus hanya menolong separuh. Kesalahan yang lebih besar terjadi dua pekan sebelumnya, ketika pekerjaan sebesar itu dimulai tanpa pemberitahuan. Orang yang baru tahu di akhir akan merasa waktunya dipakai diam-diam, walaupun niatmu baik.',
          'Untuk pekerjaan yang memakan lebih dari sekitar dua hari, kabari di awal dengan tiga hal:') +
        ol('Masalah apa yang mau dihentikan, dengan satu contoh kejadian.', 'Berapa lama, dan apa yang ikut mundur karenanya.', 'Kapan ada hasil pertama yang bisa dilihat orang lain.') +
        p('Hal ketiga memaksamu memecah pekerjaan. Kalau hasil pertamanya baru muncul setelah enam pekan, kamu sedang meminta orang percaya selama enam pekan tanpa bukti. Potong sampai ada bagian yang berguna berdiri sendiri, supaya kalau dihentikan di tengah jalan pun tidak semuanya terbuang.') },
      { id: 'batas', title: 'Kalau pertanyaannya memang tepat', body:
        p('Ada kemungkinan yang tidak nyaman: pembenahannya memang belum perlu. Kode yang jelek tetapi jarang disentuh dan tidak pernah menyusahkan siapa pun boleh dibiarkan. Kejengkelanmu saat membacanya nyata, hanya saja belum tentu lebih penting daripada fitur yang ditunggu pasien.',
          'Karena itu, sambutlah “fitur barunya mana?” sebagai pertanyaan yang sah. Orang yang bertanya sedang meminta alasan, dan ia berhak mendapatkannya. Kalau alasannya ada, kamu tinggal menyebutkannya dalam bahasa yang ia pakai. Kalau tidak ketemu setelah dicari, kamu baru saja mendapat petunjuk tentang apa yang sebaiknya dikerjakan lebih dulu.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w33-02-membetulkan-yang-tidak-rusak',
    title: 'Saat Kerjamu Disebut “Membetulkan yang Tidak Rusak”',
    excerpt: 'Seseorang merangkum pekerjaanmu dalam satu kalimat, dan ruangan menahan tawa. Ini yang sedang terjadi, dan yang bisa kamu lakukan sepuluh menit berikutnya.',
    tags: ['Komunikasi', 'Rapat'],
    lead: 'Telingamu panas, semua mata sudah pindah ke agenda berikutnya, dan kalimat pembelaan yang bagus baru muncul lima menit terlambat.',
    sections: [
      { id: 'momen', title: 'Kalimat yang sulit dibantah', body:
        p('Rapat pengelola aplikasi tiket bus antarkota. Giliranmu melapor, dan percakapannya berlangsung kira-kira begini:') +
        chat('Kurang dari satu menit', 'Setiap jawaban benar kalau dibaca sendiri. Rangkaiannya yang membuatmu terpojok.',
          { who: 'Manajer', text: 'Pekan ini ada yang baru?' },
          { who: 'Kamu', text: 'Belum, masih merapikan bagian pemesanan kursi.', me: true },
          { who: 'Manajer', text: 'Pemesanannya rusak?' },
          { who: 'Kamu', text: 'Tidak sih. Kodenya saja yang berantakan.', me: true },
          { who: 'Manajer', text: 'Oh. Jadi kita membetulkan yang tidak rusak.' }) +
        p('Kesimpulan di baris terakhir disusun dari bahan yang kamu berikan sendiri. Itu sebabnya sulit dibantah, dan itu juga sebabnya rasanya tidak adil.') },
      { id: 'terjadi', title: 'Apa yang sebenarnya sedang dinilai', body:
        p('Yang dipersoalkan di ruangan itu adalah pemakaian waktu. Manajer melihat dua pekan gaji dan mencari hasilnya, seperti pemilik rumah yang mencari bekas kerja tukang. Kemampuanmu menulis kode tidak sedang diuji, walaupun rasanya seperti itu.',
          'Perbedaan ini berguna, sebab ia menentukan jawaban yang menolong. Membela diri dengan menunjukkan betapa sulitnya kode itu akan menjawab pertanyaan tentang kemampuan. Pertanyaan tentang waktu dijawab dengan menyebut apa yang dibeli oleh dua pekan tersebut.') +
        p('Ada pula urusan harga diri di kedua sisi. Kamu merasa dua pekan kerja keras diringkas menjadi lelucon. Manajer mungkin merasa baru tahu paling akhir tentang sesuatu yang menjadi tanggung jawabnya. Kalau kamu bisa melihat yang kedua, nada jawabanmu akan ikut berubah.') },
      { id: 'tanda', title: 'Tanda bahwa kamu sedang menuju ke sana', body:
        p('Momen ini biasanya bisa dikenali sehari sebelumnya. Periksa tanda berikut saat menyiapkan laporan:') +
        ul('Barismu berisi kata kerja teknis dan nama modul, tanpa menyebut satu orang pun yang terbantu.',
          'Kamu berharap tidak ada yang bertanya tentang baris tertentu.',
          'Kata “lanjutan” muncul dua kali atau lebih untuk pekerjaan yang sama.',
          'Kamu ingin menambahkan “sebenarnya ini penting” tetapi belum tahu lanjutan kalimatnya.') +
        p('Tanda kedua paling jujur. Harapan agar tidak ditanya berarti kamu sudah tahu jawabannya belum siap.') +
        p('Kalau tanda itu muncul malam sebelumnya, kamu masih punya waktu. Kirim satu pesan pendek kepada manajer: “Besok laporanku lebih banyak soal pembenahan pemesanan. Alasannya kursi ganda bulan lalu. Boleh kujelaskan dua menit sebelum rapat?” Pembicaraan berdua jauh lebih ringan daripada pembelaan di depan sepuluh orang.') },
      { id: 'sepuluh', title: 'Sepuluh menit sesudah kalimat itu', body:
        p('Dorongan pertama adalah menjelaskan panjang lebar saat itu juga. Tahan. Penjelasan yang disusun sambil malu cenderung penuh istilah. Pakai waktunya begini:') +
        story('Dari malu ke tindak lanjut', 'Menitnya hanya ancar-ancar. Bagian terpentingnya adalah janji kabar yang punya jam.',
          { at: 'Menit 0–1', title: 'Terima dulu', text: '“Dari yang saya laporkan, wajar kelihatannya begitu.” Nada ruangan langsung turun.' },
          { at: 'Menit 1–2', title: 'Beri satu kejadian', text: '“Bulan lalu dua penumpang mendapat kursi yang sama. Itu yang sedang dihentikan.”', tag: 'kalau ada' },
          { at: 'Menit 2–3', title: 'Minta waktu pendek', text: '“Besok sebelum makan siang saya kirim setengah halaman: masalahnya, sisanya, dan pilihannya.”', mood: 'up' },
          { at: 'Menit 3–10', title: 'Diam dan catat', text: 'Tulis kata-kata yang dipakai manajer. Itu bahasa yang perlu kamu pakai besok.' }) +
        p('Kalau tidak ada kejadian yang kamu ingat, lewati langkah kedua. Mengarang contoh di depan orang yang nanti bisa memeriksanya akan jauh lebih mahal daripada rasa malu hari ini.') },
      { id: 'besok', title: 'Isi setengah halaman yang kamu janjikan', body:
        p('Buka catatan keluhan, percakapan dengan loket, atau riwayat perbaikan darurat. Cari apa yang pernah terjadi di bagian pemesanan kursi. Lalu tulis empat hal: kejadiannya, bagian yang sudah selesai, bagian yang tersisa, dan apa yang bisa dihentikan tanpa kerugian besar.') +
        quote('“Dalam tiga bulan terakhir ada empat kursi yang terjual ganda, semuanya saat libur panjang. Bagian yang menutup celah itu butuh dua hari lagi. Sisanya hanya merapikan, dan bisa ditunda sampai jadwal lebaran selesai dikerjakan.”') +
        p('Angka di atas contoh; punyamu harus berasal dari catatan. Perhatikan kalimat terakhirnya. Menawarkan bagian yang bisa ditunda membuat bagian yang kamu pertahankan terdengar lebih serius.') +
        p('Kirim tepat pada jam yang kamu sebut, walaupun hitungannya belum sempurna. Sebutkan bagian yang masih dicari. Janji kecil yang ditepati memperbaiki kesan rapat kemarin lebih cepat daripada isi dokumennya.') },
      { id: 'mungkin', title: 'Kalau ternyata kalimat itu benar', body:
        p('Setelah mencari, bisa jadi kamu tidak menemukan apa-apa. Tidak ada kursi ganda, tidak ada keluhan, tidak ada fitur yang tertahan. Katakan apa adanya: “Saya periksa lagi, ini belum mendesak. Saya simpan pekerjaannya dan pindah ke jadwal lebaran.”',
          'Pengakuan seperti itu terasa seperti kalah dua kali. Efeknya justru sebaliknya. Orang yang pernah mendengarmu berkata “ini belum mendesak” akan lebih percaya ketika suatu hari kamu datang dan berkata “yang ini tidak bisa menunggu”.') +
        p('Kepercayaan semacam itu tidak bisa diminta pada hari ketika kamu membutuhkannya.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w33-03-laporan-ditulis-untuk-pembacanya',
    title: 'Baris Laporan Itu Milik Orang yang Membacanya',
    excerpt: 'Kalimat yang jelas bagi penulisnya bisa kosong bagi pembacanya. Kenali tiga jawaban yang dicari pembaca, dan cara menyusunnya dalam satu baris.',
    tags: ['Menulis', 'Komunikasi'],
    lead: '“Migrasi skema selesai” adalah kalimat lengkap bagimu. Bagi orang yang membayar pekerjaannya, kalimat itu baru sampai di tengah.',
    sections: [
      { id: 'tukang', title: 'Pelajaran dari kuitansi tukang ledeng', body:
        p('Seorang tukang ledeng selesai bekerja di rumahmu dan menyerahkan catatan: “ganti seal, re-routing jalur 3/4, flushing.” Kamu membaca, mengangguk, dan bertanya, “Jadi dapur saya sudah tidak bocor?”',
          'Catatan itu benar. Tukang lain pasti langsung mengerti. Hanya saja kamu bukan tukang lain, dan yang ingin kamu tahu cuma apakah lantai dapur akan tetap kering malam ini.',
          'Setiap laporan kerja menghadapi keadaan yang sama. Kamu menulisnya setelah berhari-hari berada di dalam pekerjaan, sehingga konteksnya terasa sudah tertulis. Pembacamu datang tanpa konteks itu, sering di sela dua rapat, dan hanya punya beberapa detik untuk satu baris.') },
      { id: 'prinsip', title: 'Prinsipnya: mulai dari pertanyaan pembaca', body:
        p('Pembaca di luar tim teknis umumnya mencari satu dari tiga jawaban: ' + b('apa yang berhenti salah, apa yang menjadi mungkin, atau apa yang tidak perlu dikhawatirkan lagi.') + ' Baris yang memuat salah satunya bisa dipakai untuk mengambil keputusan. Baris yang tidak memuat satu pun hanya memberi tahu bahwa kamu sibuk.') +
        table(['Jawaban', 'Contoh di perpustakaan daring'],
          ['Berhenti salah', 'Denda tidak lagi dihitung pada hari libur'],
          ['Menjadi mungkin', 'Cabang kedua bisa memakai katalog yang sama'],
          ['Tidak perlu dikhawatirkan', 'Data peminjaman kini bisa dipulihkan kalau server mati']) +
        p('Jawaban ketiga paling sering terlupa karena menyangkut hal yang belum terjadi. Kalau pencadangan data baru dipasang, tidak ada yang merasakan bedanya sampai suatu hari buruk datang. Justru karena tidak terasa, ia perlu ditulis.') +
        p('Kadang satu pekerjaan memberi dua jawaban sekaligus. Menyatukan hitungan denda, misalnya, menghentikan kesalahan hari libur dan membuat aturan baru untuk pelajar menjadi mungkin. Pilih yang paling dekat dengan urusan pembacamu saat ini. Petugas peminjaman peduli pada yang pertama, kepala perpustakaan mungkin sedang menunggu yang kedua.') },
      { id: 'kenapa', title: 'Kenapa prinsip ini bekerja', body:
        p('Pembaca laporan biasanya juga penulis laporan. Manajermu akan membawa barismu ke rapat lain, di depan orang yang makin jauh dari kode. Kalau barismu sulit ia ulangi, ia punya dua pilihan: menerjemahkannya sendiri dengan risiko keliru, atau melewatkannya. Keduanya merugikanmu.') +
        anatomy('Satu baris yang bisa diteruskan', 'Bagian kedua dan ketiga bisa diucapkan ulang oleh siapa pun tanpa bantuanmu.',
          ['Memindahkan hitungan denda ke satu tempat,', 'Tindakan, cukup singkat. Tim teknis tahu bagian mana yang berubah.'],
          ['supaya hari libur tidak lagi ikut dihitung.', 'Akibatnya bagi peminjam dan petugas.'],
          ['Peminjaman lama belum dikoreksi.', 'Batasnya, supaya tidak ada yang mengira semuanya beres.']) +
        p('Ada manfaat kedua yang mengarah kepadamu sendiri. Kalau kalimat “supaya...” tidak kunjung ketemu, mungkin pekerjaannya memang belum punya alasan yang kuat. Lebih baik kamu yang menemukannya, sebelum orang lain bertanya.') +
        p('Laporan juga dibaca di waktu yang berbeda. Enam bulan lagi seseorang mencari tahu kenapa anggaran bulan ini habis untuk pekerjaan teknis. Ia tidak bisa bertanya kepadamu saat itu juga, mungkin kamu sudah pindah tim. Baris yang memuat akibat masih bisa dipahami. Baris yang hanya memuat nama modul sudah kehilangan artinya, bahkan bagi rekan setimmu yang baru.') },
      { id: 'retak', title: 'Di mana prinsip ini berhenti berlaku', body:
        p('Pembaca yang berbeda butuh baris yang berbeda. Di catatan perubahan kode atau tiket tim, “ekstrak perhitungan denda ke fungsi terpisah” adalah kalimat yang tepat, karena pembacanya rekan yang akan memeriksa kodenya. Mengubahnya menjadi bahasa umum justru menghilangkan informasi yang ia perlukan.',
          'Terjemahan juga bisa kebablasan. “Supaya peminjam lebih bahagia” terdengar ramah dan tidak bisa diperiksa. Sebutkan akibat yang bisa dilihat orang, lalu berhenti. Kalau pekerjaanmu hanya mempermudah tim, tulis begitu: “supaya perubahan aturan denda berikutnya selesai dalam sehari.” Kemudahan tim adalah manfaat yang sah selama ukurannya jujur.') +
        p('Kalau laporanmu dibaca dua kelompok sekaligus, tulis akibatnya di awal lalu taruh nomor tiket atau istilah teknisnya di ujung baris. Pembaca umum berhenti di tengah dan sudah mendapat yang ia perlukan. Rekan teknis terus membaca sampai ujung.') },
      { id: 'coba', title: 'Uji cepat sebelum mengirim', body:
        p('Ambil satu baris dari laporan terakhirmu dan bayangkan atasan dari atasanmu bertanya, “Lalu kenapa?” Kalau jawabannya sudah ada di baris itu, kirim. Kalau jawabannya baru muncul di kepalamu, pindahkan ke dalam tulisan.',
          'Lakukan untuk satu baris saja, yang paling banyak memakan waktu. Baris itulah yang paling mungkin ditanyakan, dan memperbaikinya butuh waktu lebih singkat daripada menjelaskannya di rapat. Setelah beberapa kali, pertanyaan “lalu kenapa?” akan muncul sendiri sebelum kamu mulai mengetik, bahkan kadang sebelum kamu mulai mengerjakan.') +
        p('Itu keuntungan yang tidak terduga dari urusan menulis laporan.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w33-04-atasan-cuma-peduli-fitur-baru',
    title: 'Benarkah Atasan Hanya Peduli Fitur Baru?',
    excerpt: 'Keyakinan ini terasa terbukti di setiap rapat. Lihat dari sisi orang yang harus mempertanggungjawabkan waktu tim, dan pertanyaannya terdengar berbeda.',
    tags: ['Utang teknis', 'Kerja tim'],
    lead: 'Kalau setiap obrolan berujung pada “kapan rilis?”, mudah sekali menyimpulkan bahwa kualitas tidak ada harganya di mata mereka. Kesimpulan itu layak diperiksa sebelum dipercaya.',
    sections: [
      { id: 'terasa', title: 'Kenapa rasanya selalu terbukti', body:
        p('Ambil contoh koperasi simpan pinjam yang punya aplikasi anggota. Setiap pertemuan membahas menu baru: pengajuan daring, pengingat angsuran, kartu digital. Tidak pernah ada agenda berjudul “kode yang perlu dibenahi”.',
          'Dari kursimu, buktinya tampak lengkap. Orang menanyakan fitur, memuji fitur, dan mengeluh ketika fitur terlambat. Pembenahan hanya disebut ketika sesuatu sudah telanjur roboh.',
          'Yang luput adalah satu fakta sederhana: orang hanya bisa menanyakan hal yang mereka tahu ada. Tidak seorang pun di ruangan itu pernah diberi tahu bahwa perhitungan bunga tersimpan di empat tempat berbeda. Diam mereka berasal dari ketidaktahuan, dan kamu membacanya sebagai ketidakpedulian.') },
      { id: 'sisi', title: 'Rantai pertanyaan di atas atasanmu', body:
        p('Manajer koperasi itu juga punya orang yang bertanya kepadanya. Pengurus ingin tahu untuk apa anggaran teknologi dipakai, dan pengurus harus menjawab anggota di rapat tahunan. “Fitur barunya mana?” sering kali adalah pertanyaan yang sama, diteruskan ke bawah.') +
        dots('Seberapa mudah suatu hasil ditunjukkan', 'Titik ini gambaran untuk membandingkan, tanpa pengukuran.',
          ['Menu baru', 5, 'Tinggal buka aplikasinya.'],
          ['Halaman lebih cepat', 4, 'Terasa saat dicoba di depan orang.'],
          ['Salah hitung berhenti', 2, 'Perlu catatan sebelum dan sesudahnya.'],
          ['Risiko berkurang', 1, 'Tidak terlihat sama sekali kecuali diceritakan.']) +
        p('Fitur menang karena bisa ditunjuk dengan jari. Dua baris terbawah sama bernilainya, hanya butuh seseorang yang membuatnya bisa ditunjuk. Orang yang mampu melakukannya adalah yang tahu isinya, jadi tugas itu jatuh kepadamu.') +
        p('Perhatikan apa yang terjadi kalau rantai itu putus di tengah. Pengurus bertanya, manajer tidak punya jawaban, dan ia menjawab sebisanya: “Tim sedang merapikan sesuatu.” Bagi pengurus itu terdengar seperti tim tanpa arah. Pada rapat berikutnya manajer datang kepadamu dengan pertanyaan yang lebih tajam, dan kamu mengira ia berubah menjadi galak.') },
      { id: 'harga', title: 'Harga dari mempercayainya', body:
        p('Keyakinan bahwa mereka tidak peduli mengubah caramu bertindak. Kamu berhenti melapor, karena apa gunanya. Lalu kamu mulai mengerjakan pembenahan diam-diam dan menyelipkannya di taksiran fitur lain.') +
        receipt('Biaya bekerja diam-diam', 'Tidak ada satu pun yang muncul di hari pertama.', 'kepercayaan yang harus dibangun ulang',
          ['Taksiran yang tampak mengada-ada', 'fitur kecil terlihat lamban'],
          ['Kerusakan akibat pembenahan', 'tidak ada yang tahu sebabnya'],
          ['Risiko yang tidak dilaporkan', 'ditanggung sendirian'],
          ['Hasil yang bagus', 'tidak dikenali siapa pun']) +
        p('Lingkarannya lalu menutup sendiri. Karena tidak pernah mendengar soal risiko, atasan makin yakin bahwa semuanya baik, dan pertanyaannya makin hanya tentang fitur.') },
      { id: 'ganti', title: 'Keyakinan pengganti yang lebih berguna', body:
        p('Coba pegang yang ini: ' + b('atasan peduli pada akibat, dan fitur adalah akibat yang paling mudah mereka lihat.') + ' Anggota yang ditagih dua kali juga akibat. Petugas yang lembur menghitung ulang bunga juga akibat. Begitu dibicarakan dalam bentuk itu, pembenahan masuk ke daftar yang sama dengan fitur.',
          'Mulailah kecil. Di laporan berikutnya, tambahkan satu baris berjudul “risiko yang berkurang” atau “risiko yang kami lihat”. Isinya satu kalimat, tanpa permintaan apa-apa. Tujuannya membiasakan orang mendengar kabar semacam ini sebelum kamu perlu meminta waktu.',
          'Kamu juga bisa membalik pertanyaannya: “Kalau pengurus bertanya soal bulan ini, bagian mana yang paling ingin Bapak atau Ibu bisa jawab?” Jawabannya memberi tahu bahan apa yang ia butuhkan darimu.') +
        p('Pilih satu contoh yang mudah dibayangkan untuk memulai. “Bunga dihitung di empat tempat” masih abstrak. “Kalau bunga berubah dan satu tempat terlewat, anggota menerima dua angka berbeda” langsung menimbulkan pertanyaan yang tepat.') },
      { id: 'benar', title: 'Kapan mitos ini ada benarnya', body:
        p('Ada atasan yang sudah diberi tahu dengan jelas, sudah melihat kejadian dan angkanya, dan tetap memilih fitur setiap kali. Kadang ia punya alasan yang belum kamu dengar, misalnya kontrak dengan tanggal yang tidak bisa digeser. Tanyakan itu dulu.',
          'Kalau alasannya memang tidak ada, catat keputusannya secara tertulis: risikonya apa, siapa yang memutuskan, kapan akan ditinjau lagi. Catatan itu melindungi semua pihak ketika kejadiannya datang. Bila pola itu berlangsung lama dan kamu terus yang membereskan akibatnya di malam hari, persoalannya sudah bergeser dari cara menjelaskan ke cara tempat itu bekerja, dan itu bahan pertimbangan yang berbeda.') },
      { id: 'periksa', title: 'Pertanyaan untuk memeriksa diri', body:
        p('Sebelum memutuskan bahwa mereka tidak peduli, jawab satu hal: kapan terakhir kali kamu menyampaikan satu risiko, dengan satu kejadian nyata, dalam kalimat yang bisa mereka ulangi? Kalau jawabannya belum pernah, kamu belum punya bukti tentang sikap mereka. Yang kamu punya baru dugaan, dan dugaan itu murah untuk diuji.') +
        p('Mulailah dari satu risiko yang paling kamu yakini, lalu lihat pertanyaan apa yang kembali kepadamu.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w33-05-tulis-ulang-tiga-baris-laporan',
    title: 'Menulis Ulang Tiga Baris Laporan dengan Pola “Supaya”',
    excerpt: 'Latihan dua puluh menit untuk mengubah baris penuh istilah menjadi kalimat yang bisa diperiksa orang lain, dengan contoh lengkap dari aplikasi sekolah.',
    tags: ['Menulis', 'Latihan'],
    lead: 'Kamu tidak perlu gaya menulis baru. Yang diperlukan hanya laporan terakhirmu, penanda warna, dan satu kata penghubung.',
    sections: [
      { id: 'siap', title: 'Bahan dan aturan mainnya', body:
        p('Buka laporan kerja terakhir yang sudah kamu kirim. Pakai yang sungguhan, sebab di situlah kebiasaanmu terlihat. Pilih tiga baris saja, terutama yang memakan waktu paling lama. Sediakan sekitar dua puluh menit.',
          'Satu aturan mengikat seluruh latihan: kalimat baru harus benar. Kalau versi yang enak dibaca ternyata melebihkan, versi lama yang membosankan tetap menang.',
          'Kita akan memakai contoh aplikasi rapor sebuah sekolah. Tiga barisnya: “migrasi tabel nilai”, “refactor validasi form”, dan “upgrade dependensi”.') +
        p('Hasilnya boleh langsung dipakai untuk laporan berikutnya.') },
      { id: 'tandai', title: 'Langkah 1: tandai kata milik programmer', body:
        p('Beri warna pada setiap kata yang tidak akan dipahami wali kelas atau staf tata usaha. Jangan menilai dulu, tandai saja. Pada contoh ini hampir semuanya berwarna: migrasi, tabel, refactor, validasi, form, upgrade, dependensi.',
          'Baris yang seluruhnya berwarna adalah calon terbaik untuk ditulis ulang. Kalau hanya satu kata yang berwarna, sering kali cukup kata itu yang diganti.') +
        p('Mintalah bantuan kalau ragu. Kata seperti “server”, “bug”, atau “deploy” terasa umum karena kamu mendengarnya setiap hari. Kirim barismu ke satu guru yang kamu kenal dan tanyakan kata mana yang ia lewati saat membaca. Kata yang dilewati lebih berbahaya daripada kata yang ditanyakan, sebab tidak ada yang memberitahumu bahwa ia tidak dipahami.') },
      { id: 'pola', title: 'Langkah 2: isi polanya', body:
        p('Untuk tiap baris, lengkapi kalimat ini: ' + b('“supaya [siapa atau apa] tidak lagi [kejadian yang mengganggu]”') + '. Dua tempat kosong itu punya tugas masing-masing. Yang pertama memaksamu menyebut orang atau pekerjaan, yang kedua memaksamu menyebut kejadian.') +
        vs('Tiga baris rapor', 'Sebelum', 'Sesudah',
          ['Migrasi tabel nilai', 'Supaya cetak rapor tidak lagi macet saat semua kelas mencetak bersamaan'],
          ['Refactor validasi form', 'Supaya guru tidak lagi kehilangan isian ketika satu kolom salah'],
          ['Upgrade dependensi', 'Supaya aplikasi tetap mendapat perbaikan keamanan']) +
        p('Baris ketiga tidak memakai “tidak lagi”, dan itu disengaja. Belum pernah ada kejadian yang mengganggu, jadi memaksakan pola akan menghasilkan karangan. Untuk pekerjaan pencegahan, pakai bentuk “supaya tetap...”.') +
        p('Hindari mengisi tempat pertama dengan “sistem”. “Supaya sistem tidak lagi lambat” belum menyebut siapa pun. Ganti dengan orang yang menunggu: wali kelas yang mencetak rapor, orang tua yang membuka nilai dari ponsel, atau staf yang memasukkan data siswa pindahan.') },
      { id: 'buktikan', title: 'Langkah 3: periksa kebenarannya', body:
        p('Kalimat baru lebih mudah dipahami, artinya juga lebih mudah ditagih. Sebelum memakainya, tanyakan tiga hal pada setiap baris.') +
        table(['Pertanyaan', 'Contoh temuan', 'Akibatnya pada kalimat'],
          ['Apakah kejadiannya pernah ada?', 'Ada tiga laporan macet akhir semester lalu', 'Boleh dipakai'],
          ['Apakah pekerjaan ini menghentikannya?', 'Baru diuji untuk sepuluh kelas', 'Tambahkan “diuji untuk sepuluh kelas”'],
          ['Apakah sudah sampai ke pengguna?', 'Masih di server uji', 'Ganti menjadi “mulai Senin”']) +
        p('Angka dan temuannya contoh. Perhatikan bahwa pemeriksaan membuat kalimatmu sedikit lebih panjang dan jauh lebih aman. “Cetak rapor tidak lagi macet” berubah menjadi “cetak rapor sudah lancar untuk sepuluh kelas sekaligus, uji penuh hari Kamis”.') },
      { id: 'susun', title: 'Langkah 4: susun dan uji baca', body:
        p('Sekarang gabungkan. Hasil akhirnya bisa seperti ini:') +
        quote('“1. Cetak rapor sudah lancar untuk sepuluh kelas sekaligus; uji penuh hari Kamis. 2. Isian guru tidak lagi hilang ketika satu kolom salah. 3. Pustaka diperbarui supaya aplikasi tetap mendapat perbaikan keamanan. Pengguna tidak akan melihat perbedaan.”') +
        p('Bacakan kepada satu orang di luar tim, lalu minta ia menyebutkan apa yang berubah. Kalau ia menjawab dengan kejadian (“oh, guru tidak perlu mengetik ulang”), barismu berhasil. Kalau ia mengulang kata-katamu persis sambil ragu, masih ada istilah yang belum terbongkar.',
          'Istilah aslinya tidak perlu dibuang. Simpan di tiket atau dalam kurung untuk rekan setim, sehingga mereka tetap bisa melacak pekerjaannya.') },
      { id: 'mandek', title: 'Kalau kalimat “supaya” tidak keluar', body:
        p('Ini hasil yang paling berharga dari latihan ini. Coba tiga jalan sebelum menyerah: tanyakan kepada orang yang membuat tiketnya, cari keluhan yang memicunya, atau lihat pekerjaan apa yang menunggu di belakangnya. Kalau ketiganya kosong, tulis apa adanya: “perapian, belum ada dampak ke pengguna.” Lalu batasi waktunya.') +
        checks('Siap dikirim kalau',
          'Setiap baris menyebut siapa atau apa yang terpengaruh.', 'Tidak ada klaim yang belum kuperiksa.', 'Yang belum selesai ditulis terang.', 'Satu orang di luar tim bisa mengulang isinya.') +
        p('Baris yang mandek juga boleh dibawa ke rekan yang lebih lama bekerja di sana. Sering kali alasannya pernah ada, lalu hilang ketika tiketnya disalin berkali-kali. Kalau rekanmu pun tidak tahu, kalian baru saja menemukan pekerjaan yang layak ditanyakan ulang sebelum dilanjutkan.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w33-06-pekerjaan-yang-tidak-kelihatan',
    title: 'Pekerjaan Beratmu yang Tidak Pernah Disebut di Rapat',
    excerpt: 'Lima pertanyaan untuk meninjau pekerjaan yang menguras tenaga tetapi tidak meninggalkan jejak, dan apa arti setiap jawabannya bagi langkahmu berikutnya.',
    tags: ['Refleksi', 'Karier'],
    lead: 'Petugas kebersihan hotel punya nasib serupa: kamar yang rapi tidak pernah dibicarakan tamu. Baru ketika satu handuk tertinggal, semua orang ingat bahwa ada yang bekerja di sana.',
    sections: [
      { id: 'ingat', title: 'Ambil satu pekerjaan, yang spesifik', body:
        p('Pilih satu pekerjaan dari beberapa bulan terakhir yang membuatmu lelah dan tidak menghasilkan apa pun untuk ditunjukkan. Mungkin memindahkan data lama, membereskan proses rilis, atau mengejar kesalahan yang muncul sekali dalam sepekan.',
          'Tulis namanya di kertas, lalu jawab pertanyaan berikut tentang pekerjaan itu saja. Kalau kamu menjawab secara umum, hasilnya akan berupa keluhan umum juga, dan keluhan umum sulit ditindaklanjuti.') },
      { id: 'siapa', title: 'Pertanyaan 1: siapa yang hidupnya berubah?', body:
        p('Sebutkan orangnya. Petugas resepsionis, bagian keuangan, rekan yang biasanya berjaga malam, atau dirimu sendiri.') +
        ul('Kalau kamu bisa menyebut orang di luar tim, kamu punya cerita yang tinggal disampaikan. Mungkin ia sudah merasakan perubahannya tanpa tahu dari mana asalnya.',
          'Kalau yang terbantu hanya tim, itu tetap manfaat. Ukur dengan bahasa waktu: pekerjaan apa yang sekarang lebih cepat?',
          'Kalau kamu hanya bisa menjawab “kodenya jadi lebih bagus”, tahan dulu penilaianmu dan lanjut ke pertanyaan berikutnya.') +
        p('Kalau kamu bingung memilih, bayangkan pekerjaan itu dibatalkan dan semuanya kembali seperti semula. Siapa yang pertama kali akan mengirim pesan kepadamu? Orang itulah jawabannya. Kalau tidak ada yang mengirim pesan selama berbulan-bulan, catat juga hal itu. Untuk pekerjaan pencegahan, seperti cadangan data, kesunyian memang wajar, dan orang yang terbantu adalah mereka yang akan kena seandainya musibah datang.') },
      { id: 'jawab', title: 'Pertanyaan 2: apa yang kamu ucapkan waktu ditanya?', body:
        p('Ingat kembali kalimat persisnya. Banyak orang mengecilkan pekerjaannya sendiri tanpa sadar: “cuma beres-beres”, “tidak ada yang menarik”, “masih yang kemarin”. Kalimat semacam itu menutup percakapan sebelum orang sempat bertanya.') +
        table(['Yang kamu ucapkan', 'Yang mungkin ada di baliknya'],
          ['“Cuma beres-beres.”', 'Kamu takut terdengar menyombongkan hal kecil.'],
          ['“Panjang kalau dijelaskan.”', 'Kamu belum menemukan kalimat pendeknya.'],
          ['“Masih yang kemarin.”', 'Pekerjaannya terlalu besar untuk satu laporan.'],
          ['“Itu urusan teknis.”', 'Kamu lelah menjelaskan dan tidak didengar.']) +
        p('Tidak ada baris yang memalukan. Masing-masing hanya menunjuk ke perbaikan yang berbeda: keberanian menyebut, latihan meringkas, memecah pekerjaan, atau mencari pendengar lain.') },
      { id: 'awal', title: 'Pertanyaan 3: siapa yang tahu sejak awal?', body:
        p('Kalau jawabannya “tidak ada”, sebagian dari rasa tidak dihargai itu berasal dari sana. Orang sulit menghargai hasil dari pekerjaan yang keberadaannya baru mereka dengar setelah selesai.',
          'Kalau ada yang tahu, tanyakan apakah ia tahu alasannya atau hanya judulnya. Atasan yang mengetahui “sedang migrasi” tidak otomatis tahu bahwa tanpa migrasi itu pemesanan kamar bisa berhenti pada akhir tahun.') +
        p('Ada kalanya kamu memang sengaja tidak memberi tahu karena menduga akan dilarang. Kalau begitu, pertanyaannya bergeser: apa yang kamu khawatirkan dari jawaban “jangan dulu”? Mungkin kekhawatiran itu beralasan, dan mungkin juga satu percakapan pendek sudah cukup untuk mendapat waktu yang lebih lega daripada waktu yang kamu curi-curi.') },
      { id: 'ulang', title: 'Pertanyaan 4: satu kalimat mana yang akan kamu ganti?', body:
        p('Bayangkan rapat yang sama diulang besok, dan kamu hanya boleh mengganti satu kalimat. Tulis kalimat barunya sekarang, dengan kata yang memang biasa kamu ucapkan. Hindari kalimat yang terdengar seperti brosur.') +
        quote('Misalnya, “Masih memindahkan data” diganti menjadi “Bulan ini saya memindahkan data tamu, supaya resepsionis tidak perlu lagi mencari di dua layar. Sudah separuh, dan belum terasa sampai semuanya pindah.”') +
        p('Kalimat pengganti ini mungkin tidak mengubah keputusan apa pun. Ia mengubah apa yang diingat orang ketika namamu disebut, dan pengaruh itu menumpuk pelan-pelan.') },
      { id: 'pantas', title: 'Pertanyaan 5: apakah pekerjaannya memang perlu?', body:
        p('Ini yang paling berat. Dengan tahu hasilnya sekarang, apakah kamu akan mengerjakannya lagi? Kalau ya, simpan alasannya, karena pekerjaan serupa pasti datang lagi. Kalau tidak, kamu punya pelajaran tentang cara memilih, dan itu lebih murah dipelajari dari satu pekerjaan daripada dari satu tahun.',
          'Jawaban “sebagian” juga umum. Barangkali tiga hari pertama menyelesaikan masalahnya, dan tujuh hari sisanya hanya mengejar kerapian. Garis di antara dua bagian itu patut kamu kenali, sebab lain kali kamu bisa berhenti tepat di sana.') +
        p('Tulis di mana garis itu berada, dalam satu kalimat, supaya penilaianmu hari ini tidak hilang ketika pekerjaan serupa datang dengan nama lain dan rasa penasaran yang sama.') },
      { id: 'langkah', title: 'Satu langkah dari sini', body:
        p('Mulai hari ini, simpan catatan kecil berisi dua kolom: pekerjaan yang tidak kelihatan, dan siapa yang terbantu. Isi satu baris setiap kali selesai, selagi ingatannya masih segar. Kamu tidak perlu mengumumkannya setiap saat. Ketika tiba waktunya melapor, dinilai, atau meminta waktu, bahannya sudah ada dan kamu tidak perlu menggali ingatan sambil gugup.',
          'Kalau ada rekan yang mengerjakan hal serupa, sebutkan namanya di rapat berikutnya bersama hasilnya. Orang yang pekerjaannya tersembunyi jarang meminta itu, dan biasanya mengingatnya lama.') },
    ],
  },
];
