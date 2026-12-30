import { p, ul, ol, b, quote, table, vs, checks, story, chat, dots, anatomy, fig, row, node, arr, loop } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w47-19-lima-belas-menit-di-bangku-warung',
    title: 'Lima Belas Menit di Bangku Warung Mengalahkan Tiga Hari Utas',
    excerpt: 'Perselisihan yang macet di kolom komentar sering bergerak begitu orangnya duduk berhadapan. Ini yang berubah ketika kalian pindah dari teks ke obrolan.',
    tags: ['Komunikasi', 'Kerja tim'],
    lead: '“Punya lima belas menit? Tanpa laptop.” Kalimat itu pendek, dan mengucapkannya sering lebih berat daripada menulis lima paragraf bantahan.',
    sections: [
      { id: 'ajakan', title: 'Kamu yang berdiri lebih dulu', body:
        p('Utas soal jam salon itu sudah tiga hari umurnya. Kamu ingin jam pilihan pelanggan ditahan selama ia mengisi formulir, rekanmu ingin jam itu diperiksa saat tombol Pesan ditekan. Pagi ini kamu punya balasan baru yang siap kirim. Kamu menutup layarnya dan berjalan ke meja sebelah.',
          'Kalian duduk di bangku depan warung. Rekanmu menyilangkan tangan, jelas bersiap mendengar bantahan berikutnya. Kamu membuka dengan hal lain: “Aku coba sebutkan maksudmu dulu. Koreksi kalau salah.”',
          'Kamu menceritakan jam yang tampak penuh padahal pelanggannya sudah pergi, dan salon kecil yang rugi karena itu. Ia diam sebentar. “Iya. Persis itu.” Tangannya turun. Dari titik ini pembicaraannya berbeda dari semua yang tertulis di utas.') },
      { id: 'berubah', title: 'Apa yang kembali saat kalian bertatap muka', body:
        p('Isi pendapat kalian belum berubah sedikit pun. Yang berubah adalah kecepatan memperbaiki salah paham. Kamu mengernyit, ia langsung berhenti dan mengulang dengan contoh. Di kolom komentar, kernyitan itu tidak terlihat, jadi ia akan meneruskan tiga paragraf di atas dasar yang keliru.') +
        vs('Hal yang sama, dua saluran', 'Di utas', 'Di bangku warung',
          ['Bingung baru ketahuan di balasan berikutnya', 'Bingung terlihat di wajah'],
          ['Setiap kalimat tersimpan dan bisa dikutip', 'Kalimat setengah jadi boleh diucapkan'],
          ['Dibaca seluruh tim', 'Hanya kalian berdua'],
          ['Mengaku ragu terasa mahal', 'Mengaku ragu terasa wajar']) +
        p('Baris ketiga sering diremehkan. Tanpa penonton, orang lebih mudah berkata “aku sebenarnya juga belum yakin”. Kalimat itu jarang muncul di tempat yang bisa dicari orang bertahun-tahun kemudian.') +
        p('Ada juga soal irama. Di utas, satu putaran tanya jawab bisa memakan satu jam, dan selama jam itu kamu menebak-nebak. Di bangku warung, putaran yang sama selesai sebelum gelasmu diletakkan.') },
      { id: 'urutan', title: 'Urutannya menentukan', body:
        p('Pindah tempat saja belum cukup. Dua orang bisa saling memotong di warung sama serunya dengan di layar. Obrolan tadi berjalan karena susunannya: maksud lawan disebut dulu, lalu gantian, baru setelah itu mencari yang belum diketahui.') +
        fig('Jalur obrolan yang tidak berputar', 'Kotak yang disorot biasanya dilewati karena masing-masing merasa sudah paham.',
          row(node('Sebutkan maksudnya', 'sampai ia bilang “iya, itu”', true), arr(), node('Bergantian', 'ia menyebut maksudmu'), arr(), node('Cari satu fakta', 'yang belum kalian punya')),
          loop('Kalau ia menjawab “belum pas”, ulangi langkah pertama. Itu kemajuan.')) +
        p('Kenapa harus maksudnya dulu? Orang yang belum merasa dimengerti akan memakai setiap kesempatan untuk menjelaskan lagi. Selama itu berlangsung, alasan terbaikmu lewat tanpa didengar.') },
      { id: 'telepon', title: 'Satu telepon ke orang yang tahu', body:
        p('Setelah kedua maksud jelas, kalian sadar bahwa sisanya bergantung pada salon. Mana yang lebih sering: dua orang berebut jam yang sama, atau orang batal di tengah jalan? Kalian menelepon pemiliknya.',
          '“Berebut itu cuma Sabtu,” katanya. “Yang sering, orang bilang mau, lalu tidak jadi.”',
          'Satu kalimat, kurang dari semenit. Empat puluh balasan tidak pernah menghasilkannya, sebab tidak satu pun dari kalian pernah menjaga meja depan salon. ' + b('Obrolan yang baik tidak selalu menghasilkan keputusan. Kadang hasilnya adalah pertanyaan yang tepat, beserta nama orang yang bisa menjawabnya.')) +
        p('Tanpa obrolan tadi, telepon itu mungkin tetap terjadi, tetapi dengan pertanyaan yang berpihak: “Pelanggan pasti kesal kan, Bu, kalau jamnya hilang?” Karena kalian sudah tahu apa yang ditakutkan masing-masing, pertanyaannya bisa netral, dan jawabannya bisa dipercaya oleh dua pihak.') },
      { id: 'lakukan', title: 'Mencobanya hari ini', body:
        ol('Pilih satu perselisihan tertulis yang sudah mengulang alasan lama.',
          'Ajak orangnya secara pribadi. Sebutkan durasinya, supaya ajakanmu tidak terdengar seperti sidang.',
          'Tinggalkan laptop. Kalau butuh gambar, bawa kertas.',
          'Buka dengan maksudnya, dalam dua atau tiga kalimat, lalu minta dikoreksi.',
          'Sebelum bubar, sepakati apa yang ditulis di utas dan siapa yang menulis.') +
        p('Langkah terakhir menjaga rekan lain yang tidak ikut. Obrolan yang hasilnya tidak pernah ditulis akan terasa seperti keputusan di balik pintu, dan orang yang berhenti membaca utas tetap tidak tahu ujungnya.') },
      { id: 'batas', title: 'Kapan sebaiknya tetap menulis', body:
        p('Obrolan menguntungkan orang yang cepat bicara. Kalau rekanmu butuh waktu untuk menyusun pikiran, atau bahasa yang dipakai di rapat tidak terlalu ia kuasai, beri tahu topiknya lebih dulu dan biarkan ia membawa catatan.',
          'Kalau jam kerja kalian hampir tidak bertemu, tulisan yang dirangkum rapi lebih adil daripada memaksa seseorang bangun tengah malam. Dan untuk masalah yang menyangkut perlakuan buruk, jejak tertulis serta pihak ketiga lebih melindungi daripada duduk berdua.',
          'Di luar keadaan itu, coba saja. Kerugian terburuknya lima belas menit dan segelas es teh. Bandingkan dengan harga satu hari lagi menunggu notifikasi.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w47-20-duduk-berhadapan-dengan-tangan-bersilang',
    title: 'Ia Duduk di Depanmu dengan Tangan Bersilang',
    excerpt: 'Kalian akhirnya bertemu setelah berhari-hari berdebat lewat tulisan, dan suasananya kaku. Ini cara memakai sepuluh menit pertama supaya tidak jadi ronde baru.',
    tags: ['Komunikasi', 'Konflik kerja'],
    lead: 'Ajakanmu diterima. Bangkunya sempit, minumannya belum datang, dan orang di depanmu tampak seperti sedang menunggu serangan pertama.',
    sections: [
      { id: 'canggung', title: 'Hening sebelum kalimat pertama', body:
        p('Soalnya aplikasi parkir untuk sebuah pasar. Kamu mengusulkan pengunjung membayar saat masuk, ia mengusulkan saat keluar. Selama dua hari kalian saling mengirim alasan, dan sekarang tidak ada lagi layar di antara kalian.',
          'Ia menyilangkan tangan. Kamu merasakan dadamu ikut mengeras. Kepalamu sudah menyiapkan argumen paling kuat, dan ada dorongan untuk mengeluarkannya sekarang, selagi ia belum sempat bicara.',
          'Tahan. Kalimat pertamamu akan menentukan apakah ini obrolan atau lanjutan utas dengan suara.') },
      { id: 'tangan', title: 'Membaca tangan yang bersilang', body:
        p('Sikap itu mudah ditafsirkan sebagai permusuhan. Bisa jadi ia cuma kedinginan, atau memang begitu cara duduknya. Kalaupun ia tegang, alasannya masuk akal: pengalaman terakhirnya denganmu adalah belasan balasan yang membantahnya. Ia berjaga-jaga karena belum tahu kamu datang sebagai siapa.',
          'Jadi jangan menuntut ia santai. Kamulah yang memberi alasan untuk santai, dengan menunjukkan bahwa kali ini kamu datang untuk mendengar.') +
        chat('Dua pembuka untuk pertemuan yang sama', 'Contoh. Pembuka pertama melanjutkan perdebatan, pembuka kedua menggantinya.',
          { who: 'Kamu (versi 1)', text: 'Jadi gini, bayar di depan itu jelas lebih cepat karena...', me: true },
          { who: 'Rekan', text: 'Kan sudah kubalas kemarin.' },
          { who: 'Kamu (versi 2)', text: 'Aku coba sebutkan maksudmu dulu, ya. Koreksi kalau salah.', me: true },
          { who: 'Rekan', text: '... Oke. Silakan.' }) +
        p('Perbedaan kedua versi itu tidak terletak pada kesopanan. Versi pertama meminta ia mendengar lagi hal yang sudah ia baca tiga kali. Versi kedua memberinya sesuatu yang belum pernah ia terima selama dua hari: bukti bahwa tulisannya dibaca. Itu sebabnya jawabannya berubah, walaupun orangnya masih sama tegangnya.') },
      { id: 'tanda', title: 'Tanda obrolan ini mulai melenceng', body:
        ul('Salah satu dari kalian membuka HP untuk mencari kutipan balasan lama.',
          'Kalimat dimulai dengan “kan kamu yang bilang” atau “waktu itu juga”.',
          'Kalian mengangguk terlalu cepat supaya giliran bicara segera datang.',
          'Pembahasan melompat ke kejadian lain dari proyek yang sudah selesai.') +
        p('Tanda ketiga paling licin karena terlihat sopan. Anggukan yang datang sebelum kalimat lawan bicara selesai artinya kamu sedang menunggu, dan ia bisa merasakannya.') +
        p('Kalau salah satunya muncul, tidak perlu membubarkan pertemuan. Cukup sebutkan dengan ringan: “Eh, kita mulai mengulang yang di utas.” Menamai polanya bersama-sama membuat kalian berada di sisi yang sama, menghadapi pola itu. Setelahnya, kembali ke satu pertanyaan sederhana: apa yang paling ia khawatirkan akan terjadi di pasar itu?') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        story('Menit demi menit', 'Contoh untuk perselisihan parkir tadi. Waktunya perkiraan.',
          { at: 'Menit 0', title: 'Akui keadaannya', text: '“Dua hari ini capek juga, ya. Aku ikut bikin panjang.”' },
          { at: 'Menit 1', title: 'Sebutkan maksudnya', text: '“Kamu khawatir orang keberatan bayar sebelum tahu berapa lama mereka di pasar.”' },
          { at: 'Menit 3', title: 'Diam', text: 'Biarkan ia membetulkan. Jangan ditambahi apa pun.', tag: 'bagian tersulit' },
          { at: 'Menit 5', title: 'Ulangi yang dibetulkan', text: '“Oh, jadi masalahnya kembalian di pintu masuk, bukan soal keberatannya.”', mood: 'up' },
          { at: 'Menit 8', title: 'Baru giliranmu', text: '“Boleh aku ceritakan yang kutakutkan dari pintu keluar?”', mood: 'up' }) +
        p('Lihat menit kelima. Tebakanmu di menit pertama meleset, dan itu hasil yang bagus. Selama dua hari kamu membantah soal pengunjung yang keberatan, padahal yang ia pikirkan antrean akibat petugas mencari uang receh. Koreksi kecil itu menjelaskan kenapa balasanmu tidak pernah mengena.') },
      { id: 'kaku', title: 'Kalau ia tetap kaku', body:
        p('Mungkin ia menjawab, “Ya kurang lebih.” Itu tanda sopan bahwa ringkasanmu belum pas. Tanyakan bagian mana yang kurang, lalu tunggu. Jeda beberapa detik terasa panjang bagimu dan sering dibutuhkan olehnya.',
          'Kalau setelah beberapa menit suasananya tidak bergerak, sebutkan apa adanya tanpa menuduh:') +
        quote('“Kayaknya waktunya kurang pas. Aku nggak mau maksa. Besok pagi kita coba lagi, atau kamu mau tulis dulu yang menurutmu belum kutangkap?”') +
        p('Menunda dengan baik lebih berguna daripada memaksakan kesepakatan yang nanti ditarik kembali. Yang penting kalian bubar dengan jadwal berikutnya, supaya tidak otomatis pulang ke utas.') },
      { id: 'sesudah', title: 'Sebelum minumannya habis', body:
        p('Rangkum dengan suara: “Jadi kita sepakat masalah utamanya antrean, dan kita belum tahu jam berapa pasar paling padat.” Minta ia menambahkan. Dua orang bisa meninggalkan obrolan yang sama dengan ingatan berbeda, dan setengah menit ini mencegahnya.',
          'Setelah itu bicarakan hal lain sebentar, apa saja. Hubungan kalian perlu bukti bahwa ia masih ada di luar urusan parkir. Lalu siapkan satu pertanyaan untuk petugas pasar, dan pergi menanyakannya bersama.') +
        p('Pengecualiannya satu: kalau rekanmu pernah merendahkanmu saat hanya berdua, jangan mengulang pertemuan tanpa orang lain. Ajak pimpinan tim atau seseorang yang kalian berdua percaya.') +
        p('Tidak perlu semua urusan selesai di bangku itu. Kalian sudah berpindah dari saling membantah menjadi sama-sama ingin tahu, dan sisanya jauh lebih ringan.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w47-21-orang-mengulang-karena-belum-dimengerti',
    title: 'Orang Berhenti Mengulang Setelah Ia Merasa Dimengerti',
    excerpt: 'Kenapa lawan bicaramu terus mengulang alasan yang sama? Pelajari prinsip menyebut maksudnya lebih dulu, cara melakukannya, dan kapan cara ini gagal.',
    tags: ['Komunikasi', 'Mendengarkan'],
    lead: 'Penumpang yang belum yakin sopir mendengar tujuannya akan menyebutkannya lagi, sedikit lebih keras. Begitu sopir mengulang alamatnya, ia bersandar dan diam.',
    sections: [
      { id: 'prinsip', title: 'Pengulangan adalah permintaan', body:
        p('Ketika seseorang mengatakan hal yang sama untuk ketiga kalinya, kita cenderung menganggapnya keras kepala. Ada pembacaan lain yang lebih sering berguna: ia belum menerima bukti bahwa pesannya sampai.',
          'Bukti itu tidak bisa berupa “iya, paham”. Semua orang mengucapkannya, termasuk yang tidak paham. Bukti yang meyakinkan adalah mendengar isi pikirannya keluar dari mulutmu, dengan kata-katamu, dan ternyata benar.',
          'Maka urutannya: sebutkan maksudnya sampai ia membenarkan, baru sampaikan maksudmu. Urutan ini terasa merugikan karena giliranmu datang belakangan. Kenyataannya, giliran yang datang lebih dulu biasanya jatuh ke telinga yang sedang sibuk menyusun jawaban.') },
      { id: 'kenapa', title: 'Kenapa urutan ini bekerja', body:
        p('Perhatian orang terbatas. Selama ia masih memegang sebuah pesan yang belum tersampaikan, sebagian perhatiannya dipakai untuk menjaga pesan itu agar tidak hilang. Setelah kamu mengambilnya dan menunjukkan bahwa kamu memegangnya dengan benar, tangannya kosong.',
          'Ada keuntungan kedua yang lebih praktis: kamu sendiri sedang diuji. Menyebut maksud orang lain adalah cara cepat mengetahui bahwa pemahamanmu salah. Banyak perselisihan bubar di titik ini, karena ternyata kalian membantah hal yang tidak pernah diusulkan.') +
        dots('Seberapa meyakinkan tanda “aku paham”', 'Titik untuk membandingkan, tanpa pengukuran.',
          ['Mengangguk', 1, 'Bisa berarti apa saja.'],
          ['“Paham, tapi...”', 1, 'Kata setelahnya menghapus kata sebelumnya.'],
          ['Mengulang kata-katanya persis', 2, 'Kamu mendengar, belum tentu mengerti.'],
          ['Menyebut maksud dengan katamu', 4, 'Ia bisa memeriksa dan membetulkan.'],
          ['Menyebut akibat yang ia khawatirkan', 5, 'Ia tahu kamu menangkap alasannya.']) },
      { id: 'contoh', title: 'Contoh: aplikasi laundry', body:
        p('Rekanmu menulis tiga kali bahwa pelanggan harus bisa mengubah alamat antar kapan saja. Kamu menjawab tiga kali bahwa alamat harus dikunci setelah kurir berangkat. Keduanya makin panjang.',
          'Sekarang kamu mencoba: “Maksudmu, kalau pelanggan salah ketik nomor rumah, ia harus bisa membetulkannya tanpa menelepon. Kalau dikunci, cuciannya bisa sampai ke tetangga. Betul?”',
          'Ia menjawab, “Iya, terutama karena banyak yang salah ketik.” Lihat kata “terutama” itu. Ia baru saja mempersempit usulnya sendiri. Ia tidak membela perubahan alamat kapan saja. Ia membela kesempatan memperbaiki salah ketik.',
          'Dari sana solusinya dekat: tampilkan alamat untuk diperiksa sebelum kurir berangkat, dan setelah itu izinkan perubahan lewat pesan ke kurir. Usul itu tidak pernah muncul selama kalian saling mengulang, padahal seluruh bahannya sudah ada.') +
        anatomy('Satu kalimat penyebut maksud', 'Contoh dari kasus laundry. Bagian terakhir membuka pintu untuk dikoreksi.',
          ['Maksudmu, kalau pelanggan salah ketik nomor rumah,', 'Keadaan yang ia bayangkan.'],
          ['ia bisa membetulkannya sendiri,', 'Hasil yang ia inginkan.'],
          ['supaya cucian tidak nyasar.', 'Akibat yang ingin ia cegah.'],
          ['Betul?', 'Undangan untuk membetulkan, tanpa sindiran.']) },
      { id: 'lain', title: 'Di meja kasir dan di rumah', body:
        p('Kasir yang baik mengulang pesananmu sebelum memprosesnya, dan kamu langsung tenang. Petugas darurat mengulang alamat penelepon karena salah satu angka saja berarti pergi ke jalan yang keliru. Pengulangan di sana adalah pemeriksaan.',
          'Di rumah polanya lebih halus. Pasangan yang berkata “kamu nggak pernah bantu” lalu dijawab dengan daftar bantuan minggu lalu akan mengulang kalimatnya lebih keras. Jawaban “kamu capek karena semuanya numpuk di kamu hari ini” sering menghentikan pengulangan itu, bahkan sebelum satu piring pun dicuci.') },
      { id: 'patah', title: 'Di mana ia berhenti bekerja', body:
        ul(b('Dipakai sebagai jurus.') + ' Kalau kamu menyebut maksudnya hanya supaya cepat dapat giliran, nadanya terdengar. Orang akan merasa ditangani.',
          b('Ringkasanmu menyindir.') + ' “Jadi maksudmu keamanan tidak penting?” adalah serangan yang menyamar sebagai ringkasan.',
          b('Ia memang tidak mencari jalan keluar.') + ' Ada orang yang hanya ingin permintaannya dituruti. Setelah ringkasanmu dibenarkan dua kali dan ia tetap menolak membahas pilihan lain, bawa keputusannya ke orang yang berwenang.',
          b('Keadaannya mendesak.') + ' Saat server sedang tumbang, ikuti yang memimpin penanganan. Saling memahami bisa dilakukan sesudahnya.') +
        p('Memahami juga tidak sama dengan setuju. Kamu boleh berkata, “Aku menangkap maksudmu, dan aku tetap memilih yang lain. Alasanku begini.” Kalimat itu jauh lebih mudah diterima setelah bagian pertamanya terbukti.') },
      { id: 'latihan', title: 'Latihan kecil', body:
        p('Hari ini, pilih satu percakapan yang ringan. Sebelum menyampaikan pendapatmu, sebutkan maksud lawan bicaramu dalam satu kalimat dan akhiri dengan “betul?”. Hitung berapa kali jawabannya “betul”, dan berapa kali “kurang lebih, tapi...”.',
          'Kalau yang kedua lebih sering, jangan berkecil hati. Selama ini kamu mungkin sudah menjawab puluhan pendapat yang tidak pernah dimaksudkan orangnya, dan sekarang kamu bisa melihatnya.') +
        p('Lakukan pada percakapan yang ringan lebih dulu, seperti memilih tempat makan atau urutan pekerjaan. Kebiasaan yang baru dipelajari sulit muncul saat kamu sedang kesal, sedangkan kebiasaan yang sudah sering dipakai akan keluar sendiri.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w47-22-mitos-logika-kuat-tulisan-cukup',
    title: 'Mitos: Kalau Logikanya Kuat, Tulisan Saja Cukup',
    excerpt: 'Argumenmu rapi, bernomor, dan lengkap dengan contoh, tetapi rekanmu tidak bergeser. Kenapa logika di atas layar sering kalah oleh nada yang tidak terbaca.',
    tags: ['Komunikasi', 'Code review'],
    lead: 'Enam poin bernomor, dua contoh kode, satu kesimpulan tebal. Kamu membacanya ulang dan mengangguk sendiri. Balasannya datang sejam kemudian: “Terlalu panjang, dan kamu salah paham.”',
    sections: [
      { id: 'terasa', title: 'Kenapa keyakinan ini menarik', body:
        p('Kamu menulis kode setiap hari. Komputer tidak peduli nada bicaramu. Kalau logikanya benar, programnya jalan. Wajar kalau kebiasaan itu terbawa: susun alasannya dengan benar, dan orang akan sampai di kesimpulan yang sama.',
          'Tulisan juga punya kelebihan sungguhan. Ia bisa dirapikan sebelum dikirim, dibaca ulang, dan dicari kemudian. Untuk orang yang gugup berbicara, kolom komentar adalah tempat yang lebih ramah daripada ruang rapat.',
          'Jadi mitos ini berdiri di atas dua hal yang benar. Kekeliruannya ada pada kata “cukup”.') +
        p('Ada sedikit kebanggaan juga di dalamnya. Menulis argumen yang rapi terasa seperti pekerjaan yang matang, sedangkan mengajak bicara terasa seperti jalan pintas orang yang kehabisan alasan.') },
      { id: 'hilang', title: 'Yang tidak ikut terkirim', body:
        p('Misalkan kalian merancang aplikasi apotek. Kamu menulis, “Kenapa stoknya tidak dicek ulang di sini?” Di kepalamu itu pertanyaan sungguhan, kamu memang tidak tahu alasannya. Di layar rekanmu, kalimat yang sama terbaca sebagai teguran.') +
        table(['Yang ada di kepalamu', 'Yang sampai di layar', 'Yang mungkin dibaca'],
          ['Penasaran', '“Kenapa tidak dicek?”', 'Kamu ceroboh'],
          ['Sedang buru-buru', '“Oke.”', 'Aku kesal'],
          ['Ragu dengan usulmu sendiri', 'Tiga paragraf penjelasan', 'Aku yakin sekali'],
          ['Bercanda', '“Berani juga, ya”', 'Sindiran']) +
        p('Tidak ada logika yang rusak di tabel itu. Setiap kalimat benar secara tata bahasa. Yang hilang adalah keterangan tentang cara membacanya, dan pembaca mengisi kekosongan itu dengan suasana hatinya. Setelah dua hari berselisih, suasana hatinya jarang memihakmu.') },
      { id: 'harga', title: 'Harga yang ikut dibayar', body:
        p('Ketika tulisanmu tidak mempan, mitos ini menyarankan satu hal: tulis lebih jelas. Kamu menambah poin ketujuh. Rekanmu harus membaca lebih banyak, menemukan lebih banyak hal untuk dibantah, dan merasa sedang diceramahi.',
          'Biaya lainnya lebih sunyi. Kalau kamu percaya tulisanmu sudah kuat, kesimpulan yang tersisa tentang orang yang tidak setuju hanya dua: ia tidak membaca, atau ia tidak mampu. Dari situ rasa hormat mulai terkikis, padahal bisa jadi ia hanya tersandung satu kata di poin kedua.') +
        chat('Tiga detik yang menghemat tiga paragraf', 'Percakapan contoh, diucapkan langsung.',
          { who: 'Kamu', text: 'Stoknya dicek ulang saat struk dicetak, kan?', me: true },
          { who: 'Rekan', text: 'Tunggu, maksudmu struk kasir atau resep?' },
          { who: 'Kamu', text: 'Oh. Resep.', me: true },
          { who: 'Rekan', text: 'Nah, kalau resep aku setuju.' }) +
        p('Di utas, percakapan itu bisa memakan setengah hari. Rekanmu akan menjawab panjang tentang struk kasir, kamu akan membantahnya, dan baru di balasan keenam salah satu menyadari kalian membicarakan kertas yang berbeda.') },
      { id: 'ganti', title: 'Pembagian tugas yang lebih masuk akal', body:
        vs('Pakai yang cocok untuk pekerjaannya', 'Tulisan kuat untuk', 'Obrolan kuat untuk',
          ['Menjelaskan rancangan yang sudah jelas', 'Meraba hal yang masih kabur'],
          ['Memberi waktu berpikir', 'Meluruskan salah paham'],
          ['Menyimpan hasil keputusan', 'Mencapai keputusan'],
          ['Orang yang berjauhan jamnya', 'Suasana yang sudah panas']) +
        p('Keduanya bergantian. Mulai dengan tulisan pendek supaya semua orang punya bahan yang sama. Kalau mulai berputar, pindah ke obrolan. Setelah ada hasil, kembali ke tulisan. ' + b('Logika yang kuat tetap diperlukan di ketiga tahap itu.') + ' Ia hanya butuh saluran yang membiarkan orang berkata “tunggu, maksudku begini”.') },
      { id: 'uji', title: 'Uji sebelum menulis poin ketujuh', body:
        ol('Bisakah aku menyebut bagian mana yang tidak ia setujui, dengan satu kalimat? Kalau tidak, aku belum tahu apa yang harus dijelaskan.',
          'Apakah poin baru ini menjawab balasannya, atau mengulang poin lama dengan kata lain?',
          'Kalau ia duduk di sebelahku, apakah aku akan mengirim ini, atau langsung bertanya?') +
        p('Pertanyaan ketiga biasanya sudah cukup. Hampir tidak ada orang yang mencetak enam poin bernomor lalu menyerahkannya kepada teman yang duduk di sampingnya.') +
        p('Kalau kamu tetap harus menulis, sertakan petunjuk membacanya. “Aku bertanya karena memang tidak tahu, belum tentu ini salah” menambah sepuluh kata dan mengembalikan nada yang hilang.') +
        p('Pertanyaan pertama juga berguna sebagai pembuka obrolan. “Aku sudah menulis banyak, tapi sadar belum tahu bagian mana yang menurutmu keliru” adalah kalimat yang jujur, dan hampir selalu dijawab dengan lebih tenang daripada poin bernomor apa pun.') },
      { id: 'benar', title: 'Kapan tulisan memang cukup', body:
        p('Sering sekali, sebenarnya. Sebagian besar komentar review selesai dalam satu atau dua balasan: nama yang keliru, kasus kosong yang terlewat, pertanyaan singkat. Mengajak orang ke warung untuk salah ketik hanya membuang waktu semua orang.',
          'Tulisan juga lebih baik ketika kamu perlu bukti yang bisa diperiksa, seperti langkah menghasilkan bug, hasil pengukuran, atau aturan resmi yang harus ditaati. Angka tidak menjadi lebih benar karena diucapkan sambil tersenyum.',
          'Mitos ini baru merugikan ketika suasananya sudah hangat dan kamu tetap percaya bahwa satu paragraf lagi akan menyelesaikannya. Di titik itu, simpan logikamu, berdirilah, dan bawa ia ke meja orangnya.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w47-23-susunan-obrolan-lima-belas-menit',
    title: 'Susunan Obrolan Lima Belas Menit, Menit demi Menit',
    excerpt: 'Panduan siap pakai untuk membahas satu perselisihan berdua: pembagian waktu, kalimat pembuka, contoh aplikasi bengkel yang diisi penuh, dan cara menutupnya.',
    tags: ['Rapat', 'Komunikasi'],
    lead: 'Pasang pengatur waktu lima belas menit, letakkan HP terbalik di meja, dan siapkan satu pertanyaan. Hanya itu perlengkapannya.',
    sections: [
      { id: 'susunan', title: 'Pembagian waktunya', body:
        table(['Menit', 'Yang terjadi', 'Yang dicari'],
          ['1–4', 'Kamu menyebut maksudnya, ia mengoreksi', 'Kalimat “iya, itu”'],
          ['5–8', 'Bergantian, ia menyebut maksudmu', '“Iya, itu” yang kedua'],
          ['9–12', 'Cari satu fakta yang belum kalian tahu', 'Nama orang yang bisa ditanya'],
          ['13–15', 'Pilih, atau sepakati kapan memilih', 'Satu kalimat hasil']) +
        p('Separuh waktunya dipakai untuk saling memahami, sebelum satu pun argumen baru diajukan. Terasa boros? Bagian itulah yang selama ini hilang dari utas kalian. Setelah delapan menit pertama beres, tujuh menit sisanya biasanya terasa longgar.') },
      { id: 'siap', title: 'Sebelum bertemu', body:
        ul('Baca ulang utasnya sekali, cari alasan terbaik dari pihak sana.',
          'Tulis satu kalimat: “Yang sedang kita putuskan adalah ...” Kalau ada dua keputusan, pilih satu.',
          'Kirim ajakan pribadi: “Bisa ngobrol 15 menit soal [topik]? Aku ingin memastikan sudah paham maksudmu.”',
          'Pilih tempat tanpa penonton. Lewat panggilan suara juga bisa kalau kalian berjauhan.') +
        p('Berdua saja itu penting. Orang ketiga, sebaik apa pun niatnya, membuat kalian kembali berbicara untuk didengar.') +
        p('Persiapannya jangan lebih lama daripada obrolannya. Kalau kamu mulai menyusun daftar bantahan, berhenti. Daftar itu akan ikut keluar di menit ketiga, tepat saat kamu seharusnya mendengarkan koreksi.') },
      { id: 'contoh', title: 'Contoh penuh: aplikasi bengkel', body:
        p('Kalian berselisih soal servis motor. Kamu ingin pelanggan menyetujui biaya tambahan lewat aplikasi sebelum mekanik melanjutkan. Rekanmu ingin mekanik cukup menelepon, seperti biasanya.') +
        story('Lima belas menit yang diisi', 'Percakapan contoh dan sudah dipendekkan.',
          { at: 'Menit 1', title: 'Kamu menyebut maksudnya', text: '“Kamu khawatir motornya menganggur karena pelanggan tidak membuka aplikasi.”' },
          { at: 'Menit 3', title: 'Ia mengoreksi', text: '“Dan bengkelnya cuma punya dua tempat angkat. Satu motor menunggu, antrean berhenti.”', tag: 'hal baru' },
          { at: 'Menit 5', title: 'Ia menyebut maksudmu', text: '“Kamu takut pelanggan bilang tidak pernah setuju waktu bayar.”' },
          { at: 'Menit 7', title: 'Kamu membenarkan', text: '“Iya, persis. Aku butuh bukti, caranya terserah.”', mood: 'up' },
          { at: 'Menit 10', title: 'Mencari fakta', text: 'Kalian menelepon bengkel: berapa sering biaya diperdebatkan? “Jarang, tapi sekali kejadian ributnya panjang.”' },
          { at: 'Menit 14', title: 'Memilih', text: 'Mekanik tetap menelepon, lalu mencatat waktu dan jumlah yang disetujui. Pelanggan menerima ringkasannya lewat pesan.', mood: 'up' }) +
        p('Hasilnya lahir dari dua kalimat: “cuma punya dua tempat angkat” dan “aku butuh bukti, caranya terserah”. Keduanya tidak pernah tertulis di utas, karena masing-masing mengira itu sudah jelas.') +
        p('Kalau obrolan ini dijalankan terbalik, kalian akan mulai dari menit keempat belas, dengan dua pilihan yang sama seperti kemarin. Bukti dan antrean tidak akan sempat disebut. Delapan menit pertama itu menambah bahan yang membuat pilihan ketiga mungkin ada.',
          'Perhatikan juga bahwa keputusan akhirnya tidak persis milik siapa pun. Kamu kehilangan tombol persetujuan yang sudah kamu bayangkan, dan rekanmu mendapat satu pekerjaan baru untuk mekanik. Keduanya rela, sebab tahu apa yang dibeli dengan harga itu.') },
      { id: 'macet', title: 'Kalau salah satu bagian macet', body:
        table(['Macetnya', 'Coba katakan'],
          ['Ia membalas ringkasanmu dengan bantahan', '“Sebentar, aku belum minta kamu setuju. Ringkasanku sudah pas?”'],
          ['Kamu sendiri memotong', '“Maaf, lanjutkan. Tadi sampai [bagian].”'],
          ['Muncul topik kedua', '“Itu penting. Kucatat untuk obrolan berikutnya.”'],
          ['Tidak ada yang bisa ditanya', '“Apa percobaan paling kecil yang bisa kita lakukan besok?”'],
          ['Waktu habis, belum ada pilihan', '“Kita putuskan besok jam sepuluh. Sampai saat itu utasnya diam.”']) +
        p('Hormati bunyi pengatur waktunya. Obrolan yang boleh molor tanpa batas akan membuat orang menolak ajakan berikutnya. Kalau memang hampir selesai, minta izin: “Tambah lima menit, boleh?”') },
      { id: 'tutup', title: 'Dua menit untuk menutup', body:
        p('Sebelum berdiri, ucapkan hasilnya dalam satu kalimat dan dengarkan apakah ia membetulkan. Lalu tentukan siapa yang menulis di utas. Contohnya:') +
        quote('“Kami sudah ngobrol. Mekanik tetap menelepon, persetujuannya dicatat dan ringkasannya dikirim ke pelanggan. Alasannya: tempat angkat terbatas, tapi kita tetap butuh bukti. Ada yang keberatan?”') +
        p('Pertanyaan di ujungnya perlu, karena rekan lain tidak hadir. Beri mereka kesempatan menyebut hal yang luput, misalnya bengkel yang tidak punya sinyal bagus di area belakang.') },
      { id: 'kartu', title: 'Kartu untuk dibawa', body:
        checks('Obrolan 15 menit',
          'Satu keputusan saja, sudah tertulis dalam satu kalimat.',
          'Berdua, tanpa laptop dan tanpa penonton.',
          'Aku menyebut maksudnya sampai ia berkata “iya, itu”.',
          'Ia sudah menyebut maksudku.',
          'Kami menemukan satu fakta yang belum diketahui, atau siapa yang tahu.',
          'Ada pilihan, atau ada jam untuk memilih.',
          'Penulis ringkasannya sudah ditunjuk.') +
        p('Susunan ini terlalu besar untuk urusan yang bisa dijawab satu pesan, dan terlalu kecil untuk rancangan yang melibatkan lima bagian sekaligus. Untuk yang kedua, pakai lima belas menit ini hanya guna memilih apa yang dibahas lebih dulu. Coba dalam beberapa hari ini dengan perselisihan yang ringan, supaya kamu sudah terbiasa saat yang berat datang.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w47-24-kalimat-yang-mengubah-suasana-debat',
    title: 'Kalimat Apa yang Dulu Mencairkan Debatmu?',
    excerpt: 'Ingat satu perselisihan tertulis yang selesai begitu kalian bertemu, lalu telusuri kenapa. Panduan refleksi untuk menemukan cara berdamai yang cocok untukmu.',
    tags: ['Refleksi', 'Komunikasi'],
    lead: 'Dua hari saling membalas, lalu selesai dalam waktu merebus mi. Kalau kamu pernah mengalaminya, ada sesuatu di menit-menit itu yang layak kamu ambil kembali.',
    sections: [
      { id: 'ingat', title: 'Panggil lagi kejadiannya', body:
        p('Pilih satu perselisihan yang panjang di tulisan dan pendek saat bertemu. Boleh di tempat kerja, grup keluarga, atau panitia acara kampus. Tulis tiga hal: apa yang diperdebatkan, di mana kalian akhirnya bicara, dan siapa yang memulai.',
          'Jangan buru-buru menyimpulkan “ternyata cuma salah paham”. Kalimat itu benar dan tidak mengajarkan apa pun. Kita mau tahu salah paham tentang apa, dan apa yang membukanya.') +
        p('Kalau ceritanya punya beberapa versi di kepalamu, tulis versi yang paling biasa. Kita cenderung mengingat diri sendiri sebagai pihak yang bijak. Coba tambahkan satu detail yang sedikit memalukan, misalnya balasan yang sekarang ingin kamu hapus. Detail semacam itu biasanya menandai saat utasnya berbelok.') },
      { id: 'tempat', title: 'Di mana obrolannya terjadi?', body:
        p('Tempat sering ikut bekerja tanpa diberi pujian. Perhatikan apa yang ada, dan apa yang tidak ada, di sana.') +
        table(['Tempatnya', 'Yang mungkin menolong', 'Bisa kamu ulang dengan'],
          ['Warung atau kantin', 'Duduk sejajar, ada makanan', 'Ajakan makan, topiknya disebut di awal'],
          ['Di jalan, sambil berjalan', 'Tidak harus saling menatap', 'Berkeliling gedung sepuluh menit'],
          ['Di depan papan tulis', 'Kalian menghadap masalahnya', 'Menggambar bersama sebelum bicara'],
          ['Lewat telepon', 'Nada terdengar, wajah tidak', 'Panggilan suara tanpa kamera']) +
        p('Kalau tempatmu tidak ada di tabel, tanyakan: apakah aku bisa menciptakan keadaan serupa dengan sengaja? Banyak orang menunggu kebetulan bertemu di dapur, padahal kebetulan itu bisa dijadwalkan.') +
        p('Perhatikan pula apa yang hilang dari tempat itu: rekan yang ikut membaca, notifikasi yang berbunyi, kursor yang menunggu diisi. Bisa jadi yang menolong kalian adalah ketiadaan semua itu, dan bangku atau kopinya hanya kebetulan ada.') },
      { id: 'kalimat', title: 'Kalimat mana yang mengubah suasananya?', body:
        p('Ada saat ketika badan kalian mengendur. Coba ingat kalimat tepat sebelumnya. Biasanya pendek, dan sering bukan argumen.') +
        chat('Kalimat-kalimat yang membuka', 'Contoh dari berbagai perselisihan. Cari yang paling mirip dengan punyamu.',
          { who: 'Mengakui', text: 'Iya, bagian itu aku memang belum kepikiran.' },
          { who: 'Bertanya', text: 'Sebenarnya yang paling kamu takutkan apa?', me: true },
          { who: 'Memihak masalahnya', text: 'Kita berdua sama-sama nggak mau kasirnya repot, kan?' },
          { who: 'Meringankan', text: 'Aku capek ngetik. Kamu juga, pasti.', me: true }) +
        p('Jenis kalimatnya memberi petunjuk tentang apa yang kurang waktu itu. Kalau yang membuka adalah pengakuan, utasnya macet karena gengsi. Kalau pertanyaan, macetnya karena maksud yang tidak pernah disebut. Kalau kalimat yang meringankan, mungkin kalian berdua sebenarnya sudah lama ingin berhenti.') +
        p('Tuliskan kalimat itu persis seingatmu. Besok-besok, kamu tinggal meminjamnya.') },
      { id: 'pengucap', title: 'Siapa yang mengucapkannya?', body:
        ul(b('Kamu.') + ' Berarti kamu punya kemampuan itu. Pertanyaannya, apa yang membuatmu menunggu dua hari sebelum memakainya?',
          b('Orang itu.') + ' Ingat lagi rasanya menerima kalimat tersebut. Sudahkah kamu melakukan hal serupa untuk orang lain sejak itu?',
          b('Orang ketiga.') + ' Kalian butuh penengah. Tidak apa-apa. Siapa yang bisa kamu mintai tolong lebih awal lain kali?',
          b('Tidak ada yang ingat.') + ' Mungkin tidak ada kalimat ajaib. Cukup bertemu, dan orang di balik akun itu kembali menjadi orang.') +
        p('Jawaban pertama paling menarik untuk digali. Biasanya kita menunggu karena berharap pihak sana yang memulai. Ia mungkin sedang menunggu hal yang sama di mejanya, dengan alasan yang persis serupa.') },
      { id: 'balik', title: 'Kalau pengalamanmu kebalikannya', body:
        p('Sebagian orang justru selamat berkat tulisan. Obrolannya kacau karena lawan bicaranya cepat dan keras, lalu surel yang tenang akhirnya membuat maksudnya terbaca. Kalau itu kamu, pengalamanmu sama sahnya dan perlu dihargai.',
          'Telusuri dengan pertanyaan yang serupa: apa yang diberikan tulisan saat itu? Waktu untuk berpikir, kesempatan bicara tanpa dipotong, atau bukti yang tidak bisa disangkal? Setelah tahu, kamu bisa memintanya dengan jelas: “Aku lebih runtut kalau menulis dulu. Boleh kukirim ringkasannya, lalu kita bahas lewat telepon?”',
          'Rekanmu tidak bisa menebak kebutuhan itu. Dari luar, orang yang diam di rapat lalu mengirim surel panjang malam harinya bisa terlihat seperti sedang menyimpan kesal.') },
      { id: 'langkah', title: 'Satu langkah: resep pribadimu', body:
        p('Lengkapi tiga baris ini dan simpan di tempat yang mudah kamu temukan saat sedang kesal:') +
        ol('“Tempat yang membuatku lebih mudah mendengar adalah ...”',
          '“Kalimat yang bisa kuucapkan duluan adalah ...”',
          '“Batasku sebelum pindah dari tulisan adalah ... balasan.”') +
        p('Bacakan kepada satu rekan yang sering berselisih denganmu, saat kalian sedang akur, dan tanyakan versinya. Kalian akan punya semacam jalan darurat yang sudah disepakati. Pada perselisihan berikutnya, tidak ada yang perlu mencari pintu dalam gelap.',
          'Jangan mengharapkan resep itu selalu berhasil. Ada perselisihan yang memang butuh orang lain untuk memutuskan. Resep ini cukup berguna kalau ia membuatmu berdiri dari kursi sehari lebih cepat daripada terakhir kali.') },
    ],
  },
];
