import { p, ul, b, h3, table, fig, node, arr, row, story, stack, vs, checks, chat, range, dots, quote, anatomy, hub } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w12-31-rencana-pekan-pertama-setelah-rilis',
    title: 'Rencana Pekan Pertama, Ditulis Sebelum Tombol Ditekan',
    excerpt: 'Pekan pertama setelah rilis penuh godaan. Empat baris yang ditulis selagi tenang membantumu tahu apa yang dilihat, apa yang dikerjakan, dan apa yang ditahan.',
    tags: ['Rilis', 'Perencanaan'],
    lead: 'Hampir semua tim punya rencana menuju hari rilis. Buka rencana itu dan cari baris untuk hari sesudahnya. Sering kali halamannya kosong.',
    sections: [
      { id: 'kosong', title: 'Halaman yang kosong', body:
        p('Aplikasi pemesanan lapangan futsal milikmu akan rilis hari Rabu. Papan tugasnya rapi sampai hari itu: uji pembayaran, unggah gambar, kirim pengumuman. Setelah Rabu tidak ada apa-apa.',
          'Kekosongan itu akan terisi sendiri. Kamis pagi seseorang minta diskon untuk mahasiswa. Siangnya ada yang mengusulkan turnamen. Malamnya kamu membandingkan jumlah pendaftar dengan aplikasi lain. Pada hari Minggu kamu sudah sangat sibuk dan tidak bisa menyebut satu pun hal yang lebih baik daripada hari Rabu.',
          'Rencana pekan pertama melindungimu dari dirimu sendiri dalam keadaan bersemangat, cemas, dan kurang tidur. Karena itu ia harus ditulis sebelumnya.') },
      { id: 'empat', title: 'Empat baris', body:
        stack('Rencana pekan pertama', 'Baris terbawah menahan yang lain. Tanpa ruang kosong, tiga baris di atasnya tidak sempat dijalankan.',
          { name: 'Satu angka, beserta harapan', does: '15 dari 50 pemesan memesan lagi dalam 14 hari.', without: 'hasil apa pun bisa terasa bagus atau buruk.' },
          { name: 'Satu jam untuk melihatnya', does: 'Pukul sembilan, lalu dasbor ditutup.', without: 'seharian habis menonton.' },
          { name: 'Satu masukan yang dikerjakan', does: 'Dari orang yang sudah memesan lapangan.', without: 'yang paling keras yang menang.' },
          { name: 'Tidak ada fitur besar', does: 'Tujuh hari menahan ide baru.', without: 'masalah lama tertimbun yang baru.' }) +
        p('Angka di atas hanya contoh. Yang penting, setiap baris bisa dilanggar dengan jelas. “Fokus pada pengguna” tidak bisa dilanggar siapa pun, jadi ia juga tidak menolong siapa pun.',
          'Baris terakhir biasanya paling diperdebatkan. Bukankah momentum harus dimanfaatkan? Pertimbangkan bahwa orang yang datang karena keramaian sedang mencoba apa yang sudah ada. Turnamen tidak menolong orang yang gagal membayar uang muka.') +
        p('Supaya baris itu tidak terasa seperti larangan, sediakan tempat untuk ide yang ditahan. Satu catatan bernama “setelah hari ketujuh” sudah cukup. Tulis usulannya, siapa yang mengusulkan, dan masalah apa yang ingin diselesaikan. Banyak ide terlihat berbeda setelah tidur beberapa malam. Sebagian tetap bagus, dan sekarang kamu punya masukan sungguhan untuk membandingkannya.') },
      { id: 'jam', title: 'Jam-jam pertama punya aturan lain', body:
        p('Ada saat ketika menatap layar memang tugasmu. Beberapa jam setelah rilis, awasi hal yang bisa merugikan orang secara langsung. Untuk aplikasi futsal, itu berarti pembayaran yang gagal, aplikasi yang tertutup sendiri, dan satu lapangan yang terjual ke dua tim.') +
        table(['Kapan', 'Yang dilihat', 'Yang boleh menunggu'],
          ['Jam 0 sampai 4', 'Kerusakan, pembayaran, pesanan ganda', 'Jumlah unduhan'],
          ['Hari 1', 'Pesan yang masuk, peringatan otomatis', 'Usulan fitur'],
          ['Hari 2 sampai 6', 'Satu masukan yang dipilih', 'Perbandingan dengan aplikasi lain'],
          ['Hari 7', 'Angka terhadap harapan', 'Kesimpulan besar']) +
        p('Perhatikan bahwa angka 14 hari belum matang pada hari ketujuh. Kamu baru melihat arah awalnya. Tulis tanggal pemeriksaan kedua supaya kamu tidak memvonis terlalu cepat.') },
      { id: 'sepuluh', title: 'Kalau penggunamu baru sepuluh', body:
        p('Persentase dari sepuluh orang nyaris tidak berarti. Satu orang yang sedang cedera lutut sudah menggeser hasilmu sepuluh persen. Lupakan grafiknya dan telepon mereka satu per satu.',
          'Tanyakan hal yang sudah terjadi: “Terakhir kali main, pesannya lewat mana?” Jawaban seperti “lewat WhatsApp penjaganya, soalnya sudah kenal” lebih berharga daripada kurva apa pun pada tahap ini. Sepuluh percakapan selesai dalam dua hari, dan kamu akan mengenali suara orang di balik angkamu.') },
      { id: 'kalimat', title: 'Kalimat yang menjadi porosnya', body:
        p('Seluruh rencana ini bergantung pada satu kalimat yang harus kamu isi sendiri:') +
        quote('“Orang ini berhasil kalau ia ' + b('memesan lapangan') + ' lagi dalam ' + b('14') + ' hari.”') +
        p('Isian pertama memaksa kamu menyebut tindakan nyata. Isian kedua memaksa kamu memikirkan irama hidup mereka. Banyak tim futsal bermain seminggu atau dua minggu sekali, sehingga batas tiga hari akan membuat semua orang terlihat gagal.',
          'Kalau dua orang di timmu mengisi kalimat ini secara terpisah dan jawabannya berbeda, bagus. Lebih baik perbedaan itu keluar sekarang daripada muncul sebagai debat tentang grafik pada hari keempat.') },
      { id: 'tempel', title: 'Tempel di tempat yang dilihat orang lain', body:
        p('Rencana di dalam laptop mudah direvisi diam-diam pada pukul sebelas malam. Rencana di pintu kulkas atau di grup tim punya saksi. Saksi tidak perlu galak. Cukup ada seseorang yang bertanya, “Bukannya kamu bilang dasbornya ditutup?”',
          'Rencana ini boleh berubah kalau kenyataan memberi alasan kuat, misalnya data yang hilang atau pembayaran yang macet. Tulis perubahannya beserta sebabnya. Setelah hari ketujuh, simpan lembar itu. Untuk rilis berikutnya kamu akan mulai dari catatan tentang kebiasaanmu sendiri, dan itu jauh lebih berguna daripada halaman kosong.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w12-32-ada-yang-menambah-satu-baris',
    title: 'Ada yang Menambahkan Satu Baris di Rencanamu',
    excerpt: 'Rencanamu terlihat lengkap sampai seseorang di luar tim menulis satu kalimat sederhana di bawahnya. Kenapa baris itu mengena, dan apa yang dilakukan setelahnya.',
    tags: ['Perencanaan', 'Pengguna'],
    lead: 'Kamu tertawa saat membacanya. Dua detik kemudian tawamu berhenti, karena kamu mencoba mengingat kapan terakhir kali melakukannya dan tidak menemukan jawabannya.',
    sections: [
      { id: 'pulpen', title: 'Tulisan tangan orang lain', body:
        p('Kamu menempelkan rencana setelah rilis di dinding ruang tengah. Aplikasinya membantu orang tua membacakan cerita untuk anak sebelum tidur. Isinya rapi, diketik, dicetak: satu angka, jam melihat dasbor, satu masukan, tidak ada fitur baru.',
          'Paginya ada tambahan dengan pulpen biru. Tulisan orang rumah: “bacakan satu cerita ke anakmu pakai aplikasinya.”') +
        checks('Rencana di dinding',
          'Lihat satu angka: keluarga yang membaca lagi dalam tujuh hari.',
          'Buka dasbor pukul sembilan saja.',
          'Kerjakan satu masukan dari orang tua yang sudah membaca.',
          'Tidak ada fitur besar sampai Senin.',
          'Bacakan satu cerita ke anakmu pakai aplikasinya.') },
      { id: 'mengena', title: 'Kenapa baris itu mengena', body:
        p('Empat baris pertama memosisikanmu sebagai orang yang mengamati. Kamu melihat, memilih, menahan. Baris kelima memintamu duduk di tepi kasur, lampu redup, dengan anak yang bertanya kenapa kelincinya sedih.',
          'Selama berbulan-bulan kamu membuka aplikasi itu ratusan kali. Kamu menguji tombol, memeriksa gambar, melompati halaman supaya cepat sampai ke bagian yang sedang dikerjakan. Kamu mungkin hafal setiap ceritanya tanpa pernah membacakan satu pun sampai selesai.',
          'Orang yang menulis baris itu tidak tahu soal metrik. Justru karena itu ia melihat lubangnya. Ia menilai aplikasimu dengan satu pertanyaan yang wajar bagi siapa pun: sudah dipakai belum?') +
        p('Ada kemungkinan lain yang agak tidak nyaman. Kamu mungkin sudah tahu bahwa ada yang kurang enak, dan menghindari memakainya supaya tidak perlu melihatnya. Selama kamu hanya menguji potongan-potongan, setiap potongan tampak baik. Baru ketika satu cerita dibacakan dari awal sampai akhir, jeda dan gangguan kecilnya terasa menumpuk.') },
      { id: 'tanda', title: 'Tanda kamu sudah lama tidak memakainya', body:
        ul('Kamu selalu masuk dengan akun uji yang isinya tidak pernah berubah.',
          'Kamu tahu cara menghindari bagian yang mengganggu, dan sudah lupa bahwa itu mengganggu.',
          'Kamu bisa menjelaskan alur pendaftaran, tetapi tidak ingat rasanya mendaftar.',
          'Kamu memakai produk lain atau cara manual untuk kebutuhan yang sama.') +
        p('Tanda terakhir paling jujur. Kalau malam ini kamu tetap mengambil buku kertas untuk anakmu, ada alasan di balik pilihan itu. Mungkin cahaya layarnya terlalu terang. Mungkin tanganmu tidak leluasa membalik halaman sambil memeluk anak. Alasanmu kemungkinan juga dimiliki orang tua lain.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        p('Jangan langsung membalas dengan “iya, nanti”. Baris itu mudah disetujui dan mudah dilupakan. Lakukan ini selagi masih terasa:') +
        story('Dari tertawa ke terjadwal', 'Contoh urutan. Memakainya sendiri tetap dilakukan nanti malam, di waktu yang sebenarnya.',
          { at: 'Menit 0', title: 'Tanya penulisnya', text: '“Kenapa kamu menulis ini?” Dengarkan sampai habis.' },
          { at: 'Menit 3', title: 'Pilih waktu asli', text: 'Malam ini, jam tidur anak. Jangan jam kerja.' },
          { at: 'Menit 5', title: 'Siapkan akun baru', text: 'Tanpa data uji, tanpa jalan pintas.' },
          { at: 'Menit 8', title: 'Tentukan akhirnya', text: 'Satu cerita sampai selesai, apa pun yang terjadi.', mood: 'up' },
          { at: 'Menit 10', title: 'Siapkan kertas', text: 'Dicatat setelah anak tidur, tidak di tengah cerita.', mood: 'up' }) +
        p('Kalau penulisnya mau, ajak ia ikut. Orang yang berani menambahkan baris biasanya juga berani bilang, “Itu tombolnya di mana?”') },
      { id: 'batas', title: 'Kamu tetap satu orang', body:
        p('Memakai produk sendiri punya batas. Kamu tahu terlalu banyak, dan anakmu bukan semua anak. Kalau kamu menemukan aplikasi itu menyenangkan, jangan jadikan itu bukti bahwa orang lain juga merasakannya. Temuan yang paling bisa dipercaya dari latihan ini adalah hambatan yang kamu alami meskipun kamu yang membuatnya.',
          'Ada juga produk yang memang tidak bisa kamu pakai sendiri. Pembuat aplikasi untuk perawat ruang gawat darurat tidak bisa pura-pura menjadi perawat. Untuk itu, ganti barisnya menjadi “dampingi satu orang selama satu giliran kerja”, dengan izin yang benar.') +
        p('Karena itu perlakukan hasilnya sebagai daftar pertanyaan. “Aku kesulitan membalik halaman dengan satu tangan” menjadi “apakah orang tua lain juga begitu?”. Dari sana kamu bisa mengamati satu atau dua keluarga lain sebelum mengubah apa pun yang besar.') },
      { id: 'undang', title: 'Sisakan ruang untuk pulpen', body:
        p('Baris kelima ada karena rencana itu ditempel di tempat yang dilihat orang lain, dan karena masih ada ruang kosong di bawahnya. Dua hal kecil itu bisa kamu sengaja. Tempel rencanamu, tinggalkan beberapa baris, dan letakkan pulpen di dekatnya.',
          'Lalu tahan keinginan membela diri kalau ada yang menulis sesuatu yang terasa terlalu sederhana. Orang di luar pekerjaanmu jarang memberi solusi teknis. Yang mereka berikan adalah pertanyaan yang sudah lama berhenti kamu ajukan. Malam ini jawab satu saja, sambil membacakan cerita tentang kelinci.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w12-33-tulis-harapan-sebelum-melihat-hasil',
    title: 'Tulis Harapanmu Sebelum Melihat Hasilnya',
    excerpt: 'Angka yang sama bisa terasa bagus atau buruk tergantung suasana hati. Menulis tebakan lebih dulu memberimu garis pembanding, meskipun tebakannya meleset.',
    tags: ['Metrik', 'Cara berpikir'],
    lead: 'Sembilan dari seratus. Baca angka itu setelah tidur nyenyak, lalu bayangkan membacanya pukul satu malam. Angkanya tidak berubah. Kamu yang berubah.',
    sections: [
      { id: 'karet', title: 'Angka tanpa garis itu karet', body:
        p('Aplikasi bank sampah di kampungmu sudah berjalan sepekan. Warga menimbang botol dan kardus, saldonya tercatat. Dari seratus pendaftar, sembilan menyetor untuk kedua kalinya.',
          'Seorang pengurus berkata, “Lumayan, baru juga seminggu.” Pengurus lain berkata, “Cuma sembilan?” Keduanya melihat angka yang sama, dan keduanya bisa bertahan pada pendapatnya sampai rapat bubar. Tidak ada yang keliru berhitung. Mereka hanya tidak punya sesuatu untuk dibandingkan.',
          'Sekarang bayangkan sebelum rilis kalian pernah menulis: “Kami menduga dua puluh orang menyetor lagi dalam tujuh hari.” Percakapannya langsung berpindah. Kenapa kita mengira dua puluh? Apa yang berbeda dari bayangan kita?') },
      { id: 'kenapa', title: 'Kenapa harus ditulis lebih dulu', body:
        p('Ingatan manusia ramah kepada pemiliknya. Setelah hasil keluar, kita mudah merasa sudah menduganya sejak awal. Harapan yang hanya ada di kepala akan bergeser pelan-pelan mendekati kenyataan, lalu tidak ada yang tersisa untuk dipelajari.',
          'Tulisan bertanggal tidak ikut bergeser. Ia juga menahan kebiasaan lain: mencari angka yang kebetulan bagus setelah yang pertama mengecewakan. Kalau setoran kedua rendah, tiba-tiba jumlah pendaftar yang dibanggakan. Harapan tertulis mengingatkan angka mana yang dulu kamu sebut penting.') +
        range('Harapan dan kenyataan', 'Contoh. Rentang membuat tebakan lebih jujur daripada satu angka.', 'dari 100 orang', 40,
          { name: 'Yang diharapkan', from: 15, to: 25, note: 'ditulis sebelum rilis' },
          { name: 'Yang terjadi', from: 9, to: 9, note: 'setelah tujuh hari' }) },
      { id: 'susun', title: 'Dari mana tebakannya', body:
        p('Kamu tidak perlu tahu jawabannya. Kamu perlu alasan yang bisa diperiksa. Tebakan “dua puluh” menjadi berguna setelah kamu menuliskan apa yang ada di belakangnya.') +
        anatomy('Satu harapan yang lengkap', 'Kalau hasilnya meleset, kamu tahu bagian mana yang harus dibuka.',
          ['Dua puluh dari seratus pendaftar', 'Angkanya, beserta kelompok yang dihitung.'],
          ['menyetor lagi dalam tujuh hari,', 'Tindakan dan batas waktunya.'],
          ['karena truk pengumpul datang tiap Sabtu.', 'Alasannya. Inilah yang sebenarnya diuji.'],
          ['Di bawah sepuluh, kita datangi warga.', 'Tindakan yang sudah disepakati.']) +
        p('Bagian ketiga paling banyak mengajar. Kalau hasilnya sembilan, kamu tidak perlu menyimpulkan bahwa aplikasinya jelek. Mungkin satu karung baru penuh setelah dua atau tiga minggu, jadi warga memang belum punya bahan untuk disetor. Yang meleset adalah bayanganmu tentang karung.') +
        p('Kalau di timmu ada beberapa orang, minta semuanya menulis tebakan sendiri-sendiri sebelum saling melihat. Selisih di antara tebakan itu sering lebih menarik daripada rata-ratanya.') },
      { id: 'lain', title: 'Cara yang sama di tempat lain', body:
        p('Sebagian peneliti mendaftarkan dugaan dan rencana analisisnya sebelum data dikumpulkan, dengan alasan serupa: supaya mereka tidak menyesuaikan pertanyaan setelah melihat jawabannya.',
          'Guru juga bisa memakainya. Sebelum ujian, tulis nomor mana yang menurutmu paling banyak salah. Kalau ternyata murid jatuh di nomor lain, kamu menemukan bagian pelajaran yang selama ini kamu kira sudah jelas. Nilai rata-rata saja tidak akan memberi tahu hal itu.',
          'Kamu bisa berlatih pada hal kecil. Sebelum kasir menyebut total belanja, tebak dulu. Setelah beberapa kali kamu akan tahu apakah kamu cenderung menebak terlalu rendah, dan barang apa yang selalu lupa kamu hitung.') +
        p('Kesamaannya ada pada urutan: tebakan, alasan, lalu hasil. Kalau urutannya dibalik, kamu tetap mendapat angka, tetapi kehilangan kesempatan untuk terkejut. Rasa terkejut itulah tanda bahwa ada sesuatu tentang dunia yang belum kamu pahami, dan ia hanya muncul kalau sebelumnya kamu berani menebak.') },
      { id: 'patah', title: 'Di mana prinsip ini berhenti menolong', body:
        ul(`${b('Saat harapan berubah menjadi target.')} Kalau orang dihukum karena meleset, mereka akan menulis tebakan rendah supaya aman. Pisahkan tebakan untuk belajar dari janji kepada atasan.`,
          `${b('Saat kamu benar-benar tidak punya pegangan.')} Produk pertama di tempat baru sulit ditebak. Tulis rentang lebar, misalnya 5 sampai 40, dan akui bahwa pekan pertama hanya untuk mencari garis awal.`,
          `${b('Saat hal yang tidak kamu duga justru paling penting.')} Harapan mengarahkan mata. Kalau ternyata banyak warga memakai aplikasi itu untuk menanyakan jadwal truk, jangan abaikan hanya karena tidak ada di lembar tebakan.`) +
        p('Meleset jauh juga tidak memalukan. Jarak antara tebakan dan kenyataan adalah ukuran seberapa baik kamu mengenal orang yang kamu layani, dan jarak itu bisa mengecil dari rilis ke rilis.') },
      { id: 'coba', title: 'Coba pada satu hal pekan ini', body:
        p('Pilih sesuatu yang hasilnya akan keluar beberapa hari lagi: peserta acara, balasan surel, penjualan barang baru. Tulis rentangnya, alasannya, dan tanggal hari ini. Kirim ke satu orang supaya tidak bisa diam-diam diedit.',
          'Saat hasilnya datang, buka tebakan itu sebelum membuka pendapat siapa pun. Pertanyaan pertama yang diajukan cukup satu: bagian mana dari alasanku yang ternyata keliru?') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w12-34-mitos-setelah-rilis-pekerjaan-selesai',
    title: 'Mitos: Setelah Rilis, Pekerjaannya Selesai',
    excerpt: 'Rilis sering ditulis di baris terakhir rencana, padahal di hari itulah orang asing pertama kali memakai karyamu. Kenapa mitos ini menggoda, dan berapa biayanya.',
    tags: ['Rilis', 'Perencanaan'],
    lead: 'Kue sudah dipotong, foto bersama sudah diunggah, dan papan tugas akhirnya kosong. Pada jam yang sama, seseorang yang belum pernah kamu temui sedang kebingungan di layar kedua.',
    sections: [
      { id: 'garis', title: 'Garis akhir yang meyakinkan', body:
        p('Aplikasi tiket museum yang kalian bangun akhirnya terbit. Berbulan-bulan semua percakapan mengarah ke tanggal itu. Wajar kalau tubuhmu membacanya sebagai garis akhir. Tidak banyak pekerjaan yang punya momen sejelas ini: ada tombol, ada tepuk tangan, ada sebelum dan sesudah.',
          'Cara kita menulis rencana ikut menguatkannya. Rilis hampir selalu berada di baris paling bawah. Anggaran habis di sana, orang dipindahkan ke proyek lain keesokan harinya, dan cuti diajukan mulai tanggal itu. Semuanya mengatakan hal yang sama tanpa ada yang mengucapkannya.') +
        p('Mitos ini juga menghibur. Setelah berbulan-bulan menahan lelah, kita butuh percaya bahwa ada titik tempat semuanya boleh berhenti. Kebutuhan itu sah. Yang keliru hanya letak titiknya: ia dipasang tepat di saat orang lain baru mulai.') },
      { id: 'sebenarnya', title: 'Yang sebenarnya baru dimulai', body:
        p('Sebelum rilis, semua orang yang memakai aplikasi itu mengenalmu, atau setidaknya tahu bahwa mereka sedang menguji. Mereka sabar, tahu harus menekan apa, dan memberi kabar kalau macet. Sesudah rilis, datang rombongan sekolah dengan satu guru yang harus membeli empat puluh tiket sementara murid-muridnya berlarian.') +
        fig('Siapa yang memakai aplikasimu', 'Pertanyaan yang bisa dijawab berubah setelah rilis.',
          row(node('Tim sendiri', 'Apakah fungsinya jalan?'), arr('uji'), node('Penguji', 'Apakah bisa dipahami?'), arr('rilis'), node('Orang asing', 'Apakah berguna di hidup mereka?', true))) +
        p('Pertanyaan ketiga adalah alasan aplikasinya dibuat, dan tidak ada cara menjawabnya sebelum tombol itu ditekan. Berhenti di hari rilis berarti mengajukan pertanyaan, lalu meninggalkan ruangan sebelum orang sempat menjawab.') },
      { id: 'biaya', title: 'Biaya mempercayainya', body:
        p('Biaya pertama ditanggung pengguna. Kerusakan kecil yang bisa dibetulkan sejam pada hari kedua menjadi keluhan menahun karena tidak ada yang bertugas.',
          'Biaya kedua ditanggung timmu. Kalau seluruh tenaga dihabiskan sampai hari rilis, orang yang paling mengerti aplikasinya sedang paling lelah tepat ketika pesan pertama masuk. Balasannya pendek, perbaikannya terburu-buru, dan keputusannya buruk.',
          'Biaya ketiga paling sunyi. Tanpa ada yang mendengarkan, kalian tidak pernah tahu dugaan mana yang keliru. Proyek berikutnya akan dibangun di atas dugaan yang sama.') +
        dots('Tenaga yang tersedia dan yang dibutuhkan', 'Gambaran kasar untuk membantu berpikir, tanpa ukuran pasti.',
          ['Pekan sebelum rilis', 5, 'Semua orang bekerja penuh'],
          ['Tenaga di pekan sesudahnya', 1, 'Kalau tidak direncanakan'],
          ['Kebutuhan di pekan sesudahnya', 3, 'Pesan, perbaikan, dan tidur']) },
      { id: 'ganti', title: 'Yang lebih baik dipercaya', body:
        p(b('Rilis adalah separuh jalan pekerjaan yang bisa kamu rencanakan.') + ' Pandangan ini mengubah jadwal secara nyata, dan perubahannya bisa sederhana.') +
        vs('Menulis ulang jadwal', 'Rencana lama', 'Rencana yang menyisakan ruang',
          ['Rilis di hari terakhir proyek', 'Rilis, lalu satu pekan yang dijaga'],
          ['Semua orang pindah tugas besoknya', 'Dua orang tetap sampai hari ketujuh'],
          ['Pesan masuk ke alamat umum', 'Ada satu nama yang membalas'],
          ['“Selesai” saat terbit', '“Selesai” saat satu masukan ditangani']) +
        p('Bagaimana kalau tanggalnya tidak bisa digeser? Kecilkan isinya. Lebih baik merilis pembelian tiket perorangan dan punya tenaga untuk melihatnya dipakai, daripada merilis perorangan, rombongan, dan keanggotaan sekaligus lalu semuanya tertidur.',
          'Masukkan istirahat sebagai baris tersendiri. Tidur cukup setelah rilis adalah syarat supaya balasan pertamamu kepada orang asing itu terdengar manusiawi.') +
        p('Jelaskan juga perubahan ini kepada orang yang memegang jadwal dan anggaran. Gunakan bahasa mereka: satu pekan penjagaan adalah cara termurah untuk mengetahui apakah biaya berbulan-bulan sebelumnya menghasilkan sesuatu. Kalau yang disetujui hanya tiga hari dengan satu orang, ambil. Tiga hari yang dijaga tetap jauh lebih baik daripada alamat email yang tidak dibuka siapa pun.') },
      { id: 'benar', title: 'Kapan mitos ini benar', body:
        p('Ada pekerjaan yang memang selesai saat diserahkan. Halaman undangan untuk satu acara tidak perlu dirawat setelah acaranya lewat. Laporan yang diminta satu kali boleh ditutup setelah diterima. Kalau kamu pekerja lepas dan kontraknya berakhir di hari penyerahan, melanjutkan tanpa bayaran juga tidak bijak.',
          'Untuk keadaan terakhir, tetap ada satu hal yang perlu diserahkan bersama kodenya: siapa yang akan membaca pesan pengguna mulai besok. Tulis namanya di dokumen serah terima. Kalau kolomnya kosong, bicarakan sebelum tanda tangan. Kamu juga bisa menawarkan sepekan pendampingan sebagai bagian terpisah dengan biaya yang jelas.',
          'Selain itu, “selesai” boleh punya tanggal. Kamu tidak harus menjaga setiap rilis selamanya. Tentukan sampai kapan perhatian khusus itu berlangsung, lalu kembalikan ke perawatan biasa. Buka rencana yang sedang kamu jalani dan lihat apa yang tertulis di bawah baris rilis. Kalau belum ada, tambahkan satu nama dan tujuh hari.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w12-35-rencana-tujuh-hari-setelah-rilis',
    title: 'Tujuh Hari Setelah Rilis, Hari demi Hari',
    excerpt: 'Jadwal harian untuk pekan pertama setelah rilis, dikerjakan pada aplikasi langganan katering: apa yang diawasi, dicoba, diperbaiki, dan dihitung di hari ketujuh.',
    tags: ['Rilis', 'Panduan'],
    lead: 'Rencana yang baik memberi setiap hari satu tugas utama. Sisanya boleh kacau, dan biasanya memang kacau. Berikut satu pekan penuh yang bisa kamu sesuaikan.',
    sections: [
      { id: 'sebelum', title: 'Hari 0: sebelum menekan tombol', body:
        p('Contohnya aplikasi langganan katering makan siang. Pelanggan memilih menu harian, membayar, dan kotaknya diantar ke kantor. Sebelum rilis, siapkan satu lembar berisi ini:') +
        quote('Orang ini berhasil kalau ia ' + b('memesan makan siang') + ' lagi dalam ' + b('5 hari kerja') + '.<br>Harapan: 12 dari 40 pelanggan pertama.<br>Dasbor dilihat pukul 09.00.<br>Yang membalas pesan: [nama].<br>Yang boleh menghentikan pesanan: [nama].') +
        p('Baris terakhir khusus untuk usaha yang mengantar barang sungguhan. Kalau dapur kewalahan, harus ada orang yang berhak menutup pemesanan tanpa menunggu rapat.') },
      { id: 'awal', title: 'Hari 1 dan 2: jaga, lalu rasakan', body:
        h3('Hari 1: awasi yang merugikan orang') +
        p('Pasang peringatan untuk aplikasi yang tertutup sendiri dan pembayaran yang gagal. Cocokkan jumlah pesanan di aplikasi dengan jumlah kotak yang keluar dari dapur. Balas semua pesan, walau hanya “kami terima, sedang dicek”. Jangan memperbaiki hal kecil yang bisa menunggu, karena setiap perubahan di hari ini menambah satu kemungkinan sebab baru.') +
        h3('Hari 2: pakai sendiri') +
        p('Pesan satu kotak dengan uangmu, dari kantor sungguhan, pada jam sibuk. Tunggu kurirnya. Kamu mungkin mendapati bahwa kurir menelepon dari lobi dan aplikasimu tidak pernah menanyakan lantai berapa. Catat saja dulu.') +
        p('Bedakan dua catatan di hari ini. Yang pertama hal yang menghentikanmu, misalnya pembayaran yang harus diulang. Yang kedua hal yang hanya mengganggu, misalnya foto menu yang agak gelap. Pembagian sederhana ini akan mempercepat pilihan besok.') },
      { id: 'tengah', title: 'Hari 3 sampai 6: satu hal sampai selesai', body:
        p('Hari ketiga, kumpulkan masukan yang menyebut kejadian. Dalam contoh ini ada tiga: lantai kantor tidak ditanyakan, menu besok baru terlihat pukul sepuluh malam, dan pelanggan tidak bisa melewati satu hari ketika ia cuti.',
          'Pilih satu yang membuat orang berhenti memesan. Melewati satu hari tampak paling kuat, sebab orang yang tidak bisa menjeda mungkin memilih berhenti berlangganan. Hari keempat sampai keenam dipakai untuk mengerjakan, mencoba, merilis, dan memberi kabar. Dua masukan lainnya masuk antrean dengan nama pengirimnya.') +
        story('Pekan pertama dalam satu pandangan', 'Satu tugas utama per hari. Kejadian darurat selalu boleh menyela.',
          { at: 'Hari 1', title: 'Awasi', text: 'Kerusakan, pembayaran, jumlah kotak.' },
          { at: 'Hari 2', title: 'Pakai sendiri', text: 'Pesan, tunggu, terima, catat.' },
          { at: 'Hari 3', title: 'Pilih', text: 'Tiga kejadian, satu yang dikerjakan.' },
          { at: 'Hari 4–6', title: 'Kerjakan', text: 'Jeda langganan satu hari, lalu kabari.', mood: 'up' },
          { at: 'Hari 7', title: 'Hitung', text: 'Bandingkan dengan harapan di hari 0.', mood: 'up' }) +
        p('Kalau sampai hari keenam perbaikannya belum siap, jangan memaksakan rilis malam-malam demi menepati jadwal. Kecilkan dulu. Tombol jeda mungkin belum jadi, tetapi kamu bisa menulis di aplikasi bahwa pelanggan yang cuti cukup mengirim pesan sebelum pukul delapan pagi, lalu tim menjedanya dengan tangan. Cara itu sederhana dan sudah menolong orang hari itu juga. Kamu bahkan belajar seberapa sering jeda diminta sebelum menulis kodenya.') },
      { id: 'tujuh', title: 'Hari 7: hitung dan tulis', body:
        p('Ambil pelanggan yang memesan pertama kali di hari 1. Hanya mereka yang sudah melewati lima hari kerja penuh. Pelanggan yang datang di hari 5 belum punya kesempatan yang sama, jadi jangan dicampur.') +
        table(['Yang dicatat', 'Contoh isian'],
          ['Harapan', '12 dari 40'],
          ['Hasil', '9 dari 40'],
          ['Penjelasan yang mungkin', 'Jeda belum ada, ada libur Jumat'],
          ['Yang berubah pekan ini', 'Jeda langganan, terbit hari 6'],
          ['Yang dilihat berikutnya', 'Pelanggan baru dari hari 7 dan seterusnya']) +
        p('Karena jeda langganan baru terbit di hari keenam, angka sembilan tidak bisa menilai perbaikan itu. Ia menjadi garis awal. Pelanggan berikutnya yang akan memberi pembanding, dan itu pun masih berupa petunjuk.') },
      { id: 'sesuai', title: 'Sesuaikan dengan keadaanmu', body:
        ul(`${b('Kamu sendirian.')} Gabungkan hari 2 dan 3, dan kerjakan perbaikan yang lebih kecil.`,
          `${b('Rilis dekat akhir pekan.')} Pastikan ada yang bertugas Sabtu, atau pindahkan rilisnya.`,
          `${b('Iramanya bulanan.')} Pakai pekan pertama untuk mencari hambatan, lalu hitung yang kembali setelah irama itu lewat.`,
          `${b('Ada kejadian darurat.')} Hentikan jadwalnya, tangani, lalu lanjutkan dari hari yang terputus.`) +
        checks('Tempel bersama jadwalnya',
          'Harapan sudah tertulis sebelum rilis.',
          'Peringatan kerusakan dan pembayaran sudah diuji.',
          'Ada nama untuk membalas pesan setiap hari.',
          'Aku sudah memakainya di keadaan sungguhan.',
          'Satu masukan selesai dan pengirimnya dikabari.',
          'Hasil hari ketujuh ditulis di samping harapan.') +
        p('Jadwal ini tidak menjamin angkanya naik. Yang ia berikan adalah pekan yang bisa kamu ceritakan kembali: apa yang kamu duga, apa yang terjadi, dan apa yang kamu ubah karenanya. Simpan lembarnya. Rilis kedua akan jauh lebih mudah direncanakan daripada yang pertama.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w12-36-isi-dua-titik-kosong-ini',
    title: 'Bisakah Kamu Mengisi Dua Titik Kosong Ini?',
    excerpt: 'Satu kalimat dengan dua bagian kosong untuk menguji seberapa jelas kamu mengenal orang yang kamu layani, beserta arti dari setiap jenis keraguan yang muncul.',
    tags: ['Refleksi', 'Metrik'],
    lead: '“Orang ini berhasil kalau ia ____ lagi dalam ____ hari.” Beri dirimu dua menit. Kalau penamu berhenti di tengah jalan, tempat berhentinya itulah yang akan kita bicarakan.',
    sections: [
      { id: 'tulis', title: 'Tulis versi pertamamu', body:
        p('Ambil produk yang sedang kamu kerjakan, boleh juga jasa atau kegiatan komunitas. Isi kedua titik itu tanpa berdiskusi dan tanpa membuka data. Versi pertama tidak perlu bagus. Ia hanya perlu ada, supaya bisa diperiksa.',
          'Setelah itu, garis bawahi kata “orang ini” dan tulis siapa yang kamu bayangkan. Pemilik toko? Pembelinya? Kurirnya? Kalau produkmu melayani lebih dari satu peran, kemungkinan kamu butuh lebih dari satu kalimat. Mulailah dari peran yang kalau pergi, semuanya ikut berhenti.') },
      { id: 'pertama', title: 'Memeriksa titik pertama', body:
        p('Baca kata kerja yang kamu tulis, lalu cocokkan.') +
        ul(`${b('“Membuka” atau “masuk”.')} Kamu menulis sesuatu yang mudah dihitung. Apa yang ingin ia dapat setelah membuka? Kata kerja sesudah itulah calon yang lebih baik.`,
          `${b('“Membayar”.')} Jujur dan penting untuk usahamu. Pastikan ada pula versi dari sisi orangnya, sebab langganan yang lupa dibatalkan juga menghasilkan pembayaran.`,
          `${b('Kata kerja dari hidupnya, seperti memasak atau menyetor.')} Kuat. Sekarang tanyakan apakah aplikasimu bisa mengetahuinya, atau kamu perlu bertanya langsung.`,
          `${b('Beberapa kata kerja sekaligus.')} Kamu mungkin melayani dua kebutuhan. Mana yang dulu membuat orang pertama kali datang?`) +
        p('Periksa juga apakah kata kerja itu bisa gagal. “Merasa terbantu” hampir mustahil dibantah, jadi ia tidak akan pernah memberimu kabar buruk. “Memangkas rambut di tempat yang sama” bisa tidak terjadi, dan karena itulah ia berguna. Kalimat yang baik memberi kemungkinan bagimu untuk tahu bahwa kamu keliru.') },
      { id: 'kedua', title: 'Memeriksa titik kedua', body:
        p('Titik ini lebih sulit karena jawabannya tidak ada di dalam produkmu. Ia ada di kalender orang lain. Beberapa contoh untuk membandingkan:') +
        table(['Kebutuhan', 'Isian yang masuk akal'],
          ['Mencatat minum obat harian', '... lagi dalam 1 hari'],
          ['Memesan potong rambut', '... lagi dalam 45 hari'],
          ['Mengisi bensin motor', '... lagi dalam 7 hari'],
          ['Membayar pajak kendaraan', '... lagi dalam 1 tahun'],
          ['Menyewa jas untuk wisuda', 'Mungkin tidak perlu kembali']) +
        p('Angka di atas adalah contoh, dan kenyataan setiap orang berbeda. Kalau isianmu lebih pendek daripada irama kebutuhannya, tanyakan dari mana ia datang. Kadang yang tertulis adalah harapan kita untuk sering dikunjungi.',
          'Baris terakhir juga penting. Ada layanan yang berhasil justru ketika orang tidak perlu datang lagi. Untuk itu ubah kalimatnya: “Orang ini berhasil kalau ia ____ tanpa bantuan dalam ____ hari.”') },
      { id: 'ragu', title: 'Apa arti keraguanmu', body:
        hub('Di mana kamu berhenti?', 'Setiap jenis ragu menunjuk pekerjaan yang berbeda.', 'Kalimatmu', 'dua titik kosong',
          ['Tidak tahu “orang ini” siapa', 'Pilih satu peran dulu.'],
          ['Kata kerjanya terlalu banyak', 'Tanya kenapa orang pertama kali datang.'],
          ['Tidak tahu berapa hari', 'Tanya kapan terakhir kali mereka melakukannya.'],
          ['Tahu, tapi tidak bisa dihitung', 'Catat, atau telepon beberapa orang.']) +
        p('Ragu di titik kedua sangat umum, dan obatnya murah. Ajukan pertanyaan yang sama kepada lima orang: “Terakhir kali melakukan ini kapan? Sebelumnya lagi kapan?” Jarak antara dua jawaban itu lebih bisa dipercaya daripada “biasanya sih seminggu sekali”.') },
      { id: 'uji', title: 'Uji dengan orang lain', body:
        p('Minta satu rekan mengisi kalimat yang sama tanpa melihat punyamu, lalu letakkan berdampingan.') +
        chat('Dua isian untuk aplikasi pangkas rambut', 'Contoh. Perbedaannya membuka percakapan yang selama ini tertunda.',
          { who: 'Kamu', text: 'Memesan jadwal lagi dalam 45 hari.', me: true },
          { who: 'Rekan', text: 'Kalau aku: datang tepat waktu, dalam 45 hari.' },
          { who: 'Kamu', text: 'Oh. Banyak yang memesan lalu tidak datang, ya?', me: true }) +
        p('Kalau isian kalian sama persis, coba tanya satu orang di luar tim. Kalau jauh berbeda, jangan buru-buru mencari pemenang. Tanyakan kejadian apa yang masing-masing bayangkan saat menulis.') +
        p('Percakapan seperti ini biasanya singkat dan sangat berguna. Dalam contoh tadi, memesan tanpa datang ternyata merugikan pemangkas yang sudah mengosongkan jadwalnya. Kalau hanya pemesanan yang dihitung, kerugian itu tidak akan pernah terlihat di laporan mana pun.') },
      { id: 'langkah', title: 'Satu langkah berikutnya', body:
        p('Setelah kalimatnya terisi, cari tahu berapa orang yang melakukannya. Hitungan kasar sudah cukup, bahkan dari dua puluh orang pertama. Tulis tebakanmu dulu sebelum menghitung.',
          'Lalu beri tanggal pada kalimat itu. Ia boleh berubah setelah kamu lebih mengenal penggunamu, dan perubahan itu kabar baik. Yang patut dicurigai adalah kalimat yang berubah setiap kali hasilnya mengecewakan.',
          'Kalau hari ini kamu hanya sanggup mengisi satu titik, berhentilah di situ dengan tenang. Kamu sudah tahu pertanyaan berikutnya, dan kamu tahu kepada siapa harus bertanya.') },
    ],
  },
];
