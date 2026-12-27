import { p, ul, ol, b, quote, table, vs, checks, story, chat, cycle, range, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w41-19-duduk-sebelum-gambar-selesai',
    title: 'Tarik Kursi ke Meja Desainer Sebelum Gambarnya Selesai',
    excerpt: 'Lima menit di depan coretan bisa menggantikan berhari-hari kerja ulang. Lihat apa yang bisa kamu bawa, tanyakan, dan sepakati selagi semuanya masih murah.',
    tags: ['Desain', 'Kerja tim'],
    lead: 'Coretannya masih abu-abu, kotaknya miring, tulisannya “nama di sini”. Di keadaan yang serba belum itulah pendapatmu paling mudah dipakai.',
    sections: [
      { id: 'kursi', title: 'Datang ketika belum ada yang bisa dinilai', body:
        p('Halaman berikutnya adalah daftar dokter yang praktik hari ini di sebuah rumah sakit. Desainernya baru punya beberapa kotak dan garis. Kamu menarik kursi, dan reaksi pertamanya hampir pasti sama: sedikit menutup layar, lalu berkata, “Belum jadi.”',
          'Justru karena belum jadi, kunjunganmu berguna. Belum ada yang disetujui, belum ada kode yang mengikutinya, dan belum ada orang yang merasa hasil kerjanya sedang diadili. Semua hal di layar itu masih boleh dihapus tanpa rapat.',
          'Kamu datang membawa sesuatu yang tidak ia punya, yaitu bentuk datanya. Buka daftar nama dokter tiruan di laptopmu: ada yang satu kata, ada yang bergelar di depan dan belakang, ada yang spesialisasinya sepanjang satu baris penuh.') },
      { id: 'tempel', title: 'Biarkan datanya yang berbicara', body:
        p('Kamu tidak perlu menjelaskan panjang lebar bahwa kotaknya terlalu sempit. Minta ia menyalin satu nama terpanjang ke coretannya. Tata letaknya langsung berantakan, dan kalian berdua melihatnya pada detik yang sama.') +
        story('Lima menit di depan satu coretan', 'Contoh jalannya percakapan. Perhatikan bahwa keputusan datang setelah sesuatu terlihat rusak.',
          { at: 'Menit 1', title: 'Nama terpanjang ditempel', text: 'Gelar belakang menabrak jam praktik.', mood: 'down' },
          { at: 'Menit 2', title: 'Foto dipindah', text: 'Dari kiri ke atas, supaya nama mendapat lebar penuh.' },
          { at: 'Menit 3', title: 'Spesialisasi turun', text: 'Mendapat baris sendiri di bawah nama.' },
          { at: 'Menit 4', title: 'Satu pertanyaan', text: 'Kalau sepanjang ini, boleh dipotong?', tag: 'kuncinya di sini' },
          { at: 'Menit 5', title: 'Aturannya jelas', text: 'Di daftar boleh, di halaman dokternya jangan.', mood: 'up' }) +
        p('Bandingkan dengan jalan yang biasa. Nama panjang yang sama akan ditemukan juga, hanya beberapa pekan kemudian, oleh petugas pendaftaran, ketika tiga orang sudah selesai mengerjakan bagiannya masing-masing.') },
      { id: 'jawaban', title: 'Jawaban yang tidak bisa diukur dari gambar', body:
        p('“Boleh dipotong di daftar, jangan di halaman dokternya” adalah kalimat pendek dengan alasan di belakangnya. Di daftar, orang sedang mencari satu nama di antara banyak nama, jadi yang penting barisnya mudah dipindai. Di halaman dokter, orang datang untuk memastikan bahwa ini memang spesialis yang ia butuhkan.',
          'Seteliti apa pun kamu mengukur jarak, alasan itu tidak akan muncul dari gambar. Ia ada di kepala orang yang menggambarnya. Begitu kamu mendapatkannya, puluhan keputusan lain ikut terjawab: di daftar mana pun teks boleh diringkas, di halaman rincian teks tampil utuh.',
          'Itulah hasil terbesar dari duduk bersama. Kamu pulang membawa ' + b('cara berpikir di balik gambar') + ', dan gambarnya sendiri menjadi nomor dua.') },
      { id: 'dua-arah', title: 'Kamu juga memberi batas', body:
        p('Kunjungan awal berguna ke arah sebaliknya. Desainer bisa bertanya apakah status “sedang memeriksa pasien” bisa diketahui secara langsung. Kamu tahu bahwa datanya baru berganti setiap beberapa menit. Kalau hal itu disampaikan sekarang, ia menggambar “diperbarui 5 menit lalu”. Kalau disampaikan nanti, ia harus mencabut gagasan yang sudah dijanjikan kepada orang lain.') +
        vs('Yang dibawa masing-masing ke meja', 'Kamu membawa', 'Kamu pulang dengan',
          ['Nama dan teks terpanjang', 'Bagian mana yang boleh mengalah'],
          ['Kolom yang sering kosong', 'Apa yang perlu dikatakan kepada orang'],
          ['Data yang terlambat datang', 'Tampilan yang jujur soal waktunya']) },
      { id: 'tamu', title: 'Bersikap sebagai tamu', body:
        p('Meja itu milik orang yang sedang berpikir. Datang sebentar, minta izin, dan tahan komentar tentang warna, ikon, atau jarak. Semua itu masih akan berubah, dan mengomentarinya membuat orang menyesal memperlihatkan hal yang belum rapi.',
          'Kalau ia berkata sedang tidak ingin diganggu, tanyakan kapan. Sebagian orang butuh waktu sendirian sampai gagasannya cukup kuat untuk dilihat. Menghormati itu akan membuatmu diundang lagi.') },
      { id: 'batas', title: 'Ketika lima menit tidak perlu', body:
        p('Tidak semua layar membutuhkan kunjungan. Kalau rancangannya memakai pola yang sudah kalian sepakati berkali-kali, pesan pendek sudah cukup. Kalau yang digambar hanya spanduk dengan teks tetap, datamu tidak ada hubungannya.',
          'Pilih layar yang isinya datang dari orang lain dan belum pernah kalian buat bentuknya. Di sana, satu kursi yang ditarik pada hari yang tepat menggantikan banyak pesan, dan lima menit kalian berdua lebih berharga daripada tiga hari kerja ulang yang tidak seorang pun sempat rencanakan.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w41-20-belum-jadi-kata-desainer',
    title: '“Belum Jadi,” Katanya Sambil Menutup Separuh Layar',
    excerpt: 'Desainermu sungkan memperlihatkan coretan. Baca arti gerakan itu, lalu isi sepuluh menit pertama agar ia lega sudah membukanya kepadamu.',
    tags: ['Desain', 'Komunikasi'],
    lead: 'Kamu baru sampai di samping mejanya ketika satu jendela di layar buru-buru dikecilkan. Gerakannya cepat, senyumnya agak kaku, dan kamu bertanya-tanya apakah sebaiknya kembali saja.',
    sections: [
      { id: 'gerakan', title: 'Arti gerakan itu', body:
        p('Kamu mungkin melakukan hal serupa ketika seseorang berdiri di belakangmu dan kodemu masih penuh coretan percobaan. Kamu tahu bagian itu akan dibereskan. Orang di belakangmu tidak tahu.',
          'Begitu pula desainer. Coretan kasar memperlihatkan pikiran yang belum selesai, dan orang mudah menyangka ketidakrapiannya sebagai hasil akhir. Mungkin ia pernah mendapat komentar “kok warnanya abu-abu semua?” pada hari ketika warna sama sekali belum ia pikirkan.',
          'Jadi “belum jadi” jarang berarti pergi. Lebih sering artinya: ' + b('tolong jangan nilai ini.') + ' Kalau kamu bisa meyakinkan bahwa penilaian memang tidak kamu bawa, layarnya akan terbuka lagi.') },
      { id: 'pembuka', title: 'Kalimat yang membuka layar', body:
        chat('Di samping meja, layar aplikasi koperasi', 'Alasan datang disebut lebih dulu, dan ukurannya dibuat kecil.',
          { who: 'Desainer', text: 'Eh, belum jadi ini.' },
          { who: 'Programmer', text: 'Justru itu. Aku mau tanya sebelum jadi, lima menit saja.', me: true },
          { who: 'Programmer', text: 'Aku bawa contoh nama anggota yang aneh-aneh. Siapa tahu berguna buat menggambar.', me: true },
          { who: 'Desainer', text: 'Aneh bagaimana?' }) +
        p('Yang bekerja di sana adalah tawaran. Kamu tidak meminta diperlihatkan sesuatu, kamu datang dengan bahan. Rasa ingin tahu pada baris terakhir jauh lebih kuat daripada rasa sungkan pada baris pertama.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        ol(b('Duduk, jangan berdiri di belakangnya.') + ' Posisi sejajar membuatmu terlihat seperti teman kerja. Dari belakang, kamu terlihat seperti pengawas.',
          b('Tanyakan apa yang sedang ia pikirkan.') + ' “Bagian mana yang masih kamu timbang?” Jawabannya memberi tahu di mana bantuanmu diperlukan.',
          b('Buka contoh datanya di layarmu.') + ' Biarkan ia menggulir sendiri. Orang menemukan kejanggalan dengan lebih senang daripada ditunjukkan.',
          b('Diam sebentar.') + ' Kalau ia mulai menyalin satu nama ke coretannya, kamu tidak perlu berkata apa-apa.',
          b('Ajukan satu pertanyaan') + ' tentang apa yang boleh dipotong atau disembunyikan.',
          b('Tutup dan pergi.') + ' Ucapkan terima kasih, tinggalkan contoh datanya, kembali ke mejamu.') +
        p('Langkah keempat paling sulit bagi orang yang terbiasa memecahkan masalah. Kamu melihat kotaknya rusak dan sudah tahu tiga cara membetulkannya. Tahan. Orang yang sedang menggambar biasanya menemukan cara keempat yang lebih cocok.') },
      { id: 'tutup-lagi', title: 'Tanda kamu mulai kelewatan', body:
        ul('Ia kembali mengecilkan jendelanya, atau tangannya lepas dari tetikus.',
          'Jawabannya berubah menjadi “iya nanti” dan “itu belum kupikirkan”.',
          'Kamu sudah menyebut kata “sebaiknya” lebih dari dua kali.',
          'Kalian membahas layar lain yang tidak kamu tanyakan di awal.') +
        p('Begitu satu tanda muncul, sudahi dengan ringan. “Segitu dulu, yang lain bisa menunggu.” Lima menit yang selesai tepat waktu lebih bernilai daripada setengah jam yang membuatnya enggan membuka layar lagi. Kunjungan kedua adalah tujuan sebenarnya dari kunjungan pertama.') },
      { id: 'jauh', title: 'Kalau mejanya di kota lain', body:
        p('Tim yang bekerja berjauhan tidak punya kursi untuk ditarik, tetapi punya padanannya. Kirim contoh datanya lebih dulu dengan pesan yang ringan:') +
        quote('“Dengar-dengar kamu mulai menggambar daftar anggota. Ini 12 nama rekaan yang bentuknya mirip data kita, siapa tahu mau dipakai. Kalau ada coretan sekasar apa pun yang ingin dicek, aku kosong jam dua, sepuluh menit.”') +
        p('Kalau kalian memakai papan gambar bersama, tanyakan dulu apakah ia nyaman kamu membukanya. Melihat kursor orang lain berkeliaran di atas coretan yang belum siap terasa sama seperti didatangi dari belakang.') },
      { id: 'sesudah', title: 'Setelah kamu kembali ke meja', body:
        p('Tulis apa yang disepakati, sependek apa pun, dan kirimkan kepadanya. “Tadi: nama anggota boleh dua baris, nomor anggota selalu utuh.” Itu memberinya kesempatan membetulkan kalau kamu salah tangkap.',
          'Jangan teruskan potret coretannya ke grup. Ia memperlihatkannya kepadamu, bukan kepada semua orang. Satu coretan yang bocor sebelum waktunya bisa menutup layar itu untuk seterusnya, termasuk bagi rekan lain yang belum sempat datang.',
          'Lain kali, coba balikkan keadaannya. Panggil ia ke mejamu ketika kodemu baru setengah jalan dan tampilannya masih berantakan. Memperlihatkan yang belum jadi lebih mudah kalau kedua pihak pernah melakukannya.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w41-21-coretan-mengundang-percakapan',
    title: 'Coretan Kasar Mengundang Percakapan, Gambar Rapi Mengundang Pujian',
    excerpt: 'Tingkat kerapian sebuah gambar ikut menentukan jenis masukan yang kamu terima. Pahami kenapa begitu dan pilih kekasaran yang sesuai kebutuhan.',
    tags: ['Desain', 'Umpan balik'],
    lead: 'Perlihatkan dua gambar dengan masalah yang sama, satu digambar pensil, satu lagi lengkap dengan bayangan dan foto. Komentar yang kamu terima akan berbeda, padahal isinya serupa.',
    sections: [
      { id: 'sinyal', title: 'Kerapian mengirim pesan sendiri', body:
        p('Gambar pensil berkata, “Aku masih bisa berubah.” Gambar yang lengkap dengan foto, warna, dan bayangan berkata, “Aku sudah selesai.” Tidak ada yang menulis kalimat itu, tetapi hampir semua orang mendengarnya.',
          'Akibatnya orang menyesuaikan jawaban. Di depan gambar rapi, mereka berkata “bagus” atau mengusulkan warna yang sedikit lebih gelap, karena hanya itu yang tampak masih terbuka. Di depan coretan, mereka berani berkata, “Kalau yang ini dibuang bagaimana?”',
          'Prinsipnya: ' + b('orang memberi masukan sebesar perubahan yang mereka kira masih mungkin.')) },
      { id: 'harga', title: 'Harga mengubahnya memang berbeda', body:
        p('Dugaan orang itu tidak keliru. Semakin jauh sebuah layar berjalan, semakin banyak hal yang ikut terseret ketika ia diubah.') +
        range('Memindahkan foto ke atas nama', 'Angka contoh untuk satu perubahan yang sama, pada empat waktu berbeda.', 'jam', 24,
          { name: 'Masih coretan', from: 0, to: 1, note: 'cukup dihapus' },
          { name: 'Gambar sudah rapi', from: 2, to: 5, note: 'ukuran lain ikut bergeser' },
          { name: 'Sudah disetujui', from: 5, to: 10, note: 'perlu dijelaskan lagi' },
          { name: 'Sudah dikodekan', from: 12, to: 24, note: 'kode dan pengujian ikut' }) +
        p('Selain jam kerja, ada biaya yang tidak masuk hitungan: keberanian. Mengusulkan perubahan pada layar yang sudah dikerjakan tiga orang membutuhkan nyali yang tidak semua orang punya. Banyak masukan bagus mati di titik ini tanpa pernah terdengar.') },
      { id: 'kapan', title: 'Karena itu, saat terbaik terasa terlalu dini', body:
        p('Kalau dua hal tadi digabung, kesimpulannya agak ganjil. Waktu terbaik bagi programmer untuk melihat rancangan adalah ketika desainernya masih merasa hasilnya belum pantas diperlihatkan. Rasa belum pantas itulah tanda bahwa semuanya masih murah.',
          'Sebaliknya, ketika ia akhirnya merasa siap, sebagian besar kesempatan mengubah hal mendasar sudah lewat. Yang tersisa adalah perbaikan di permukaan.',
          'Ini berlaku juga untukmu. Kalau kamu menunggu sampai kodenya bersih sebelum meminta pendapat tentang pendekatannya, rekanmu hanya akan mengomentari nama variabel.') },
      { id: 'maket', title: 'Arsitek dan maket kardus', body:
        p('Arsitek yang membahas rumah dengan pemiliknya sering membawa maket kardus polos. Dindingnya bisa dicabut dan dipasang lagi. Pemilik rumah yang tadinya hanya mengangguk melihat gambar komputer mulai memindahkan dapur dengan tangannya sendiri.',
          'Maket itu sengaja dibuat tidak indah. Kalau lantainya sudah tampak seperti marmer, percakapan akan bergeser ke jenis marmer, sementara letak kamar mandi yang keliru lolos begitu saja.') },
      { id: 'pakai', title: 'Memilih tingkat kekasaran', body:
        p('Kamu bisa memakai prinsip ini dengan sengaja. Tentukan dulu masukan jenis apa yang dibutuhkan, lalu perlihatkan bentuk yang mengundangnya.') +
        table(['Yang ingin kamu tahu', 'Yang diperlihatkan'],
          ['Apakah susunannya masuk akal', 'Coretan tangan, kotak dan garis'],
          ['Apakah datanya muat', 'Coretan dengan teks terpanjang yang nyata bentuknya'],
          ['Apakah kalimatnya dimengerti', 'Teks lengkap, tampilan polos'],
          ['Apakah kesannya sesuai', 'Gambar rapi dengan warna dan foto'],
          ['Apakah terasa enak dipakai', 'Versi yang bisa ditekan']) +
        p('Baris kedua adalah tempat programmer paling banyak membantu. Coretan boleh kasar garisnya, tetapi datanya harus jujur. Coretan berisi “nama di sini” menyembunyikan masalah yang sama seperti gambar rapi berisi nama pendek.',
          'Kalau kamu hanya punya gambar rapi, sebutkan apa yang masih terbuka: “Warnanya sudah tetap, tolong lihat urutan bagiannya.” Kalimat itu mengembalikan sebagian keberanian yang hilang.') },
      { id: 'retak', title: 'Tempat prinsip ini berhenti berlaku', body:
        p('Tidak semua orang nyaman membaca coretan. Pemilik toko yang belum pernah terlibat membuat aplikasi mungkin hanya melihat garis yang membingungkan, lalu bertanya kapan aplikasinya jadi bagus. Untuk dia, bentuk yang lebih lengkap atau penjelasan sambil menunjuk akan lebih membantu.',
          'Beberapa masalah juga baru muncul saat gambarnya rapi: huruf abu-abu yang sulit dibaca, tombol yang kalah menonjol dari iklan. Coretan tidak bisa mengujinya.',
          'Jadi coretan tidak menggantikan gambar jadi. Ia mendahuluinya. Kalau kamu hanya diajak pada salah satu, mintalah yang lebih awal, karena yang belakangan akan tetap kamu lihat juga.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w41-22-nanti-saja-kalau-final',
    title: 'Mitos: Lihat Desainnya Nanti Saja Kalau Sudah Final',
    excerpt: 'Menunggu versi final terdengar hemat waktu. Padahal begitu kata final diucapkan, setiap masukan berubah nama menjadi permintaan revisi.',
    tags: ['Proses kerja', 'Desain'],
    lead: '“Kabari saja kalau sudah final, biar aku tidak melihat hal yang masih berubah.” Kalimatnya sopan, alasannya rasional, dan biayanya baru terasa dua pekan kemudian.',
    sections: [
      { id: 'hemat', title: 'Hemat menurut hitungan siapa', body:
        p('Alasan menunggu memang masuk akal. Kamu punya pekerjaan lain. Rancangan yang masih bergerak bisa berubah tiga kali sebelum menetap, dan memperhatikan ketiganya terasa seperti membuang waktu. Lebih rapi kalau menerima satu berkas yang sudah pasti.',
          'Hitungan itu hanya memasukkan waktu melihat. Yang belum dihitung adalah waktu membongkar. Misalkan kamu melihat rancangan pendaftaran lomba lari saat sudah final, lalu menyadari bahwa nama klub peserta tidak pernah disediakan tempat. Menambahkannya sekarang menggeser semua bagian di bawahnya, pada gambar yang sudah dipamerkan ke panitia.',
          'Waktu yang kamu hemat di awal hanya seperempat jam. Waktu yang diminta di akhir milik beberapa orang.') },
      { id: 'kata', title: 'Kata “final” mengubah semua yang datang sesudahnya', body:
        p('Kalimat yang sama berganti nama setelah kata itu diucapkan.') +
        vs('Satu masukan, dua nama', 'Sebelum final', 'Sesudah final',
          ['“Nama klubnya ditaruh di mana?”', '“Ada revisi, nama klub belum ada.”'],
          ['Didengar sebagai bantuan', 'Didengar sebagai pekerjaan tambahan'],
          ['Dibalas dengan coretan baru', 'Dibalas dengan pertanyaan kenapa baru sekarang'],
          ['Yang bertanya merasa ringan', 'Yang bertanya merasa sungkan']) +
        p('Rasa sungkan inilah bagian yang paling mahal. Sebagian orang akan memutuskan bahwa masalahnya tidak cukup besar untuk disampaikan, lalu mengakalinya di dalam kode. Akalan itu tidak pernah masuk catatan siapa pun.') },
      { id: 'putaran', title: 'Mengapa mitosnya memperkuat diri', body:
        cycle('Lingkaran menunggu final', 'Setiap putaran membuat putaran berikutnya terasa makin wajar.', 'Final',
          ['Menunggu.', 'Programmer tidak melihat apa pun sampai akhir.'],
          ['Terlambat.', 'Masalah data baru tampak setelah disetujui.'],
          ['Revisi.', 'Desainer merasa pekerjaannya dibuka lagi.'],
          ['Menjaga jarak.', 'Berikutnya ia memastikan lebih rapi sebelum memperlihatkan.']) +
        p('Langkah keempat menarik. Desainer yang lelah menerima revisi wajar kalau berusaha membuat versi finalnya lebih matang. Artinya ia menunggu lebih lama, dan kamu melihatnya lebih terlambat lagi. Kedua pihak sedang memperbaiki keadaan dengan cara yang memperburuknya.') },
      { id: 'ganti', title: 'Lihat lebih awal, dengan porsi kecil', body:
        p('Pengganti mitos ini tidak menuntut kamu hadir di setiap perubahan. Cukup dua kali melihat, masing-masing dengan tujuan berbeda:') +
        ul(b('Saat susunannya baru dicoret.') + ' Bawa bentuk datanya dan cari bagian yang tidak punya tempat. Lima belas menit sudah longgar.',
          b('Sebelum dibawa ke persetujuan.') + ' Periksa apakah keadaan penting sudah terjawab dan apakah ada yang tidak bisa dibangun.') +
        p('Kamu juga tidak perlu ikut memilih warna atau berpendapat tentang gaya. Tawarkan peran yang jelas supaya desainer tahu apa yang akan ia dapat:') +
        quote('“Aku mau lihat sebentar waktu masih coretan. Yang kucek hanya apakah semua datanya punya tempat dan ada yang sulit dibangun atau tidak. Soal tampilannya aku percaya kamu.”') +
        p('Kalimat terakhir itu melegakan. Banyak desainer menunda memperlihatkan karena khawatir dibanjiri selera. Begitu tahu kedatanganmu terbatas, mereka cenderung memanggilmu lebih cepat.') },
      { id: 'final', title: 'Memakai kata “final” dengan lebih jujur', body:
        p('Kata itu masih berguna kalau diberi keterangan. “Final untuk susunan, teks masih bisa berubah” memberi tahu apa yang aman dibangun hari ini. “Final kecuali keadaan kosong” memberi tahu apa yang masih ditunggu.',
          'Kamu bisa membantu dengan bertanya setiap kali kata itu muncul tanpa penjelasan: “Final untuk bagian apa?” Pertanyaan pendek ini sering memunculkan satu hal yang belum pasti, dan lebih baik kamu mendengarnya sebelum membuka kode.') },
      { id: 'benar', title: 'Ketika menunggu memang lebih bijak', body:
        p('Ada saatnya mitos ini benar. Kalau desainer masih membandingkan tiga arah yang sama sekali berbeda, memeriksa muat tidaknya data di setiap arah hanya membuang tenaga. Tunggu sampai satu arah dipilih.',
          'Menulis kode lengkap di atas coretan juga terlalu cepat. Melihat lebih awal berbeda dari membangun lebih awal. Untuk membangun, menunggu susunannya tenang tetap masuk akal, kecuali kamu sengaja membuat percobaan yang siap dibuang.',
          'Lalu ada pekerjaan yang datang dari luar timmu dengan rancangan yang memang tidak bisa diubah, misalnya logo sponsor atau panduan dari lembaga. Di sana kamu bisa menghemat pertanyaan, dan langsung menyiapkan cara terbaik untuk hidup dengan batasnya.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w41-23-agenda-lima-belas-menit',
    title: 'Agenda Lima Belas Menit di Meja Desainer',
    excerpt: 'Lima langkah untuk melihat coretan dan pulang dengan keputusan tertulis. Dicontohkan pada halaman riwayat transaksi, lengkap dengan catatan untuk tiketnya.',
    tags: ['Desain', 'Rapat kecil'],
    lead: 'Kunjungan singkat mudah melebar menjadi obrolan tentang warna. Dengan urutan yang jelas, seperempat jam cukup untuk tahu apa yang dicari orang, apa yang boleh dipotong, dan apa yang harus utuh.',
    sections: [
      { id: 'bekal', title: 'Bekal sebelum menarik kursi', body:
        p('Contoh yang dikerjakan adalah halaman riwayat transaksi di aplikasi koperasi. Anggota membukanya untuk melihat setoran, pinjaman, dan potongan. Desainernya baru punya coretan daftar dengan ikon, keterangan, tanggal, dan jumlah uang.',
          'Siapkan dua hal, tidak lebih. Pertama, contoh isi yang sulit: keterangan transaksi yang sangat panjang, jumlah uang sembilan angka, dan anggota baru yang belum punya transaksi. Kedua, tempat mencatat. Kalau kamu datang tanpa contoh, percakapan akan berputar pada dugaan.') },
      { id: 'agenda', title: 'Lima langkah dan waktunya', body:
        story('Seperempat jam yang terbagi', 'Waktunya perkiraan. Kalau satu langkah melebar, kurangi langkah lain dan jangan tambah durasinya.',
          { at: '0–2', title: 'Minta melihat coretannya', text: 'Apa pun bentuknya. Dengarkan penjelasannya tanpa memotong.' },
          { at: '2–5', title: 'Tanya satu hal', text: '“Orang membuka layar ini untuk mencari apa?”', tag: 'paling penting' },
          { at: '5–9', title: 'Tempel contoh sulit', text: 'Yang terpanjang dulu, lalu yang kosong.' },
          { at: '9–13', title: 'Sepakati yang mengalah', text: 'Mana boleh dipotong, mana harus utuh.' },
          { at: '13–15', title: 'Tulis dan bacakan', text: 'Ia mendengar catatanmu dan membetulkan yang keliru.', mood: 'up' }) +
        p('Langkah kedua sengaja didahulukan sebelum contoh data. Tanpa mengetahui apa yang dicari orang, kalian tidak punya alasan untuk memilih bagian yang mengalah, sehingga pilihannya jatuh pada selera.') },
      { id: 'contoh', title: 'Bagaimana jalannya di halaman riwayat', body:
        p('Jawaban untuk pertanyaan langkah kedua ternyata mengejutkan. Kamu mengira orang membuka riwayat untuk membaca keterangan transaksinya. Desainer menjelaskan bahwa anggota biasanya ingin memastikan satu hal: apakah setoran kemarin sudah masuk. Yang dicari adalah tanggal dan jumlah.',
          'Lalu keterangan terpanjang ditempel: “Potongan simpanan wajib anggota bulan Oktober melalui bendahara unit pasar”. Jumlah uangnya terdorong ke bawah. Karena sudah tahu tujuan orang membuka layar, keputusannya datang dengan cepat: jumlah tetap di kanan dan selalu utuh, keterangan boleh berhenti setelah satu baris.',
          'Terakhir, riwayat kosong. Desainer sempat menggambar ilustrasi besar. Kamu bertanya apa yang sebaiknya diketahui anggota baru di sana. Ia mengganti ilustrasinya dengan kalimat, “Setoran pertamamu akan muncul di sini, biasanya sehari setelah dibayar.”') },
      { id: 'catat', title: 'Catatan yang masuk ke tiket', body:
        p('Keputusan yang hanya diingat akan berubah bentuk dalam beberapa hari. Tulis segera, dalam kalimat yang bisa dipakai oleh orang yang tidak ikut duduk:') +
        table(['Bagian', 'Keputusan', 'Alasan'],
          ['Jumlah uang', 'Selalu utuh, rata kanan', 'Ini yang dicari orang'],
          ['Tanggal', 'Selalu utuh', 'Dipakai mencocokkan setoran'],
          ['Keterangan', 'Satu baris, utuh di rincian', 'Pelengkap'],
          ['Riwayat kosong', 'Kalimat, tanpa ilustrasi', 'Anggota baru perlu tahu kapan terisi'],
          ['Gagal dimuat', 'Belum dibahas', 'Desainer kabari besok']) +
        p('Kolom alasan terlihat seperti tambahan kecil, padahal paling lama gunanya. Orang yang nanti ingin mengubah tampilan akan tahu apa yang ikut hilang. Baris terakhir juga perlu ditulis, supaya hal yang belum selesai tidak terlihat seperti sudah selesai.') },
      { id: 'tahan', title: 'Yang ditahan sampai lain waktu', body:
        p('Selama lima belas menit itu, akan muncul banyak godaan. Ikonnya kurang jelas. Hijaunya terlalu muda. Kamu pernah melihat aplikasi lain yang lebih bagus. Simpan semuanya. Kalian sedang menguji apakah bentuknya sanggup menampung isi, dan warna bisa menyusul.',
          'Kalau ada satu hal di luar agenda yang benar-benar mengganggu, tulis di pojok catatan dan sebutkan di akhir sebagai titipan, tanpa meminta jawaban saat itu.') +
        checks('Sebelum berdiri dari kursi',
          'Aku bisa menyebut untuk apa orang membuka layar ini.',
          'Isi terpanjang dan isi kosong sudah ditempel ke coretannya.',
          'Ada bagian yang disepakati boleh dipotong.',
          'Ada bagian yang disepakati harus selalu utuh.',
          'Hal yang belum terjawab punya nama dan waktu.',
          'Catatannya sudah dibacakan dan dibetulkan.') },
      { id: 'sesuai', title: 'Menyesuaikan agendanya', body:
        p('Kalau layarnya sangat sederhana, langkah kedua dan keempat saja sudah cukup. Kalau rumit, seperti pengajuan pinjaman dengan banyak syarat, jangan memanjangkan pertemuannya. Ambil satu bagian, lalu datang lagi keesokan harinya.',
          'Bila coretannya belum sampai ke tahap berisi data, geser jadwalnya. Agenda ini membutuhkan sesuatu untuk ditempeli. Datang terlalu cepat dengan contoh nama panjang, ketika ia masih menimbang apakah halaman ini perlu ada, hanya akan membuat kalian berdua bingung.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w41-24-kapan-kamu-melihat-desainnya',
    title: 'Kapan Kamu Pertama Kali Melihat Rancangan yang Kamu Bangun?',
    excerpt: 'Saat coretan, saat rapat, atau saat tiketnya tiba? Bandingkan dua proyek dari ingatanmu dan temukan satu titik yang bisa dimajukan.',
    tags: ['Kerja tim', 'Refleksi'],
    lead: 'Ambil layar terakhir yang kamu kerjakan. Bisakah kamu menyebut hari ketika pertama kali melihat gambarnya, dan apa saja yang waktu itu masih boleh berubah?',
    sections: [
      { id: 'titik', title: 'Letakkan titiknya', body:
        p('Pilih yang paling mendekati kenyataan di timmu. Jangan pilih yang tertulis di dokumen proses, pilih yang terjadi pada layar terakhir itu.') +
        table(['Pertama kali melihat', 'Yang masih bisa kamu pengaruhi'],
          ['Sebelum digambar, saat masih dibicarakan', 'Apakah layarnya perlu ada'],
          ['Saat masih coretan', 'Susunan dan tempat setiap data'],
          ['Saat rapat persetujuan', 'Perbaikan kecil, di depan banyak orang'],
          ['Saat tiketnya tiba', 'Cara membangunnya saja'],
          ['Saat layar serupa sudah dirilis tim lain', 'Hampir tidak ada']) +
        p('Tidak ada baris yang memalukan. Banyak tim berada di baris keempat tanpa pernah memilihnya. Biasanya alurnya terbentuk ketika tim masih kecil dan semua orang duduk berdekatan, lalu tidak pernah ditinjau setelah orangnya bertambah.') },
      { id: 'dua', title: 'Bandingkan dua proyek', body:
        p('Sekarang ingat dua pengalaman: satu ketika kamu melihat rancangannya lebih awal, satu ketika kamu melihatnya terlambat. Jawab empat pertanyaan untuk masing-masing.') +
        ol('Berapa kali tampilannya berubah setelah kamu mulai menulis kode?',
          'Hal apa yang mengejutkanmu, dan pada hari keberapa?',
          'Apakah kamu sempat menahan satu masukan karena merasa sudah terlambat?',
          'Bagaimana hubunganmu dengan desainernya setelah proyek itu selesai?') +
        p('Pertanyaan keempat sering memberi jawaban paling jujur. Proyek yang rancangannya terlambat kamu lihat bisa saja selesai tepat waktu. Yang berkurang adalah keinginan kalian untuk bekerja berdua lagi.',
          'Kalau kamu tidak punya contoh melihat lebih awal, itu juga temuan. Kamu belum bisa membandingkan, jadi langkah berikutnya adalah menciptakan satu contohnya.') },
      { id: 'penahan', title: 'Apa yang menahannya tetap di sana?', body:
        dots('Penahan yang mungkin kamu kenali', 'Titiknya hanya gambaran. Beri nilai sendiri untuk timmu, lalu lihat mana yang tertinggi.',
          ['Tidak ada yang mengundang', 4, 'Desainer mengira kamu sibuk.'],
          ['Tidak pernah minta', 4, 'Kamu mengira memang begitu aturannya.'],
          ['Desainernya di tim lain', 3, 'Tidak ada meja untuk didatangi.'],
          ['Pernah kapok', 2, 'Kunjungan terakhir berakhir dengan debat warna.']) +
        p('Dua baris teratas sering terjadi bersamaan, dan itu kabar baik. Keduanya selesai oleh satu kalimat dari siapa pun yang mau lebih dulu mengucapkannya.') },
      { id: 'desainer', title: 'Kalau kamu yang menggambar', body:
        p('Pertanyaan ini juga berlaku dari kursi sebaliknya. Kapan kamu merasa siap memperlihatkan? Apa yang kamu khawatirkan akan terjadi kalau diperlihatkan sehari lebih cepat?') +
        ul(b('“Nanti dikira sudah pasti.”') + ' Beri tanda besar bertuliskan coretan, atau sengaja gambar dengan tangan.',
          b('“Nanti dibilang tidak bisa dibuat.”') + ' Lebih baik terdengar hari ini daripada setelah kamu jatuh cinta pada gagasannya.',
          b('“Nanti semua orang ikut memilih warna.”') + ' Sebutkan pertanyaan yang ingin kamu jawab, dan tolak yang lain dengan sopan.') +
        p('Tunjukkan jawabanmu kepada programmer yang bekerja denganmu. Ia mungkin tidak pernah tahu bahwa komentar ringannya tentang warna dulu membuatmu menunda memperlihatkan layar berikutnya.') },
      { id: 'baca', title: 'Membaca hasilnya', body:
        ul('Titikmu di coretan dan jarang ada kejutan: jagalah. Tulis kebiasaan itu supaya tetap hidup ketika anggota tim berganti.',
          'Titikmu di coretan dan kejutannya tetap banyak: mungkin kamu datang tanpa contoh data, sehingga yang dibahas hanya kesan.',
          'Titikmu di rapat: majukan satu langkah untuk layar yang isinya paling beragam, bukan untuk semuanya.',
          'Titikmu di tiket: cari tahu siapa yang memegang rancangannya sekarang, dan layar apa yang sedang ia kerjakan.') +
        p('Memajukan titik ini punya harga juga. Kamu akan melihat beberapa coretan yang akhirnya dibuang, dan waktu itu tidak kembali. Karena itu pilih layarnya, jangan menghadiri semuanya.') },
      { id: 'langkah', title: 'Satu kalimat untuk dikirim', body:
        p('Pilih satu rancangan yang sedang digambar sekarang, lalu kirim:') +
        quote('“Kamu lagi mengerjakan halaman [nama halaman], ya? Boleh aku intip sepuluh menit selagi masih coretan? Aku bawa contoh datanya.”') +
        p('Catat tanggal hari ini dan bandingkan nanti ketika layarnya selesai: berapa kejutan yang tersisa dibandingkan proyek sebelumnya? Satu perbandingan dari pengalamanmu sendiri akan lebih meyakinkan timmu daripada nasihat siapa pun tentang cara bekerja yang benar.') },
    ],
  },
];
