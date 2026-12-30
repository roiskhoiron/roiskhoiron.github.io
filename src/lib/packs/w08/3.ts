import { p, ul, ol, b, quote, table, vs, checks, story, chat, stack, receipt, dots, hub, range, fig, row, node, arr, anatomy } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w08-13-kotak-paling-bawah',
    title: 'Tanggalmu Adalah Kotak Paling Bawah dari Sebuah Tumpukan',
    excerpt: 'Di atas satu tanggal yang kamu sebut, orang lain menyusun jadwal, belanja, dan janji baru. Lihat tumpukannya, lalu temukan saat terbaik untuk bicara.',
    tags: ['Tenggat', 'Kerja tim'],
    lead: 'Di kalendermu, tenggat hanya satu garis tipis. Di kalender orang lain, garis itu sudah berubah menjadi sewa ruangan, jadwal pengawas, dan pesan ke ratusan orang tua murid.',
    sections: [
      { id: 'garis', title: 'Kalender yang tidak kamu lihat', body:
        p('Sebuah bimbingan belajar memintamu membuat fitur uji coba ujian daring. Kamu menyebut hari Sabtu. Sejak itu, tanggal tersebut hidup di kalendermu sebagai pengingat pribadi: selesaikan sebelum Sabtu.',
          'Pekan berjalan, dan bagian penilaian otomatis ternyata lebih sulit dari dugaan. Kamu memikirkannya sebagai urusanmu dengan pekerjaanmu. Paling buruk, kamu terlambat beberapa hari dan harus minta maaf.',
          'Kemudian kamu mengobrol dengan bagian administrasi sambil menunggu air panas. Ternyata tiga ruangan sudah dipesan, dua pengawas tambahan sudah dijadwalkan, dan undangan untuk orang tua sudah terkirim. Tidak satu pun dari mereka memberitahumu. Mereka juga tidak merasa perlu, karena tanggalnya datang darimu.') },
      { id: 'tumpukan', title: 'Bagaimana satu tanggal ditumpuki', body:
        stack('Yang berdiri di atas “Sabtu selesai”', 'Baca dari bawah. Setiap lapisan percaya pada lapisan di bawahnya tanpa memeriksa ulang.',
          { name: 'Orang tua mengatur hari', does: 'Mengantar anak dan menggeser acara keluarga.', without: 'mereka kecewa di depan pintu.' },
          { name: 'Undangan', does: 'Menyebut hari, jam, dan tempat.', without: 'tidak ada peserta.' },
          { name: 'Ruangan dan pengawas', does: 'Disewa dan dijadwalkan.', without: 'uang muka hangus.' },
          { name: 'Tanggal darimu', does: '“Sabtu selesai.”', without: 'semua lapisan di atas goyah.' }) +
        p('Tumpukan ini tumbuh tanpa ada yang ceroboh. Setiap orang melakukan pekerjaannya dengan baik, yaitu bersiap lebih awal. Semakin cekatan timmu, semakin cepat pula tumpukannya meninggi.',
          'Itu juga alasan kenapa diam bukan keadaan netral. Selama kamu tidak bicara, orang membaca bahwa kotak bawahnya kokoh, lalu menaruh kotak berikutnya.') },
      { id: 'berubah', title: 'Kabar yang sama, akibat yang membesar', body:
        p('Bayangkan kalimatnya persis sama: “Fitur uji coba mundur ke Rabu.” Yang berubah hanya hari kamu mengucapkannya.') +
        story('Satu kalimat di tiga hari berbeda', 'Contoh rekaan. Pekerjaan yang tersisa sama besar di ketiga hari itu.',
          { at: 'Selasa', title: 'Mengubah catatan', text: 'Bagian administrasi mencoret Sabtu dan menulis Rabu.', mood: 'up' },
          { at: 'Kamis', title: 'Membatalkan pesanan', text: 'Ruangan dan pengawas harus dijadwalkan ulang, sebagian uang muka hilang.' },
          { at: 'Jumat malam', title: 'Membatalkan janji', text: 'Ratusan orang tua menerima pesan pembatalan semalam sebelumnya.', mood: 'down' }) +
        p('Pada hari Selasa, kabarmu diterima oleh satu orang dengan pulpen. Pada Jumat malam, kabar itu harus diteruskan oleh orang lain kepada orang yang lebih banyak lagi, dan mereka yang menerima keluhannya.') },
      { id: 'lihat', title: 'Cara melihat tumpukannya', body:
        p('Kamu tidak bisa menjaga sesuatu yang tidak kamu tahu. Untungnya, tumpukan itu mudah ditemukan kalau dicari dengan sengaja. Beberapa tempat yang layak ditengok:') +
        ul(b('Kalender bersama.') + ' Pelatihan, acara, dan rapat dengan pemilik sering menyebut nama fiturmu.',
          b('Percakapan bagian lain.') + ' Cari nama fiturnya di grup yang jarang kamu buka.',
          b('Orang yang paling dekat dengan pelanggan.') + ' Merekalah yang mengubah perkiraan menjadi kalimat kepada orang luar.') +
        p('Sekali bertanya sudah memberi gambaran. “Setelah fitur ini jadi, siapa yang bergerak duluan?” adalah pertanyaan pembuka yang ringan. Jawabannya hampir selalu memuat setidaknya satu hal yang belum kamu ketahui.') },
      { id: 'bongkar', title: 'Kalau tumpukannya sudah terlanjur tinggi', body:
        p('Mulai dari lapisan yang paling sulit ditarik kembali. Dalam contoh ini, undangan ke orang tua. Kalau belum terkirim, minta ditahan sebelum kamu menjelaskan hal lain. Jika sudah terkirim, bagian administrasi perlu tahu lebih dulu daripada siapa pun, sebab merekalah yang akan ditanya.') +
        quote('“Fitur uji coba berisiko tidak siap Sabtu. Apakah undangannya sudah dikirim? Kalau belum, tolong tahan dulu sampai kita bicara.”') +
        p('Setelah itu barulah kalian memilah: mana yang harus bergeser, mana yang bisa tetap jalan. Bisa jadi ruangan dan pengawas tetap terpakai dengan ujian kertas. Kamu tidak akan menemukan jalan itu sendirian, karena kamu tidak tahu lemari arsip mereka masih menyimpan soal tahun lalu.') },
      { id: 'batas', title: 'Tidak semua tanggal ditumpuki', body:
        p('Ada tanggal yang benar-benar milikmu sendiri. Target merapikan kode lama sebelum akhir pekan mungkin tidak dipakai siapa pun. Kalau mundur, dunia baik-baik saja, dan mengumumkannya hanya menambah kebisingan.',
          'Kesalahannya terletak pada menebak. Kamu mudah mengira sebuah tanggal sepi karena tidak pernah mendengar suara di atasnya. Untuk pekerjaan yang sedang kamu pegang sekarang, coba sebutkan satu orang yang sudah menyiapkan sesuatu berdasarkan tanggalnya. Kalau tidak tahu, itulah pertanyaan pertama untuk besok pagi.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w08-14-mendengar-janji-dari-ruang-sebelah',
    title: 'Mendengar Rekanmu Menjanjikan Fitur yang Belum Jadi',
    excerpt: 'Dari ruang sebelah terdengar “Senin sudah bisa dipakai”, padahal fiturnya masih setengah jadi di laptopmu. Ini yang perlu dilakukan sebelum terlambat.',
    tags: ['Kerja tim', 'Komunikasi'],
    lead: 'Gelas di tanganmu sudah penuh, airnya hampir meluap. Kamu belum bergerak, karena suara di balik dinding sedang menjanjikan sesuatu yang hanya kamu yang tahu belum ada.',
    sections: [
      { id: 'dengar', title: 'Kalimat yang membuatmu berhenti', body:
        p('Kamu bekerja untuk aplikasi pemesanan kamar sebuah jaringan penginapan. Fitur pesanan rombongan ada di laptopmu, dan pembagian kamar otomatisnya belum berjalan. Rekan dari penjualan sedang menelepon.') +
        chat('Potongan telepon dari ruang sebelah', 'Kamu hanya mendengar satu sisi. Itu sudah cukup untuk tahu ada janji baru.',
          { who: 'Penjualan', text: 'Bisa, Bu. Senin rombongan sudah bisa pesan sendiri lewat aplikasi.' },
          { who: 'Penjualan', text: 'Betul, empat puluh orang. Silakan diumumkan ke peserta besok sore.' },
          { who: 'Penjualan', text: 'Terima kasih, Bu. Ditunggu ya.' }) +
        p('Situasi ini tidak selalu berbentuk telepon. Kadang kamu melihatnya di poster yang lewat di grup, di bahan presentasi, atau di undangan pelatihan yang mencantumkan nama fiturmu. Rasanya sama: dada mendadak sesak, lalu muncul dorongan kuat untuk pura-pura tidak melihat.') },
      { id: 'terjadi', title: 'Yang sedang terjadi sebenarnya', body:
        p('Mudah sekali merasa kesal kepada rekan itu. Kenapa ia menjanjikan sesuatu tanpa memeriksa? Coba lihat dari mejanya. Ia bertanya di rapat, mendengar bahwa pekerjaannya berjalan, lalu melakukan tugasnya. Dari sisinya, ia sudah memeriksa.',
          'Ada celah antara informasi yang kamu punya dan informasi yang ia pakai. Telepon tadi hanya membuat celah itu terdengar. Tanpa sengaja kamu mendapat kesempatan yang langka: mengetahui janji sebelum ia menyebar ke empat puluh orang.',
          'Bagian “diumumkan besok sore” adalah informasi paling penting dalam percakapan itu. Artinya, ada jeda. Sampai pengumuman keluar, yang memegang janji baru satu orang.') },
      { id: 'tanda', title: 'Reaksi yang perlu kamu waspadai', body:
        ul(b('Menyelidiki sambil pura-pura iseng.') + ' Kamu bertanya ke sana kemari tanpa mengaku. Informasinya terkumpul, kabarnya tetap tertahan.',
          b('Kembali ke meja dan mengetik lebih cepat.') + ' Kecepatan tidak mengejar pengumuman yang akan terkirim besok.',
          b('Menunggu ia bertanya langsung.') + ' Ia baru saja mendapat jawaban yang menurutnya cukup, jadi tidak ada alasan baginya untuk bertanya.',
          b('Menyusun pembelaan.') + ' “Aku kan tidak pernah bilang pasti.” Mungkin benar, tetapi tidak menghentikan apa pun.') +
        p('Keempatnya terasa seperti bertindak. Ujilah dengan satu pertanyaan: setelah aku melakukannya, apakah pengumuman besok sore masih akan terkirim?') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah telepon ditutup', body:
        ol(b('Tunggu sampai teleponnya selesai,') + ' lalu datangi langsung. Menyela di tengah telepon mempermalukan rekanmu dan membingungkan pelanggan.',
          b('Buka dengan pengakuan singkat.') + ' “Aku dengar soal hari Senin. Pesanan rombongan belum siap, dan aku harusnya bilang dari kemarin.”',
          b('Tahan pengumumannya.') + ' Tanyakan apakah pelanggan bisa diminta menunggu sampai kalian punya jawaban.',
          b('Jawab pertanyaannya dengan jujur.') + ' Termasuk “belum tahu” bila memang belum tahu.',
          b('Sepakati jam.') + ' Kapan kamu memberi kepastian, dan siapa yang akan menelepon pelanggan.') +
        p('Pesan untuk pelanggan tidak harus berupa pembatalan. Bisa dimulai dari sesuatu yang ringan dan benar:') +
        quote('“Bu, untuk pesanan rombongan ada yang perlu kami pastikan dulu. Mohon pengumumannya ditahan sampai besok siang ya, saya telepon lagi jam satu.”') +
        p('Pelanggan mungkin bertanya kenapa. Rekanmu berhak punya jawaban yang tidak membuatnya terlihat asal bicara, jadi bantu ia menyusunnya.') },
      { id: 'kesal', title: 'Kalau rekanmu kesal', body:
        p('Kemungkinan besar ia akan kesal, dan kekesalannya masuk akal. Ia harus menelepon ulang untuk menarik ucapannya, sementara penyebabnya ada di mejamu. Dengarkan sampai selesai. Hindari kalimat “kamu juga sih, janji duluan”, bahkan bila sebagian ada benarnya.',
          'Yang paling menenangkan biasanya tindakan. Tawarkan untuk ikut dalam teleponnya, atau tulis ringkasan yang bisa ia baca saat berbicara. Kamu sedang mengambil sebagian beban yang tanpa sengaja kamu titipkan.') },
      { id: 'lanjut', title: 'Setelah hari itu lewat', body:
        p('Percakapan tentang cara kerja bisa menyusul ketika suasana sudah dingin. Misalnya kalian sepakat bahwa tanggal kepada pelanggan dicek sekali lagi ke pengembang pada hari yang sama. Aturan kecil semacam itu lebih mudah diterima setelah kamu mengakui bagianmu.',
          'Satu pengecualian untuk semua ini: kalau yang kamu dengar adalah obrolan umum tanpa tanggal, seperti “nanti juga ada fitur rombongan”, cukup luruskan sambil lalu. Tidak setiap ucapan perlu dikejar ke ruang sebelah. Kejarlah yang memuat hari, nama pelanggan, atau kata “sudah bisa”.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w08-15-harga-diam-naik-setiap-hari',
    title: 'Harga Diam: Kenapa Kabar yang Sama Makin Mahal',
    excerpt: 'Sisa pekerjaannya tetap, tetapi biaya mendengar kabarnya terus naik. Pahami kenapa, lihat contohnya di dapur hajatan, dan kapan kenaikannya melompat.',
    tags: ['Tenggat', 'Risiko'],
    lead: 'Undangan pernikahan yang salah tanggal bisa diperbaiki dengan satu ketukan sebelum dicetak. Setelah dicetak ongkosnya kertas, dan setelah disebar ongkosnya menelepon setiap tamu.',
    sections: [
      { id: 'dua-biaya', title: 'Dua biaya yang sering tercampur', body:
        p('Keterlambatan punya biaya pertama yang jelas: pekerjaannya selesai belakangan. Biaya ini ditentukan oleh ukuran pekerjaan. Mengabarkannya lebih cepat tidak membuat kodenya lebih pendek.',
          'Biaya kedua datang dari orang lain yang harus menyesuaikan diri. Besarnya bergantung pada seberapa jauh mereka sudah melangkah ketika kabarnya tiba. Biaya inilah yang ' + b('naik setiap hari kamu diam') + ', walaupun pekerjaanmu tidak bertambah sedikit pun.',
          'Banyak orang mengira menunda kabar hanya menunda rasa tidak enak. Sebenarnya kamu sedang menunda sambil membiarkan harganya naik.') },
      { id: 'kenapa', title: 'Dari mana kenaikannya berasal', body:
        p('Orang yang menunggu hasilmu terus bergerak. Mereka tidak membeku sampai kamu selesai. Setiap hari ada rencana yang berubah bentuk: dari pikiran menjadi catatan, dari catatan menjadi pesanan, lalu dari pesanan menjadi janji kepada orang ketiga.',
          'Pada setiap perubahan bentuk itu, membatalkannya butuh lebih banyak orang dan lebih banyak penjelasan. Mencoret catatan bisa dilakukan sendirian. Membatalkan pesanan melibatkan pemasok. Menarik janji melibatkan kepercayaan seseorang yang tidak pernah kamu temui.') +
        dots('Repotnya mengubah rencana, menurut bentuknya', 'Titik untuk membandingkan, tanpa pengukuran.',
          ['Masih dipikirkan', 1, 'Cukup ganti pikiran.'],
          ['Tertulis di jadwal', 2, 'Satu orang mengubah catatan.'],
          ['Sudah dipesan', 3, 'Ada uang muka dan pihak luar.'],
          ['Sudah dijanjikan', 4, 'Seseorang harus meminta maaf.'],
          ['Sudah berjalan', 5, 'Orang sudah datang, barang sudah dikirim.']) },
      { id: 'melompat', title: 'Naiknya berupa anak tangga', body:
        p('Kenaikan ini jarang mulus. Biasanya datar beberapa lama, lalu melompat pada satu kejadian: brosur dicetak, tiket dibeli, siaran pers dikirim. Kabar yang datang sejam sebelum lompatan dan sejam sesudahnya bisa berbeda jauh harganya.',
          'Ini berita baik untukmu. Kamu tidak perlu panik setiap jam. Cukup tahu kapan lompatan berikutnya terjadi, lalu pastikan kabarmu mendarat sebelum itu. Tanggal lompatan inilah yang sering tidak tertulis di mana pun, karena hanya diketahui oleh orang yang bersiap.') +
        fig('Lompatan harga pada pembaruan aplikasi loyalitas', 'Contoh. Di antara dua kejadian, harga kabarnya kurang lebih sama.',
          row(node('Rapat', 'tanggal dicatat'), arr('datar'), node('Kartu dicetak', 'harga melompat', true), arr('datar'), node('Kartu dibagikan', 'melompat lagi', true))) },
      { id: 'hajatan', title: 'Prinsip yang sama di dapur hajatan', body:
        p('Juru masak menyanggupi tiga ratus porsi untuk hari Minggu. Rabu ia tahu tungku besarnya tidak bisa dipakai. Kalau ia bilang hari itu, tuan rumah tinggal mencari satu juru masak tambahan atau mengubah menu.',
          'Jumat, bahan sudah dibeli. Mengubah menu berarti membuang belanjaan. Minggu pagi, tenda sudah berdiri dan tamu mulai datang. Tungku yang rusak tetap satu tungku. Sekarang masalahnya sudah menjadi tamu yang pulang lapar.',
          'Tuan rumah pun akan mengingat hal yang berbeda. Kabar hari Rabu akan diingat sebagai “tungkunya sempat rusak”. Kabar hari Minggu akan diingat sebagai “ia tahu dan tidak bilang”.') },
      { id: 'retak', title: 'Di mana prinsip ini melemah', body:
        p('Harga diam bisa tetap rendah selama belum ada yang bersiap. Misalnya kamu membuat alat internal yang boleh dipakai kapan saja setelah jadi. Tidak ada pesanan, tidak ada pengumuman, sehingga menunda kabar sehari tidak mengubah banyak hal.',
          'Kabar yang terlalu dini juga punya harga. Kalau setiap firasat kamu sampaikan, orang membatalkan ruangan lalu memesannya lagi keesokan harinya. Setelah dua kali begitu, mereka berhenti menggubris. Jadi kabarkan ketika ada temuan nyata yang mengguncang tanggalnya, dan sebutkan tingkat keyakinanmu supaya orang bisa memilih reaksi yang sepadan. Mereka mungkin hanya akan menahan cetakan, tanpa membatalkannya.') },
      { id: 'pakai', title: 'Memakai prinsip ini hari ini', body:
        p('Ganti pertanyaan “kapan waktu yang enak untuk bilang?” dengan “kejadian apa berikutnya yang membuat kabar ini lebih mahal?”. Pertanyaan pertama tidak punya jawaban, sebab kabar buruk tidak pernah enak. Pertanyaan kedua biasanya bisa dijawab dengan hari dan jam.',
          'Kalau kejadiannya besok pagi, kamu punya waktu sampai sore ini. Kalau kamu tidak tahu kejadiannya, anggap saja besok pagi.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w08-16-cuma-target-internal',
    title: 'Mitos: Tenang, Itu Kan Cuma Target Internal',
    excerpt: 'Perkiraan yang kamu ucapkan santai bisa menjadi janji kepada pelanggan dalam dua hari. Ikuti perjalanan satu tanggal dan pelajari cara memberinya label.',
    tags: ['Estimasi', 'Komunikasi'],
    lead: 'Kamu bilang “mungkin akhir bulan” sambil menutup pintu ruang rapat. Dua hari kemudian, seorang penjual di kota lain menandai tanggal tiga puluh di kalendernya.',
    sections: [
      { id: 'terasa', title: 'Kenapa kita percaya tanggalnya aman di dalam', body:
        p('Kata “internal” memberi rasa pagar. Ruang rapatnya tertutup, pesertanya rekan sendiri, dan semua orang tahu bahwa perkiraan bisa meleset. Kalau mundur sehari dua hari, paling-paling kalian saling memaklumi.',
          'Kamu juga ingat konteksnya. Waktu menyebut tanggal itu, nadamu ragu, ada kata “mungkin”, dan kamu sempat menyebut dua syarat. Di kepalamu, tanggal dan syaratnya masih satu paket.',
          'Hanya saja paket itu tidak ikut keluar dari ruangan. Tanggal mudah dibawa karena pendek. Nada ragu tidak bisa disalin ke lembar kerja.') },
      { id: 'jalan', title: 'Perjalanan sebuah “mungkin”', body:
        p('Ambil contoh aplikasi penjual di sebuah pasar daring. Kamu mengerjakan pilihan kurir baru dan menyebut akhir bulan sebagai perkiraan.') +
        story('Tanggal yang berganti baju', 'Contoh rekaan. Tidak ada yang berbohong di perjalanan ini. Setiap orang hanya meringkas.',
          { at: 'Senin', title: 'Di ruang rapat', text: '“Mungkin akhir bulan, kalau penyedia kurirnya cepat menjawab.”' },
          { at: 'Senin sore', title: 'Di notulen', text: '“Kurir baru: akhir bulan.”', tag: 'syaratnya hilang' },
          { at: 'Selasa', title: 'Di rencana bulanan', text: '“Rilis kurir baru tanggal 30.”', tag: 'jadi angka pasti' },
          { at: 'Rabu', title: 'Di telepon penjual', text: '“Tanggal 30 sudah bisa, Pak.”', mood: 'down' },
          { at: 'Kamis', title: 'Di toko penjual', text: 'Ia berhenti memperpanjang kontrak dengan kurir lama.', mood: 'down' }) +
        p('Pada setiap perhentian, ringkasannya terlihat wajar. Notulen memang harus singkat. Rencana bulanan memang butuh tanggal. Kerugiannya muncul dari penjumlahan, ketika orang kelima memutuskan kontrak berdasarkan kalimat yang aslinya dimulai dengan “mungkin”.') },
      { id: 'biaya', title: 'Yang ditanggung kalau mitos ini dipelihara', body:
        p('Karena menganggapnya internal, kamu tidak merasa perlu mengabarkan saat tanggalnya goyah. “Ah, belum ada yang dijanjikan.” Padahal di ujung sana sudah ada toko tanpa kurir.',
          'Rekan yang menyampaikan tanggal itu juga kehilangan muka. Lain kali ia akan menuntut kepastian tertulis darimu untuk hal sekecil apa pun, dan kamu akan membalasnya dengan menambah cadangan waktu diam-diam. Perkiraan yang jujur pun hilang dari tim, digantikan tawar-menawar.') },
      { id: 'label', title: 'Beri label pada tanggalnya', body:
        p('Kamu tidak bisa mengendalikan ke mana tanggalmu pergi, tetapi kamu bisa menempelkan label yang tahan dibawa. Caranya, masukkan statusnya ke dalam kalimat yang sama dan sebutkan boleh atau tidaknya dibagikan.') +
        anatomy('Perkiraan yang membawa labelnya sendiri', 'Bagian ketiga paling jarang disebut, dan paling sering mencegah masalah.',
          ['Perkiraan, belum janji:', 'Statusnya diletakkan sebelum tanggal, jadi ikut tersalin.'],
          ['akhir bulan, bergantung jawaban penyedia kurir.', 'Tanggal dan syaratnya berada dalam satu kalimat.'],
          ['Jangan disampaikan ke penjual sebelum tanggal 15.', 'Penerima tahu batas pemakaiannya dan kapan boleh bertanya lagi.']) +
        p('Bantu juga di tempat tanggal itu dicatat. Baca notulennya setelah rapat. Kalau syaratnya hilang, perbaiki saat itu juga. Mengubah satu baris notulen hari Senin jauh lebih ringan daripada mengubah pikiran seorang penjual hari Kamis.',
          'Untuk tanggal yang akan sampai ke luar, sepakati dua angka: target kerja untuk tim, dan tanggal yang aman untuk disebut kepada orang lain. Jelaskan jaraknya secara terbuka supaya tidak ada yang menganggap salah satunya bohong.') +
        table(['Jenis tanggal', 'Dipakai untuk', 'Boleh disebut ke luar?'],
          ['Perkiraan', 'Menyusun rencana kasar', 'Belum'],
          ['Target kerja', 'Mengatur urutan tugas tim', 'Belum'],
          ['Tanggal janji', 'Pelanggan dan mitra', 'Ya, setelah risikonya diperiksa']) },
      { id: 'benar', title: 'Kapan targetnya memang hanya internal', body:
        p('Ada tanggal yang benar-benar tinggal di dalam. Tim yang menetapkan “pengujian selesai Rabu” untuk dirinya sendiri, dan tidak pernah menuliskannya di rencana yang dibaca bagian lain, boleh menggesernya lewat obrolan singkat.',
          'Produk yang belum diumumkan juga punya kelonggaran lebih, asal semua orang yang mengetahuinya paham bahwa tanggalnya masih bergerak. Kuncinya ada pada pembuktian. Cari nama fiturmu di rencana bersama dan di percakapan bagian lain. Kalau tidak ada jejaknya, tanggal itu mungkin memang internal. Kalau ada, ia sudah keluar tanpa pamit.',
          'Jadi lain kali kamu tergoda berkata “tenang, cuma internal”, tahan sebentar dan tanyakan: siapa saja yang mendengarnya, dan kepada siapa mereka biasa berbicara?') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w08-17-tiga-pertanyaan-siapa-menunggu',
    title: 'Mencari Batas Kabar: Siapa yang Menunggu Hasilmu?',
    excerpt: 'Tiga pertanyaan kepada peminta akan menghasilkan satu tanggal penting yang jarang ditulis: hari terakhir kabar terlambat masih murah untuk didengar.',
    tags: ['Tenggat', 'Kebiasaan kerja'],
    lead: 'Setiap tiket punya kolom tenggat. Hampir tidak ada yang punya kolom “terakhir boleh mengabari”. Padahal kolom kedua itulah yang menyelamatkan rencana orang.',
    sections: [
      { id: 'hasil', title: 'Hasil yang kita cari', body:
        p('Di akhir latihan ini kamu akan punya satu baris tambahan di tiketmu, kira-kira begini: “Batas kabar: Rabu 15.00, sebelum selebaran dicetak.” Kita sebut saja batas kabar, yaitu saat terakhir rencana orang lain masih mudah diubah.',
          'Batas ini ditentukan oleh persiapan orang lain. Kamu tidak bisa menghitungnya dari ukuran pekerjaanmu. Satu-satunya cara mengetahuinya adalah bertanya.') },
      { id: 'tanya', title: 'Tiga pertanyaan dan maksudnya', body:
        ol(b('Siapa yang memakai hasilnya pertama kali?') + ' Cari orang atau bagian yang nyata. Kalau jawabannya “pengguna”, tanyakan lagi pengguna yang mana dan di hari apa.',
          b('Apa yang mereka siapkan sebelum hari itu?') + ' Dengarkan kata kerja seperti mencetak, memesan, mengumumkan, melatih, dan menutup.',
          b('Sampai kapan rencananya masih mudah diubah?') + ' Minta hari dan jam. “Sebelum minggu depan” masih terlalu longgar untuk dijadikan pengingat.') +
        p('Tanyakan saat pekerjaan dimulai. Pada hari pertama, pertanyaan ini terdengar seperti ketelitian. Kalau baru ditanyakan sehari sebelum tenggat, orang akan langsung curiga ada yang tidak beres, dan mungkin mereka benar.') },
      { id: 'contoh', title: 'Contoh lengkap: jemputan laundry', body:
        p('Sebuah usaha laundry memintamu membuat fitur jadwal jemput di aplikasinya, dengan tenggat Senin. Kamu mengirim tiga pertanyaan tadi kepada pemiliknya. Begini percakapannya:') +
        chat('Menggali lewat obrolan biasa', 'Tiga pertanyaan bisa disisipkan tanpa terasa seperti formulir.',
          { who: 'Kamu', text: 'Yang pakai pertama kali siapa, Bu? Kurir atau pelanggan?', me: true },
          { who: 'Pemilik', text: 'Pelanggan di dua apartemen dulu. Kurirnya tinggal ikut jadwal.' },
          { who: 'Kamu', text: 'Sebelum Senin ada yang perlu disiapkan?', me: true },
          { who: 'Pemilik', text: 'Selebaran ditempel di lift hari Sabtu. Oh, sama sewa satu motor lagi.' },
          { who: 'Kamu', text: 'Paling lambat kapan itu masih bisa diubah?', me: true },
          { who: 'Pemilik', text: 'Selebaran naik cetak Kamis siang. Motor bisa batal sampai Jumat.' }) +
        p('Dari enam baris itu, kamu memperoleh peta yang tidak tercantum di permintaan awal. Susun menjadi tabel kecil:') +
        table(['Yang disiapkan', 'Terakhir mudah diubah', 'Setelah itu'],
          ['Selebaran lift', 'Kamis siang', 'Cetak ulang, bayar dua kali'],
          ['Sewa motor', 'Jumat', 'Uang sewa hangus'],
          ['Pengumuman di apartemen', 'Sabtu', 'Pelanggan menunggu jemputan yang tidak datang']) +
        p('Ambil yang paling awal, yaitu Kamis siang. Beri sedikit ruang supaya pemiliknya sempat menghubungi percetakan, misalnya Rabu pukul tiga sore. Itulah batas kabarmu. Tenggat pekerjaannya tetap Senin.') },
      { id: 'pasang', title: 'Pasang di tempat yang akan terlihat', body:
        p('Tulis batas kabar di tiket, tepat di bawah tenggat, beserta alasannya. Lalu buat pengingat satu jam sebelumnya dengan pertanyaan: “Aku masih percaya Senin?”') +
        range('Dua garis di pekan yang sama', 'Contoh, dihitung dari Senin sebagai hari ke-1. Rentang pertama adalah waktu ketika kabar masih murah.', 'hari', 8,
          { name: 'Kabar masih murah', from: 1, to: 3, note: 'sampai Rabu sore' },
          { name: 'Kabar mulai mahal', from: 3, to: 6, note: 'cetakan dan sewa berjalan' },
          { name: 'Pekerjaan', from: 1, to: 8, note: 'tenggat Senin' }) +
        p('Kalau di hari Rabu kamu ragu, sampaikan keraguannya. Pemilik laundry mungkin memilih mencetak selebaran tanpa tanggal. Keputusan sekecil itu hanya mungkin sebelum mesin cetaknya jalan.') },
      { id: 'templat', title: 'Templat untuk tiketmu', body:
        quote('Tenggat: [hari].', 'Pemakai pertama: [orang atau bagian].', 'Yang mereka siapkan: [daftar pendek].', 'Batas kabar: [hari dan jam], sebelum [kejadian].', 'Orang yang dikabari: [nama].') +
        checks('Siap mulai mengerjakan bila',
          'Aku bisa menyebut pemakai pertamanya.',
          'Aku tahu setidaknya satu hal yang mereka siapkan.',
          'Batas kabar tertulis dengan jam.',
          'Ada pengingat sebelum batas itu.',
          'Aku tahu siapa yang harus dihubungi, dan lewat apa.') },
      { id: 'batas', title: 'Kalau tidak ada jawabannya', body:
        p('Kadang peminta menjawab, “Belum tahu, pokoknya Senin.” Itu juga informasi. Mungkin belum ada yang bersiap, sehingga tanggalnya lebih lentur dari kedengarannya. Mungkin juga ada orang lain yang lebih tahu. Tanyakan siapa.',
          'Untuk pekerjaan setengah hari, tiga pertanyaan ini berlebihan. Pakai untuk pekerjaan yang melewati beberapa hari atau yang menyentuh orang di luar timmu. Dan ingat bahwa rencana mereka bisa berubah. Pada pekerjaan yang panjang, tanyakan ulang di tengah jalan: “Selebarannya masih Kamis?”') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w08-18-perkiraan-yang-menjadi-janji',
    title: 'Saat Perkiraanmu Sudah Menjadi Janji Orang Lain',
    excerpt: 'Telusuri satu tanggal yang pernah kamu sebut: ke mana ia pergi, siapa yang memakainya, siapa yang meminta maaf. Lalu baca kejadiannya dari dua sisi.',
    tags: ['Refleksi', 'Estimasi'],
    lead: 'Pikirkan satu tanggal yang kamu ucapkan bulan lalu. Kamu mungkin ingat kapan menyebutnya. Apakah kamu tahu di mana tanggal itu berakhir?',
    sections: [
      { id: 'telusuri', title: 'Telusuri satu tanggal', body:
        p('Pilih pekerjaan yang sudah lewat dan pernah meleset, sekecil apa pun. Mungkin situs donasi untuk panti asuhan, mungkin spanduk digital untuk turnamen futsal kompleks. Kamu akan mengikuti tanggalnya seperti mengikuti paket: dari pengirim, lewat beberapa gudang, sampai ke pintu seseorang.') +
        hub('Pertanyaan pelacak', 'Isi yang kamu tahu. Kotak yang kosong sama pentingnya dengan yang terisi.', 'Tanggalmu', 'yang kamu ucapkan',
          ['Bentuk aslinya', 'Kata apa yang mengiringinya?'],
          ['Pendengar pertama', 'Siapa yang mencatat?'],
          ['Salinannya', 'Muncul lagi di mana?'],
          ['Pemakai terjauh', 'Siapa yang tidak pernah kamu temui?'],
          ['Saat kamu tahu', 'Dari siapa, hari apa?'],
          ['Yang menjelaskan', 'Siapa yang minta maaf?']) +
        p('Beri waktu sepuluh menit. Kalau ada kotak yang tidak bisa kamu isi, tanyakan kepada orang yang terlibat dengan nada santai. “Dulu waktu situsnya mundur, siapa yang repot?” sering dijawab dengan cerita yang mengejutkan.') },
      { id: 'kosong', title: 'Apa arti kotak yang kosong', body:
        ul(b('Pemakai terjauh kosong.') + ' Kamu mengenal permintaannya, tetapi belum mengenal orang di ujungnya. Di pekerjaan berikutnya, tanyakan hal ini lebih dulu.',
          b('Salinannya kosong.') + ' Mungkin tanggalnya memang tidak ke mana-mana. Mungkin juga kamu tidak punya akses ke tempat ia disalin, dan itu patut ditanyakan.',
          b('Yang menjelaskan kosong.') + ' Biasanya berarti orang lain menanggungnya tanpa memberitahumu. Terima kasih yang terlambat masih lebih baik daripada tidak pernah.',
          b('Bentuk aslinya kosong.') + ' Kamu tidak ingat apakah menyebutnya sebagai perkiraan atau kepastian. Kemungkinan besar pendengarmu juga tidak ingat.') },
      { id: 'dua-sisi', title: 'Baca dari dua kursi', body:
        p('Sekarang tulis kejadian yang sama dua kali, masing-masing tiga kalimat. Pertama sebagai orang yang mengerjakan. Kedua sebagai orang yang menunggu, dengan kata “aku” miliknya. Contoh untuk situs donasi:') +
        vs('Satu keterlambatan, dua cerita', 'Yang mengerjakan', 'Yang menunggu',
          ['Aku bilang kira-kira tanggal 10.', 'Aku diberi tahu tanggal 10.'],
          ['Pembayarannya ternyata rumit.', 'Donatur bertanya kenapa tautannya mati.'],
          ['Aku mengejar tiga malam.', 'Aku tidak tahu ada yang mengejar.'],
          ['Akhirnya selesai tanggal 14.', 'Empat hari itu aku menjawab pesan.']) +
        p('Lihat baris ketiga. Usahamu tidak terlihat dari kursi sebelah, sekeras apa pun usahanya. Orang yang menunggu hanya bisa menilai dari yang sampai kepadanya, dan selama tiga malam tidak ada yang sampai.',
          'Versi kedua mungkin terasa tidak adil. Tahan dulu keinginan membantahnya. Tujuan latihan ini adalah mengenali apa yang bisa ia ketahui saat itu.') },
      { id: 'nilai', title: 'Empat pertanyaan untuk menilai', body:
        ol('Pada hari apa kamu pertama kali ragu, dan hari apa mereka tahu? Selisihnya adalah waktu yang bisa mereka pakai untuk bersiap.',
          'Kalau kabarnya datang di hari pertama kamu ragu, keputusan apa yang akan berbeda?',
          'Apakah kata “perkiraan” terdengar jelas, atau hanya kamu yang mengingatnya begitu?',
          'Siapa yang bisa menghentikan tanggal itu sebelum sampai ke orang luar, dan apakah ia tahu caranya?') +
        p('Selisih nol sampai satu hari menandakan kebiasaan yang sehat, dan masalahnya mungkin ada di tempat lain. Selisih beberapa hari dengan jawaban “tidak ada yang berbeda” pada pertanyaan kedua berarti kali itu kamu beruntung. Selisih beberapa hari dengan daftar keputusan yang panjang berarti ada pelajaran yang layak dibawa.') },
      { id: 'penerima', title: 'Kalau kamu yang meneruskan tanggalnya', body:
        p('Mungkin peranmu justru di tengah: mendengar perkiraan dari pengembang, lalu menyampaikannya ke pelanggan. Tanyakan pada dirimu, apakah kamu mengulang kata “perkiraan” itu atau membuangnya supaya terdengar meyakinkan?',
          'Membuangnya sering terasa sebagai pelayanan yang baik. Pelanggan ingin kepastian, dan kamu memberikannya. Hanya saja kepastian itu kamu pinjam dari orang yang belum pernah menyetujuinya. Satu pertanyaan balik sudah cukup: “Tanggal ini boleh kusebut ke pelanggan?”') },
      { id: 'langkah', title: 'Satu langkah sesudah ini', body:
        p('Ambil satu pekerjaan yang sedang berjalan. Cari orang yang kira-kira memegang salinan tanggalmu, lalu kirim pesan pendek:') +
        quote('“Untuk [pekerjaan], tanggal yang kamu pegang sekarang berapa? Sudah disampaikan ke orang lain belum?”') +
        p('Kalau jawabannya sama dengan tanggal di kepalamu, kamu mendapat ketenangan dengan harga satu pesan. Kalau berbeda, kamu baru saja menemukan selisih yang akan menjadi masalah beberapa hari lagi.',
          'Lakukan ini sekali untuk setiap pekerjaan yang melibatkan orang luar. Lama-lama kamu tidak perlu lagi melacak ke belakang, sebab kamu tahu ke mana tanggalmu pergi sejak hari kamu menyebutnya.') },
    ],
  },
];
