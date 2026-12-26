import { p, ul, ol, b, quote, table, vs, checks, story, chat, cycle, range, receipt, quad } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 1, kind: 'Bab', slug: 'w12-01-menyegarkan-dasbor-setiap-lima-menit',
    title: 'Menyegarkan Dasbor Setiap Lima Menit',
    excerpt: 'Sehari setelah rilis, angka unduhan terasa seperti denyut nadi. Kenapa tab itu sulit ditutup, dan bagaimana mengembalikan harimu tanpa kehilangan kendali.',
    tags: ['Rilis', 'Fokus kerja'],
    lead: 'Pukul delapan pagi, 148 unduhan. Pukul delapan lewat lima, 149. Satu orang bertambah, dan entah bagaimana seluruh suasana hatimu ikut bergeser.',
    sections: [
      { id: 'pagi', title: 'Pagi pertama setelah tayang', body:
        p('Aplikasi antrean klinik gigi yang kamu kerjakan berbulan-bulan akhirnya terbit kemarin sore. Pasien bisa mengambil nomor dari rumah, jadi tidak perlu datang subuh hanya untuk menulis nama di buku. Hari ini kamu punya rencana yang masuk akal: membalas pesan dari resepsionis, membetulkan jam praktik yang salah tampil, lalu istirahat lebih awal.',
          'Rencana itu ada di tab kedua. Tab pertama berisi dasbor, dan kamu belum beranjak dari sana.',
          'Setiap beberapa menit kamu menekan tombol segarkan. Kalau angkanya naik, ada rasa hangat sebentar. Kalau diam, kamu mulai menyusun teori: jangan-jangan tautannya rusak, jangan-jangan orang tidak suka ikonnya. Menjelang sore, tombol itu sudah kamu tekan puluhan kali. Pesan resepsionis masih belum dibalas.') },
      { id: 'sulit', title: 'Kenapa tab itu sulit ditutup', body:
        p('Selama membangun, kamu memegang hampir semuanya. Ada yang salah, kamu betulkan. Begitu aplikasi terbit, kendali itu pindah ke orang-orang yang tidak kamu kenal. Dasbor menjadi satu-satunya jendela yang tersisa, jadi wajar kalau kamu berdiri di depannya.',
          'Jendela itu juga punya sifat yang membuat ketagihan. Kadang isinya kabar baik, lebih sering tidak ada apa-apa, dan kamu tidak pernah tahu kapan giliran kabar baiknya. Hadiah yang datang tidak menentu lebih sulit ditinggalkan daripada hadiah yang jadwalnya jelas. Kotak pesan dan linimasa memakai tarikan yang sama.') +
        cycle('Lingkaran di depan dasbor', 'Tidak ada langkah yang menghasilkan perbaikan. Itulah sebabnya lingkaran ini bisa berputar seharian.', 'Segarkan',
          ['Cemas.', 'Belum ada kabar, jadi ingin memastikan.'],
          ['Lihat.', 'Angkanya bergeser sedikit, atau diam.'],
          ['Rasakan.', 'Senang atau gelisah selama beberapa menit.'],
          ['Tebak.', 'Karang alasan tanpa bukti, lalu cemas lagi.']) },
      { id: 'siapa', title: 'Coba tanya: dua orang itu siapa?', body:
        p('Ada pertanyaan sederhana yang membuat angka unduhan kehilangan sebagian pesonanya. Saat angkanya bertambah dua, tanyakan siapa kedua orang itu.',
          'Bisa jadi pasien yang giginya ngilu sejak semalam. Bisa jadi teman kantormu yang ingin menyenangkanmu. Bisa jadi orang yang salah pencet saat mencari klinik lain. Angkanya memperlakukan mereka sama rata, dan kamu tidak akan bisa membedakannya sesering apa pun tombol itu ditekan.',
          'Padahal jawabannya ada di tempat lain. Resepsionis tahu berapa pasien yang datang membawa nomor dari HP. Ia juga tahu siapa yang kebingungan di depan meja. Satu balasan darinya memuat lebih banyak keterangan daripada kenaikan dari 148 ke 149, dan pesannya sudah menunggu sejak pagi.') },
      { id: 'biaya', title: 'Yang terbayar tanpa terasa', body:
        p('Sekali menyegarkan dasbor hanya butuh beberapa detik. Karena itu kebiasaan ini selalu terasa gratis. Tagihannya tersembunyi di sela-selanya: setiap kali kembali ke pekerjaan, kamu harus mengingat lagi sampai di mana tadi.') +
        receipt('Struk satu hari di depan dasbor', 'Contoh untuk menggambarkan jenis biayanya. Isi strukmu bisa berbeda.', 'Satu hari kerja, tanpa hasil',
          ['Melihat angka', 'beberapa detik'],
          ['Mengingat lagi pekerjaan tadi', 'beberapa menit, berulang'],
          ['Pesan resepsionis', 'terlambat dibalas'],
          ['Jam praktik salah tampil', 'masih salah'],
          ['Tidur malam', 'ikut terpotong']) +
        p('Baris yang paling mahal ada di tengah. Hari pertama adalah saat orang paling rela bercerita, karena kebingungannya masih segar. Dua minggu lagi mereka sudah menemukan akal sendiri atau pergi, dan kamu tidak akan mendapat cerita sejelas itu.') },
      { id: 'jadwal', title: 'Beri angka itu jam kunjungan', body:
        p('Kamu tidak perlu berpura-pura tidak peduli. Rasa ingin tahu setelah berbulan-bulan bekerja itu sehat. Yang perlu diatur adalah siapa yang memanggil siapa.',
          'Untuk hal yang darurat, biarkan sistem memanggilmu. Pasang peringatan ketika aplikasi sering tertutup sendiri, server tidak menjawab, atau pengambilan nomor gagal. Kalau peringatan itu diam dan kamu sudah mengujinya, kamu punya alasan kuat untuk tenang.',
          'Untuk pertumbuhan, kamu yang mendatangi angkanya pada jam yang sudah ditentukan. Sekali atau dua kali sehari cukup. Di luar jam itu tabnya ditutup, karena tab yang terbuka adalah undangan yang terus melambai.') +
        table(['Yang dipantau', 'Siapa memanggil', 'Kapan'],
          ['Aplikasi sering tertutup', 'Sistem', 'Seketika'],
          ['Ambil nomor gagal', 'Sistem', 'Seketika'],
          ['Pesan resepsionis', 'Kamu', 'Beberapa kali sehari'],
          ['Jumlah unduhan', 'Kamu', 'Sekali sehari']) },
      { id: 'batas', title: 'Saat menatap layar memang tugasmu', body:
        p('Beberapa jam pertama setelah rilis adalah pengecualian yang sah. Pada waktu itu kamu memang perlu sering memeriksa, terutama kalau aplikasinya menyangkut uang atau kesehatan. Bedanya terletak pada apa yang kamu tatap: laporan kerusakan, permintaan yang gagal, waktu tunggu yang memanjang. Semua itu punya tindakan lanjutan yang jelas, misalnya menahan peluncuran ke pengguna berikutnya.',
          'Begitu juga kalau kamu sedang menjalankan promosi berbayar dan harus menghentikannya saat anggaran habis. Selama ada keputusan yang menunggu angka itu, melihatnya adalah kerja.',
          'Sisanya boleh kamu anggap hiburan. Nikmati sebentar, tertawakan sedikit, lalu buka tab kedua. Di sana ada resepsionis yang ingin memberitahumu ' + b('apa yang terjadi di ruang tunggu') + ' pagi ini.') },
    ],
  },
  {
    no: 2, kind: 'Situasi', slug: 'w12-02-naik-dua-lalu-diam-sejam',
    title: 'Naik Dua, Lalu Diam Sejam, dan Kamu Ikut Gelisah',
    excerpt: 'Angkanya berhenti bergerak dan kamu mulai mengarang sebab. Kenali momen ketika kamu mencari ketenangan di dasbor, lalu isi sepuluh menit pertamanya.',
    tags: ['Rilis', 'Kebiasaan kerja'],
    lead: 'Sendok di tangan kanan, HP di tangan kiri. Nasimu sudah dingin, dan kamu baru saja menyegarkan halaman yang sama untuk ketujuh kalinya sejak duduk.',
    sections: [
      { id: 'momen', title: 'Kenali momennya', body:
        p('Kemarin aplikasi pemesanan lapangan futsal buatanmu mulai bisa diunduh. Pagi ini angkanya 63, naik menjadi 65, lalu berhenti. Sudah satu jam angka itu tidak bergerak.',
          'Ada orang rumah yang bertanya bagaimana kabarnya. Kamu menjawab dengan angka, karena hanya itu yang kamu punya.') +
        chat('Percakapan di meja makan', 'Pertanyaan ketiga tidak bisa dijawab oleh grafik mana pun di layar itu.',
          { who: 'Kakak', text: 'Gimana aplikasinya?' },
          { who: 'Kamu', text: 'Naik dua barusan!', me: true },
          { who: 'Kakak', text: 'Wah. Mereka jadi main futsal?' },
          { who: 'Kamu', text: '…sebentar, kusegarkan dulu.', me: true }) +
        p('Jawaban terakhir itu lucu kalau dibaca ulang. Menyegarkan halaman tidak akan mengubah jenis keterangan yang ditampilkannya, tetapi jarimu sudah bergerak lebih dulu.') },
      { id: 'terjadi', title: 'Yang sebenarnya sedang terjadi', body:
        p('Rilis meninggalkan ruang kosong. Selama berminggu-minggu selalu ada tugas berikutnya, dan mendadak tidak ada yang mendesak. Tubuhmu masih memakai kecepatan kemarin, sedangkan pekerjaannya sudah berhenti. Dasbor mengisi ruang itu dengan sempurna karena selalu ada kemungkinan sesuatu berubah.',
          'Ada satu hal teknis yang juga layak kamu tahu. Laporan dari toko aplikasi umumnya tidak diperbarui seketika. Sebagian baru muncul beberapa jam kemudian, sebagian lagi dihitung per hari. Jadi angka yang diam selama satu jam bisa berarti tidak ada orang baru, dan bisa juga berarti laporannya belum sampai giliran diperbarui. Kamu sedang gelisah pada jadwal pembaruan data.') +
        p('Coba lihat keterangan kecil di sudut halamannya. Biasanya ada tulisan kapan data terakhir diperbarui. Kalau jamnya belum berubah sejak tadi pagi, tujuh kali menyegarkan tidak akan menghasilkan apa pun selain nasi yang dingin.') },
      { id: 'tanda', title: 'Tanda bahwa kamu mencari ketenangan', body:
        p('Melihat angka karena butuh informasi dan melihat angka karena cemas tampak sama dari luar. Dari dalam, perbedaannya cukup jelas:') +
        ul('Kamu membuka dasbor tanpa pertanyaan apa pun di kepala.',
          'Kamu sudah tahu angkanya, tetapi ingin melihatnya sekali lagi.',
          'Kamu kecewa pada angka yang kemarin akan membuatmu senang.',
          'Kamu menjelaskan setiap diam dengan sebab baru: hujan, hari kerja, ikon, judul.',
          'Kamu menunda satu pesan pengguna sambil berkata “sebentar lagi”.') +
        p('Tanda terakhir paling layak dicurigai. Pesan pengguna membawa kemungkinan kabar buruk yang harus dikerjakan, sedangkan angka hanya perlu dirasakan. Tanpa sadar kamu memilih yang lebih ringan.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        p('Kalau kamu sedang berada di momen itu sekarang, jangan mulai dengan berjanji tidak akan membuka dasbor lagi. Janji semacam itu biasanya bertahan sampai nasi habis. Mulailah dengan memberi tanganmu pekerjaan lain.') +
        story('Dari angka ke orang', 'Waktunya hanya contoh. Yang dijaga adalah urutannya: pastikan aman, lalu temui satu manusia.',
          { at: 'Menit 0–2', title: 'Pastikan tidak ada yang rusak', text: 'Buka laporan kerusakan sekali. Coba sendiri memesan satu lapangan sampai selesai.' },
          { at: 'Menit 2–3', title: 'Catat lalu tutup', text: 'Tulis angka dan jamnya di kertas. Tutup tabnya, jangan hanya dipindah.', tag: '65, pukul 09.10' },
          { at: 'Menit 3–8', title: 'Balas satu pesan', text: 'Pilih yang paling lama menunggu. Tanyakan kejadiannya, jangan minta penilaian.', mood: 'up' },
          { at: 'Menit 8–10', title: 'Tentukan kunjungan berikutnya', text: 'Pasang alarm sore. Sampai alarm itu bunyi, angkanya boleh berubah tanpa kamu.', mood: 'up' }) +
        p('Untuk menit ketiga, pesan yang bagus cukup pendek:') +
        quote('“Halo, terima kasih sudah mencoba. Tadi waktu memesan lapangan, ada langkah yang membuat kakak berhenti atau bingung?”') },
      { id: 'balik', title: 'Kalau tanganmu kembali ke sana', body:
        p('Ia akan kembali, mungkin sebelum makan siang. Perlakukan itu sebagai keterangan tentang keadaanmu. Barangkali kamu lelah, atau pekerjaan berikutnya belum jelas bentuknya.',
          'Bila penyebabnya lelah, istirahatlah sungguhan, jauh dari layar. Bila penyebabnya pekerjaan yang kabur, tulis satu tugas kecil dengan kata kerja yang jelas, misalnya “uji pemesanan jam 21.00 untuk hari Minggu”. Kepala yang tahu harus ke mana lebih jarang mencari pelarian.') +
        p('Bila penyebabnya orang lain, misalnya grup keluarga yang terus bertanya sudah berapa, beri mereka jadwal juga. “Nanti sore kukabari ya” menenangkan dua pihak sekaligus. Mereka tahu kapan mendapat kabar, dan kamu tidak perlu membuka dasbor setiap kali ada yang penasaran.') },
      { id: 'kecuali', title: 'Kapan diam sejam perlu dicurigai', body:
        p('Ada diam yang memang gawat. Kalau biasanya pesanan masuk terus pada malam hari lalu mendadak nol, kemungkinan ada yang patah. Perhatikan bedanya: yang berhenti adalah tindakan yang biasanya ramai, pada jam yang biasanya ramai.',
          'Di hari pertama kamu belum punya kata “biasanya”. Jadi cara paling jujur untuk memeriksa adalah mencobanya sendiri dari awal sampai akhir, memakai HP lain dan jaringan lain. Kalau pesanan percobaanmu masuk, jalannya terbuka. Sisanya tinggal menunggu orang datang, dan menunggu terasa lebih ringan sambil membalas pesan.') },
    ],
  },
  {
    no: 3, kind: 'Konsep', slug: 'w12-03-angka-yang-tidak-mengubah-tindakan',
    title: 'Angka yang Tidak Mengubah Tindakan Hanya Memberi Perasaan',
    excerpt: 'Sebelum membuka dasbor, tanyakan apa yang akan kamu lakukan kalau angkanya naik atau turun. Jawabannya memisahkan informasi dari hiburan.',
    tags: ['Metrik', 'Pengambilan keputusan'],
    lead: 'Prakiraan cuaca berguna karena kamu bisa membawa payung. Kalau kamu tidak akan keluar rumah seharian, angka peluang hujan itu hanya cerita tentang langit.',
    sections: [
      { id: 'prinsip', title: 'Dua pertanyaan sebelum melihat', body:
        p('Ada ujian pendek untuk angka apa pun di dasbormu. Sebelum membukanya, jawab dua pertanyaan: ' + b('kalau naik, apa yang akan kulakukan? Kalau turun?'),
          'Bila kedua jawabannya berbeda, angka itu membawa informasi. Bila jawabannya sama, misalnya “ya lanjut kerja seperti biasa”, kamu sedang mencari perasaan. Isinya boleh saja akurat dan grafiknya boleh cantik. Ia tetap tidak menggeser apa pun dalam harimu.',
          'Ujian ini tidak menilai apakah sebuah angka penting secara umum. Ia menilai apakah angka itu penting untukmu, pada saat ini, dengan pilihan yang kamu punya.') +
        p('Jawabannya juga boleh berubah. Jumlah anggota baru mungkin tidak menggerakkan apa pun pada bulan biasa, lalu mendadak penting ketika kamu harus memesan kartu anggota untuk sebulan ke depan. Karena itu ujiannya diulang, terutama setelah rencana kerjamu berganti.') },
      { id: 'contoh', title: 'Dicoba pada dasbor perpustakaan', body:
        p('Misalkan kamu mengelola aplikasi peminjaman buku untuk perpustakaan kota. Dasbornya menampilkan belasan angka. Ambil empat, lalu ajukan dua pertanyaan tadi.') +
        table(['Angka', 'Kalau memburuk', 'Hasil ujian'],
          ['Total unduhan', 'Tidak tahu harus apa', 'Perasaan'],
          ['Peminjaman gagal', 'Cari penyebabnya sekarang', 'Informasi'],
          ['Buku telat kembali', 'Ubah waktu pengingat', 'Informasi'],
          ['Jumlah pengikut akun', 'Tidak ada yang berubah', 'Perasaan']) +
        p('Perhatikan baris ketiga. Angka itu berguna karena di belakangnya ada tuas yang bisa ditarik: waktu pengingat, kalimatnya, atau lama peminjaman. Tanpa tuas, angka yang sama akan pindah ke kelompok perasaan.',
          'Jadi yang membuat sebuah angka bernilai adalah hubungannya dengan sebuah keputusan. Angka dan keputusan itu sebaiknya ditulis berpasangan.') },
      { id: 'kenapa', title: 'Kenapa prinsip ini kuat', body:
        p('Perhatianmu terbatas, sedangkan angka hampir tidak terbatas. Setiap alat analitik menawarkan puluhan grafik sejak hari pertama, dan semuanya digambar dengan ukuran serta warna yang sama meyakinkannya. Tidak ada label kecil yang bertuliskan “ini boleh diabaikan”.',
          'Tanpa saringan, kamu akan memilih berdasarkan rasa. Angka yang menanjak lebih sering dibuka, angka yang menyakitkan dijauhi. Lama-lama dasbor berubah menjadi cermin yang hanya dinyalakan saat kamu sedang tampan.',
          'Menuliskan tindakan lebih dulu juga melindungimu dari alasan yang dikarang belakangan. Kalau sudah ada catatan “bila peminjaman gagal lebih dari lima kali sehari, tunda pekerjaan lain”, kamu tidak perlu berdebat dengan dirimu saat angkanya benar-benar enam. Lima itu contoh. Batas yang pas bergantung pada ramainya perpustakaanmu.') +
        quad('Letakkan angkamu di peta ini', 'Kotak kanan atas layak dilihat berkala. Kotak kanan bawah layak dijadikan peringatan otomatis.', ['Tak ada tindakan', 'Ada tindakan'], ['Berubah pelan', 'Berubah cepat'],
          [['Hiburan', 'Total unduhan sejak awal'], ['Dilihat berkala', 'Buku yang telat kembali'], ['Kebisingan', 'Orang yang sedang daring'], ['Pasang alarm', 'Peminjaman yang gagal']], 1) },
      { id: 'domain', title: 'Prinsip yang sama di depot air', body:
        p('Pemilik depot air isi ulang memeriksa dua hal setiap pagi: sisa air di tandon dan umur saringan. Tandon hampir kosong berarti menelepon pemasok. Saringan melewati batas pakai berarti menggantinya sebelum depot buka.',
          'Ia mungkin juga tahu jumlah galon yang pernah terjual sejak depot berdiri. Angka itu enak diceritakan saat ada tamu. Tetapi ia tidak akan memeriksanya sebelum menyalakan pompa, karena tidak ada pompa yang perlu diatur berdasarkan angka tersebut.',
          'Orang yang bekerja dengan benda nyata sering lebih jeli soal ini. Angka yang mereka pasang di dinding biasanya angka yang membuat seseorang berdiri dari kursi.') +
        p('Perhatikan juga bahwa ia tidak memeriksa tandon setiap lima menit. Tandon sebesar itu tidak mungkin kosong mendadak, kecuali bocor, dan untuk bocor ia akan mendengar suara air. Seberapa sering sebuah angka dilihat mengikuti seberapa cepat keadaannya bisa berubah.') },
      { id: 'retak', title: 'Di mana prinsip ini retak', body:
        p('Jangan memakainya untuk menghapus semua angka yang belum punya tindakan. Ada tiga keadaan yang perlu ruang.',
          b('Sedang menjelajah.') + ' Kadang kamu belum tahu pertanyaannya. Melihat-lihat data selama satu jam bisa memunculkan dugaan baru. Beri waktu khusus, lalu akhiri dengan satu dugaan yang bisa diperiksa.',
          b('Sedang mengumpulkan garis dasar.') + ' Angka hari ini mungkin belum mengubah apa pun, tetapi tiga bulan lagi kamu membutuhkannya sebagai pembanding. Simpan pencatatannya, kurangi menatapnya.',
          b('Sedang butuh perasaan itu.') + ' Setelah kerja panjang, melihat angka bertambah memang menyenangkan. Tidak ada yang salah selama kamu menyebutnya dengan nama yang benar: istirahat.') },
      { id: 'pakai', title: 'Pasang pasangannya', body:
        p('Buka dasbormu dan pilih tiga angka yang paling sering kamu lihat. Di samping masing-masing, tulis kalimat ini: “Kalau turun sampai ___, aku akan ___.”',
          'Angka yang kalimatnya bisa kamu lengkapi dalam satu menit, pertahankan. Angka yang membuatmu diam lama, pindahkan dari halaman depan. Kamu tidak kehilangan datanya. Kamu hanya berhenti membayarnya dengan perhatian setiap pagi.') },
    ],
  },
  {
    no: 4, kind: 'Mitos', slug: 'w12-04-makin-sering-dilihat-makin-cepat-tahu',
    title: 'Mitos: Makin Sering Dilihat, Makin Cepat Tahu',
    excerpt: 'Memeriksa angka setiap lima menit terasa waspada, padahal yang paling sering kamu tangkap adalah goyangan biasa. Pisahkan tugas alarm dan tugas grafik.',
    tags: ['Metrik', 'Pemantauan'],
    lead: 'Coba timbang badanmu dua belas kali sehari. Kamu akan mendapat dua belas angka berbeda, beberapa kepanikan kecil, dan tidak satu pun kabar tentang apakah kamu bertambah sehat.',
    sections: [
      { id: 'masuk-akal', title: 'Kenapa keyakinan ini terasa benar', body:
        p('Dalam banyak urusan, cepat tahu memang menolong. Kebocoran gas yang diketahui lebih awal menyelamatkan rumah. Server yang mati selama dua menit lebih mudah dimaafkan daripada yang mati dua jam. Dari pengalaman seperti itu muncul kesimpulan yang tampak wajar: kalau sering melihat itu baik, lebih sering lagi pasti lebih baik.',
          'Ada juga rasa bertanggung jawab. Orang yang terus menatap dasbor tampak peduli, sedangkan orang yang menutupnya tampak santai. Setelah rilis, tidak ada yang ingin terlihat santai.') },
      { id: 'goyang', title: 'Yang kamu tangkap kebanyakan goyangan', body:
        p('Bayangkan aplikasi tiket bus antarkota yang rata-rata mendapat dua belas pengguna baru per jam. Orang datang sendiri-sendiri, tidak berbaris rapi satu setiap lima menit. Jadi jam yang satu bisa berisi tujuh orang, jam berikutnya tujuh belas, padahal tidak ada apa pun yang berubah pada aplikasimu.',
          'Makin pendek potongan waktunya, makin besar goyangan itu dibanding isinya. Dalam lima menit, rata-ratanya hanya satu orang. Nol, satu, dua, atau tiga orang sama-sama biasa. Kalau kamu menyebut nol sebagai “sepi” dan tiga sebagai “meledak”, kamu sedang memberi nama pada lemparan dadu.') +
        range('Rentang yang masih wajar', 'Gambaran kasar untuk kedatangan acak dengan rata-rata 12 orang per jam. Lebar relatifnya mengecil saat potongan waktunya membesar.', '% dari rata-rata', 300,
          { name: 'Per 5 menit', from: 0, to: 300, note: 'nyaris tak bermakna' },
          { name: 'Per jam', from: 42, to: 158, note: 'masih goyang' },
          { name: 'Per hari', from: 88, to: 112, note: 'pola mulai terlihat' }) +
        p('Kenyataannya lebih goyang lagi, karena orang memesan tiket lebih ramai pada jam istirahat dan menjelang akhir pekan. Membandingkan pukul dua siang dengan pukul delapan malam berarti membandingkan dua kebiasaan manusia yang berbeda.') },
      { id: 'harga', title: 'Harga yang dibayar', body:
        p('Kerugian pertama adalah perhatian yang terpotong. Kerugian kedua lebih licik: goyangan mendorongmu bertindak. Angka sepi satu jam, lalu kamu mengganti judul di toko aplikasi. Sore harinya ramai, dan kamu yakin judul barunya manjur. Malamnya sepi lagi, kamu ganti lagi.',
          'Setelah tiga hari ada enam perubahan dan enam cerita yang meyakinkan. Tidak ada satu pun yang bisa dibuktikan, sebab tidak ada perubahan yang diberi cukup waktu. Kamu bekerja keras mengejar bayangan sendiri.',
          'Kerugian ketiga menimpa tim. Kalau setiap goyangan dibagikan ke grup, orang belajar mengabaikan pesanmu. Ketika nanti ada penurunan yang sungguhan, pesan itu terdengar seperti yang kemarin-kemarin.') },
      { id: 'ganti', title: 'Yang lebih layak dipercaya', body:
        p('Bagi pekerjaannya menjadi dua. Mesin sangat cocok untuk berjaga terus-menerus karena ia tidak bosan dan tidak cemas. Manusia lebih cocok untuk membaca bentuk, dan bentuk hanya muncul kalau dilihat dari agak jauh.') +
        vs('Dari menatap ke berjaga', 'Menatap terus', 'Berbagi tugas',
          ['Buka dasbor untuk mencari kerusakan', 'Peringatan berbunyi saat pembayaran gagal beruntun'],
          ['Bandingkan dengan lima menit lalu', 'Bandingkan dengan hari yang sama pekan lalu'],
          ['Bereaksi pada setiap goyangan', 'Tunggu beberapa hari sebelum menyimpulkan'],
          ['Bagikan setiap kenaikan', 'Kirim satu ringkasan harian']) +
        p('Pilih satu jam tetap untuk melihat pertumbuhan, misalnya pukul sembilan pagi, dan lihat angka satu hari penuh yang sudah lewat. Jam yang sama membuat perbandingannya adil. Hari yang sudah selesai membuatmu tidak menilai pertandingan yang masih berjalan.') },
      { id: 'alarm', title: 'Peringatan juga perlu diuji', body:
        p('Pembagian tugas ini bertumpu pada satu syarat: peringatannya benar-benar berbunyi. Peringatan yang salah alamat lebih berbahaya daripada tidak ada, karena kamu menganggap diamnya sebagai kabar baik.',
          'Uji sekali sebelum mengandalkannya. Buat transaksi yang sengaja gagal di lingkungan uji, lalu lihat apakah pesannya sampai ke HP-mu. Periksa juga siapa penerimanya saat kamu tidur. Setelah itu barulah menutup dasbor menjadi keputusan yang bertanggung jawab.',
          'Atur batasnya supaya tidak cengeng. Satu pembayaran gagal bisa jadi karena saldo kurang. Beberapa kegagalan beruntun dari orang berbeda jauh lebih mencurigakan.') +
        p('Setiap kali peringatan berbunyi tanpa ada yang perlu dikerjakan, longgarkan batasnya atau perjelas syaratnya. Alarm yang terlalu sering salah akan dibisukan, dan yang membisukannya biasanya kamu sendiri pada pukul dua pagi.') },
      { id: 'benar', title: 'Kapan mitos ini benar', body:
        p('Ada jam-jam ketika mata manusia memang harus menempel di layar. Saat kamu membuka versi baru ke sebagian kecil pengguna, saat penjualan tiket mudik dimulai, atau saat peringatan sedang berbunyi dan kamu menguji perbaikannya. Pada waktu itu setiap menit punya keputusan: lanjut, tahan, atau mundur.',
          'Ciri pembedanya sederhana. Kalau kamu bisa menyebut ' + b('keputusan yang akan diambil dalam lima menit') + ', silakan lihat setiap lima menit. Kalau keputusannya baru ada besok, melihatnya besok juga cukup. Goyangannya sudah sempat mengendap, dan kamu sempat menyelesaikan sesuatu di antaranya.') },
    ],
  },
  {
    no: 5, kind: 'Praktik', slug: 'w12-05-hari-pertama-tanpa-menatap-dasbor',
    title: 'Merancang Hari Pertama Tanpa Menatap Dasbor',
    excerpt: 'Satu hari penuh setelah rilis, disusun jam demi jam: alarm yang sudah diuji, dua kali melihat angka, pesan yang dibalas, dan selembar kertas berisi tanda.',
    tags: ['Rilis', 'Produktivitas'],
    lead: 'Menutup dasbor dengan tekad saja biasanya gagal sebelum makan siang. Yang bertahan adalah hari yang sudah disusun sebelum rasa penasarannya datang.',
    sections: [
      { id: 'contoh', title: 'Aplikasi yang kita pakai', body:
        p('Misalnya kamu merilis aplikasi untuk sebuah usaha laundry kiloan. Pelanggan memotret nota, lalu mendapat kabar ketika cuciannya siap diambil. Rilisnya Rabu sore. Kita akan menyusun hari Kamisnya.',
          'Tujuan hari itu ada dua: kerusakan diketahui cepat, dan sebanyak mungkin pengguna awal didengar. Mengetahui jumlah unduhan tiap jam tidak masuk daftar, karena tidak ada keputusan hari Kamis yang bergantung padanya.') +
        p('Rencana ini cocok untuk satu orang atau tim kecil. Alat yang dibutuhkan hanya layanan pelaporan kerusakan, HP yang bisa menerima pesan peringatan, dan selembar kertas.') },
      { id: 'alarm', title: 'Rabu: pasang dan uji alarmnya', body:
        p('Langkah ini dikerjakan sebelum rilis, saat kepalamu masih dingin. Pilih sedikit kejadian yang memang layak membangunkanmu.') +
        table(['Kejadian', 'Batas contoh', 'Yang kamu lakukan'],
          ['Aplikasi tertutup sendiri', 'Mulai menimpa beberapa orang', 'Baca jejak galatnya, tahan peluncuran'],
          ['Foto nota gagal terkirim', '5 kali dalam 15 menit', 'Periksa penyimpanan dan jaringan'],
          ['Kabar “siap diambil” tertahan', 'Lebih dari 10 menit', 'Kirim ulang, kabari pemilik laundry']) +
        p('Lalu picu masing-masing satu kali di lingkungan uji. Matikan jaringannya, kirim foto yang terlalu besar, hentikan pengirim notifikasinya. Lihat apakah pesan peringatan benar-benar muncul di HP-mu, termasuk saat HP itu dalam mode senyap.',
          'Kalau alatmu belum mendukung peringatan otomatis, pakai cara manual yang jelas batasnya: buka laporan kerusakan setiap satu jam, hanya halaman itu, paling lama dua menit.') },
      { id: 'jadwal', title: 'Kamis: susun jamnya', body:
        story('Kamis, dari pagi sampai sore', 'Dua kunjungan ke dasbor, sisanya untuk orang dan perbaikan kecil.',
          { at: '08.30', title: 'Coba sendiri', text: 'Foto satu nota sungguhan, tunggu kabarnya sampai muncul.' },
          { at: '09.00', title: 'Kunjungan pertama', text: 'Lihat angka selama sepuluh menit. Tulis tiga angka di kertas, lalu tutup tabnya.', tag: 'dasbor 1' },
          { at: '09.15', title: 'Balas pesan', text: 'Mulai dari yang paling lama menunggu.', mood: 'up' },
          { at: '11.00', title: 'Telepon pemilik laundry', text: 'Tanyakan apa yang ditanyakan pelanggan di meja depan.', mood: 'up' },
          { at: '13.30', title: 'Satu perbaikan kecil', text: 'Pilih yang aman dan sudah jelas sebabnya. Uji sampai tuntas.' },
          { at: '16.00', title: 'Kunjungan kedua', text: 'Lihat angka lagi, bandingkan dengan catatan pagi, tulis satu kalimat.', tag: 'dasbor 2' }) +
        p('Dua jam kunjungan itu bebas kamu ganti. Yang penting jamnya ditulis malam sebelumnya. Kalau baru ditentukan saat penasaran, jawabannya selalu “sekarang”.') +
        p('Kalimat setelah kunjungan kedua jangan dilewatkan. Contohnya: “41 orang memotret nota, tiga di antaranya gagal karena fotonya gelap.” Kalimat seperti itu memaksa angka berubah menjadi kejadian, dan besok pagi kamu tahu harus mulai dari mana.') },
      { id: 'pesan', title: 'Isi sela-selanya dengan orang', body:
        p('Waktu yang dibebaskan dari dasbor harus punya tujuan, sebab ruang kosong akan menarikmu kembali. Tujuan terbaik pada hari pertama adalah pesan yang masuk. Balas semuanya, termasuk yang hanya berisi jempol.',
          'Untuk pesan jempol, kirim satu pertanyaan ringan: “Nota yang tadi difoto terbaca benar?” Untuk keluhan, minta kejadiannya: sedang apa, di layar mana, HP apa. Tulis jawabannya di satu tempat. Kamu belum perlu memutuskan mana yang dikerjakan. Hari ini kamu baru mengumpulkan.',
          'Kalau tidak ada pesan sama sekali, kamu yang menyapa. Lima pelanggan pertama laundry itu bisa dihubungi lewat pemiliknya, dengan izin mereka.') +
        p('Tutup setiap percakapan dengan ucapan terima kasih, tanpa menjanjikan tanggal perbaikan. Janji yang dibuat saat sedang bersemangat sering menjadi beban pada hari Jumat.') },
      { id: 'tanda', title: 'Kertas berisi tanda', body:
        p('Letakkan selembar kertas di samping laptop. Setiap kali tanganmu bergerak ingin membuka dasbor di luar jadwal, buat satu garis kecil, lalu lanjutkan pekerjaan. Kamu tidak sedang dihukum. Garis itu memindahkan dorongan dari jari ke kertas, dan sering kali itu cukup untuk melewatkannya.',
          'Sorenya, lihat persebarannya. Garis yang menumpuk setelah kejadian tertentu bercerita banyak. Mungkin muncul setiap kali kamu mentok pada satu pekerjaan, atau setiap kali seseorang bertanya “sudah berapa?”. ' + b('Itulah pemicu yang perlu diurus') + ', dan ia lebih mudah diurus daripada rasa ingin tahu secara umum.') },
      { id: 'tempel', title: 'Daftar untuk ditempel', body:
        checks('Hari pertama setelah rilis',
          'Peringatan kerusakan sudah dipasang dan pernah berbunyi saat diuji',
          'Dua jam melihat dasbor sudah ditulis sejak malam',
          'Tab dasbor ditutup, notifikasi angkanya dimatikan',
          'Semua pesan pengguna dibalas sebelum sore',
          'Setiap dorongan membuka dasbor dicatat satu garis',
          'Satu kalimat ringkasan ditulis setelah kunjungan kedua') +
        p('Sesuaikan jika keadaannya berbeda. Kalau aplikasimu memproses uang, tambah kunjungan khusus untuk mencocokkan transaksi. Kalau kamu bekerja berdua, bagi giliran jaga supaya salah satu bisa benar-benar istirahat.',
          'Dan kalau kamu tetap membuka dasbor enam kali, hari itu tidak gagal. Enam dengan catatan masih lebih ringan daripada puluhan tanpa sadar.') },
    ],
  },
  {
    no: 6, kind: 'Refleksi', slug: 'w12-06-apa-yang-kamu-lakukan-sehari-setelah-rilis',
    title: 'Apa yang Kamu Lakukan Sehari Setelah Rilis?',
    excerpt: 'Tidur seharian, menatap angka, atau langsung menulis kode lagi? Pilihanmu pada hari itu bercerita tentang apa yang belum selesai di dalam kepalamu.',
    tags: ['Refleksi', 'Rilis'],
    lead: 'Ada hari aneh yang jarang masuk rencana: hari ketika pekerjaan besarnya sudah lewat, tetapi kamu belum tahu bagaimana cara berhenti.',
    sections: [
      { id: 'ingat', title: 'Pilih satu hari yang nyata', body:
        p('Ingat satu hal yang lama kamu kerjakan lalu akhirnya dilepas ke orang lain. Bisa aplikasi, situs untuk acara pernikahan saudara, sistem absensi di kantor, atau skripsi yang akhirnya dikumpulkan. Pilih satu saja, yang terakhir kalau bisa.',
          'Sekarang mundurkan ingatanmu ke esok harinya. Jam berapa kamu bangun? Benda apa yang pertama kali kamu pegang? Siapa yang kamu ajak bicara, dan tentang apa?',
          'Tulis tiga atau empat kejadian, tanpa menilainya. Kalau ingatanmu kabur, buka riwayat pesan atau galeri foto pada tanggal itu. Tangkapan layar yang kamu kirim pagi itu biasanya jujur.') +
        p('Kalau kamu belum pernah merilis apa pun, pakai hari setelah ujian besar atau setelah acara yang kamu urus sampai malam. Rasa kosongnya mirip, dan caramu mengisinya mungkin juga mirip.') },
      { id: 'baca', title: 'Apa yang diceritakan pilihanmu', body:
        p('Tidak ada cara tunggal yang benar untuk menjalani hari itu. Setiap pilihan masuk akal, dan setiap pilihan menutupi sesuatu.') +
        table(['Yang kamu lakukan', 'Yang mungkin kamu butuhkan', 'Yang mungkin terlewat'],
          ['Tidur seharian', 'Pemulihan yang tertunda', 'Pesan pengguna pertama'],
          ['Menatap angka', 'Kepastian bahwa itu berarti', 'Orang di balik angkanya'],
          ['Menulis kode lagi', 'Rasa memegang kendali', 'Kabar tentang kode yang kemarin'],
          ['Menghilang dari grup', 'Jarak dari penilaian', 'Bantuan dari tim'],
          ['Membalas semua pesan', 'Kedekatan dengan pemakai', 'Istirahatmu sendiri']) +
        p('Lihat kolom tengah lebih lama. Kalau kamu langsung menulis kode, bisa jadi kamu tidak sedang rajin. Mungkin menunggu tanggapan terasa terlalu telanjang, dan menulis kode adalah tempat yang kamu kenal.') +
        p('Kalau kamu menghilang, tanyakan dari siapa. Menghindari grup kerja mungkin berarti kamu takut ada keluhan. Menghindari keluarga mungkin berarti kamu lelah menjelaskan. Jawabannya menunjukkan percakapan mana yang perlu diringankan lebih dulu pada rilis berikutnya.') },
      { id: 'angka', title: 'Angka mana yang paling sering kamu buka?', body:
        p('Hampir selalu ada satu. Jumlah unduhan, jumlah tayangan, jumlah hati, atau nilai yang keluar di portal. Tulis nama angkanya, lalu jawab tiga pertanyaan berikut dengan cepat:') +
        ol('Apa yang kuharapkan muncul di sana?',
          'Siapa yang ingin kuberi tahu kalau harapan itu tercapai?',
          'Kalau angkanya setengah dari harapan, apa yang akan kusimpulkan tentang diriku?') +
        p('Pertanyaan ketiga sering menjadi pusatnya. Kalau jawabanmu “berarti aku tidak berbakat”, wajar sekali tombol itu kamu tekan terus. Kamu sedang menunggu putusan, dan putusan itu tidak pernah selesai dibacakan karena angkanya terus bergerak.',
          'Padahal angka unduhan hari pertama lebih banyak bercerita tentang seberapa luas tautannya tersebar. Ia sangat sedikit tahu tentang mutu kerjamu, dan sama sekali tidak tahu tentang bakatmu.') },
      { id: 'badan', title: 'Tanya badanmu juga', body:
        p('Hari setelah rilis sering dibaca sebagai urusan pikiran, padahal badan ikut menagih. Orang yang kurang tidur beberapa hari akan membaca kabar biasa sebagai kabar buruk. Satu pesan “kok tombolnya di sini ya?” terdengar seperti serangan.',
          'Jadi periksa: berapa jam kamu tidur pada tiga malam sebelumnya? Sudah makan dengan benar? Kapan terakhir berjalan kaki tanpa membawa HP?',
          'Kalau jawabannya mengkhawatirkan, tunda semua kesimpulan. Kamu boleh tetap menjaga aplikasi dari kerusakan, tetapi jangan memutuskan arah besar pada hari itu. ' + b('Keputusan tentang masa depan proyek layak dibuat oleh orang yang sudah tidur.')) },
      { id: 'pembanding', title: 'Hari yang akan kamu syukuri', body:
        p('Bayangkan sebulan setelah rilis berikutnya kamu menengok ke belakang. Apa yang membuatmu lega sudah dilakukan pada hari pertama itu?',
          'Jawabannya jarang berupa “untung aku tahu angkanya setiap lima menit”. Lebih sering seperti ini:') +
        quote('“Untung hari itu aku sempat menelepon dua orang.” “Untung aku tidur dulu sebelum membalas keluhan yang kasar.” “Untung aku menulis ucapan terima kasih ke tim.”') +
        p('Tulis versimu sendiri, dua kalimat saja. Kalimat itu akan menjadi bahan rencana yang lebih baik daripada daftar umum mana pun, sebab ia lahir dari penyesalan dan rasa syukurmu sendiri.') },
      { id: 'langkah', title: 'Satu langkah untuk rilis berikutnya', body:
        p('Buka kalender dan cari tanggal rilis terdekat. Kalau belum ada, pakai perkiraan. Pada hari sesudahnya, buat satu acara berdurasi satu jam dan beri nama sesuai kebutuhanmu: “tidur sampai jam sembilan”, “balas pesan pertama”, atau “makan siang dengan tim”.',
          'Cukup satu. Tujuannya supaya hari itu tidak lagi kosong ketika kamu sampai di sana dalam keadaan lelah.',
          'Lalu bagikan ke satu orang yang biasanya bertanya “sudah berapa yang unduh?”. Minta ia mengganti pertanyaannya menjadi “sudah ngobrol dengan siapa hari ini?”. Pertanyaan yang datang dari luar kadang lebih kuat daripada niat baik yang kamu simpan sendiri.') },
    ],
  },
];
