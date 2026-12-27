import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w43-prolog-ayam-terakhir-yang-terjual-dua-kali',
    title: 'Ayam Terakhir yang Terjual Dua Kali',
    excerpt: 'Enam kotak dan sebelas panah membuat ruangan hening. Dua piring kosong membuatnya ramai. Prolog tentang menerjemahkan hal teknis tanpa merendahkan.',
    tags: ['Komunikasi', 'Keputusan'],
    lead: 'Kamu bisa benar dalam setiap kalimat dan tetap tidak menyampaikan apa pun. Orang di seberang meja akan tersenyum, mengangguk, dan menyetujui sesuatu yang tidak pernah mereka lihat.',
    sections: [
      { id: 'ruang', title: 'Di antara karung beras', body:
        p('Ruang belakang sebuah rumah makan, pagi hari. Pemiliknya duduk di ujung meja, kepala dapur masih memakai celemek, dan dua kasir berdiri karena kursinya kurang. Kamu membuat sistem stok untuk mereka, dan hari ini kamu perlu satu keputusan.',
          'Kamu membuka gambar berisi enam kotak dan sebelas panah, lalu menjelaskan cache lokal, antrean ke server, dan race condition pada stok rendah.') +
        chat('Menit kedua puluh', 'Rapatnya menghasilkan jawaban. Pemahamannya tertinggal entah di mana.',
          { who: 'Kamu', text: 'Ada pertanyaan?', me: true },
          { who: 'Ruangan', text: '(hening)' },
          { who: 'Kamu', text: 'Mau jeda yang sekarang, atau real-time?', me: true },
          { who: 'Pemilik', text: 'Yang menurutmu bagus saja.' }) +
        p('Kamu pulang dengan keputusan di tangan dan rasa tidak enak di perut. Apakah ada orang di ruangan itu yang tahu apa yang baru saja diputuskan?',
          'Tulisan ini mengikuti satu masalah kecil, yaitu ayam terakhir yang bisa terjual dua kali, dari rapat yang hening sampai rapat yang ramai. Ada enam gagasan di sepanjang jalan, dan masing-masing punya artikel lanjutan.') +
        story('Peta perjalanan', 'Masalah teknisnya tidak pernah berubah. Yang berubah hanya cara membicarakannya.',
          { at: '1', title: 'Rapat yang hening', text: 'Persetujuan didapat, pemahaman tidak.', mood: 'down' },
          { at: '2', title: '“Memang susah dijelaskan”', text: 'Kesimpulan yang digugurkan oleh panci santan.' },
          { at: '3', title: 'Istilah sebagai perisai', text: 'Satu pertanyaan pelan membuka lubang yang tidak kamu tahu.', tag: 'titik balik' },
          { at: '4', title: 'Dua piring kosong', text: 'Akibatnya diceritakan, dan semua orang ikut bicara.', mood: 'up' },
          { at: '5', title: 'Gladi di dapur rumah', text: 'Penjelasan diuji sebelum dibawa ke rapat.' },
          { at: '6', title: 'Tiga hal di dalam tas', text: 'Satu gambar, satu akibat, satu pilihan.', mood: 'up' }) +
        p('Kamu bisa membacanya berurutan, atau langsung melompat ke bagian yang paling mirip dengan rapat terakhirmu. Tabel di ujung tulisan membantu memilihnya.') },
      { id: 'hening', title: 'Hening punya dua arti', body:
        p('Orang perlu mengerti sebagian untuk bisa bertanya. Kalau tidak ada satu pun bagian yang tertangkap, yang keluar adalah senyum sopan. Karena itu, ruangan yang hening bisa berarti sangat jelas atau sangat gelap, dan dari depan keduanya terlihat sama.',
          'Keputusan yang lahir dari ruangan gelap tidak kuat menahan beban. Begitu ada pembeli yang marah, pemiliknya akan berkata tidak pernah tahu ada risiko seperti itu. Kamu punya catatan rapat, dan ia tetap benar.') +
        p('Yang bisa membedakannya hanya cerita dari mulut mereka sendiri. Mintalah satu orang menerangkan apa yang akan berubah dalam pekerjaannya besok pagi. Kalau ceritanya lancar, heningnya tadi berarti jelas. Kalau tersendat, kamu masih punya waktu untuk mengulang sebelum keputusannya dipakai.') },
      { id: 'santan', title: 'Pelajaran dari panci santan', body:
        p('Sore itu kamu berkata kepada rekanmu, “Mereka orang rumah makan. Memang susah dijelaskan.” Beberapa hari kemudian kamu berdiri di dapur yang sama, menunggu printer, dan mendengar kepala dapur mengajari juru masak baru. “Kalau apinya besar, santannya pecah. Kuahnya berbutir, pembeli kira basi. Kecilkan, aduk terus.”',
          'Juru masak itu langsung mengecilkan api. Tidak ada istilah, tidak ada gambar. Yang disebut hanya apa yang akan terlihat, siapa yang akan mengeluh, dan apa yang harus dilakukan.',
          'Jadi orang-orang ini setiap hari membahas hal rumit sambil berdiri di depan kompor. Yang asing bagi mereka hanyalah kosakatamu. Sejak anggapan itu bergeser, kamu tidak lagi mencari cara menurunkan materi. Kamu mencari cara bicara dengan sesama ahli dari bidang lain.') },
      { id: 'perisai', title: 'Pertanyaan yang tidak bisa kamu jawab', body:
        p('Sebelum kamu pulang, pemiliknya mendekat. Dengan suara pelan ia bertanya apakah maksudnya ayam yang sama bisa terjual dua kali. Ya, persis itu. Lalu ia bertanya seberapa sering, dan kamu terdiam.') +
        iceberg('Di balik “race condition”', 'Istilahnya benar. Isinya belum pernah kamu periksa.', 'Satu istilah yang tepat',
          'Seberapa sering terjadi', 'Pada menu dan jam berapa', 'Apa yang harus dilakukan kasir', 'Bagaimana uang pembeli dikembalikan') +
        p('Kamu tidak berniat bersembunyi. Itu kata yang kamu pakai setiap hari. Tetapi karena ruangan hening, tidak ada yang tahu bahwa kamu belum punya jawabannya, termasuk dirimu sendiri.',
          'Orang yang paling tahu tentang jam ramai dan porsi terakhir duduk tepat di hadapanmu. Mereka tidak menolong karena tidak tahu bahwa itulah yang sedang dibicarakan.') +
        p('Sejak itu kamu menyiapkan setiap istilah dengan lima pertanyaan: apa yang terlihat, siapa yang terkena, kapan, seberapa sering, dan apa yang harus dilakukan. Baris yang kosong tidak perlu disembunyikan. Bawa ke ruangan sebagai pertanyaan, karena sering kali jawabannya memang ada di sana.') },
      { id: 'piring', title: 'Dua piring di meja kasir', body:
        p('Kamu meminta sepuluh menit lagi. Kali ini tanpa laptop. Dua piring kosong di meja, dan satu kejadian: pukul dua belas ayam tinggal satu, kasir depan menjualnya, kasir samping belum tahu, pembeli kedua sudah membayar, lalu dapur bilang habis.') +
        vs('Informasi yang sama, tokoh yang berbeda', 'Rapat pertama', 'Rapat kedua',
          ['Tokohnya data', 'Tokohnya pembeli yang lapar'],
          ['“Sinkronisasi asinkron”', '“Kabarnya telat, paling lama 15 menit”'],
          ['Semua mengangguk', 'Semua menyela'],
          ['“Terserah kamu”', '“Kalau dipercepat, apa ruginya?”']) +
        p('Mereka bercerita bahwa ini hanya terjadi saat makan siang, hanya pada ayam bakar dan ikan, dan bahwa kasir selama ini berteriak ke samping tetapi kalah oleh kipas angin. Tidak satu pun fakta itu tersimpan di kodemu. Dengan fakta itu, pekerjaanmu mengecil dari “semua stok, sepanjang hari” menjadi “dua menu, dua jam”.',
          'Bahasa sehari-hari ternyata tidak mengurangi ketelitian. “Paling lama lima belas menit” lebih teliti daripada “asinkron dengan jeda”.') },
      { id: 'dapur', title: 'Diuji dulu di rumah', body:
        p('Malam sebelum memilih solusi, kamu mencoba penjelasanmu pada ibumu. “Stoknya seperti surat,” katamu, dan beliau bertanya apakah aplikasinya lambat karena memakai pos. Perumpamaannya kamu buang. Ketika kejadian aslinya yang diceritakan, beliau bisa mengulangnya dengan benar, lalu mengusulkan, “Kenapa tidak disisakan saja beberapa potong?”',
          'Usul itu ikut dibawa. Esoknya pemilik rumah makan memilih dua hal: kabar stok dikirim setiap menit, dan ketika sisa menu tinggal tiga, kasir bertanya ke dapur sebelum menjual.',
          'Harganya disebut di depan. Jual ganda masih mungkin terjadi di dalam jeda satu menit. Kasir sedikit lebih lambat saat ramai. Pada sinyal buruk, kabarnya tetap bisa terlambat. Semua orang memutuskan dengan mata terbuka.') +
        p('Penjelasan sepuluh menit itu kamu siapkan hampir dua jam, dan ada rincian yang harus kamu lepaskan. Rincian itu tidak dibuang. Kamu menuliskannya lengkap untuk rekan yang akan merawat sistemnya, karena dialah yang memang membutuhkannya.') },
      { id: 'tas', title: 'Isi tas yang baru', body:
        p('Dari perjalanan itu, tiga hal layak kamu bawa ke setiap ruangan yang berisi orang di luar bidangmu:') +
        ol(b('Satu gambar') + ' yang dimengerti tanpa keterangan.', b('Satu akibat') + ' yang menyebut siapa, kapan, dan apa yang ia alami.', b('Satu pilihan') + ' dengan harga untuk setiap jawabannya.') +
        p('Lalu tutup dengan “pernah terjadi di sini?”, karena orang lebih mudah bercerita daripada mengaku bingung.',
          'Ada dua pagar yang menjaga agar sederhana tidak berubah menjadi meremehkan. Jangan membuang bagian yang bisa mengubah keputusan, dan jangan memakai nada untuk anak kecil. Di antara sesama teknisi, istilahmu tetap jalan tercepat. Pakailah dengan tenang di sana.') +
        table(['Kalau kamu sering...', 'Mulai dari gagasan'],
          ['Pulang rapat dengan jawaban “terserah”', '1. Rapat yang hening'],
          ['Merasa orang lain sulit mengerti', '2. Memang susah dijelaskan'],
          ['Gugup saat ditanya hal sederhana', '3. Istilah sebagai perisai'],
          ['Tidak mendapat masukan dari pengguna', '4. Dua piring kosong'],
          ['Baru tahu penjelasanmu gagal saat rapat', '5. Gladi di dapur rumah'],
          ['Membawa terlalu banyak bahan', '6. Tiga hal di dalam tas']) +
        p('Orang-orang di ruang belakang itu tidak membutuhkan versi yang lebih rendah dari pengetahuanmu. Mereka membutuhkan pintu masuknya. Setelah pintu itu terbuka, kamu mungkin akan terkejut betapa banyak yang mereka bawa ke dalam.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w43-38-satu-halaman-sebelum-menjelaskan',
    title: 'Satu Halaman untuk Dibaca Sebelum Kamu Menjelaskan',
    excerpt: 'Ringkasan perjalanan dari enam kotak ke dua piring: enam gagasan, kalimat siap pakai, dan daftar periksa sebelum, selama, dan sesudah rapat.',
    tags: ['Ringkasan', 'Komunikasi'],
    lead: 'Buka halaman ini lima belas menit sebelum bertemu orang di luar timmu. Isinya cukup untuk mengubah satu rapat, dan tidak meminta kamu menjadi pembicara ulung.',
    sections: [
      { id: 'jejak', title: 'Jejak satu porsi ayam', body:
        p('Masalahnya: dua kasir, satu ayam terakhir, dan kabar stok yang bisa terlambat lima belas menit. Rapat pertama membahas cache dan panah, lalu berakhir dengan “terserah”. Rapat kedua membahas pembeli yang sudah membayar, lalu berakhir dengan keputusan yang dimengerti.') +
        fig('Yang berubah hanya bahannya', 'Kotak yang disorot adalah tempat arahnya berbelok.',
          row(node('Enam kotak', 'Ruangan hening'), arr(), node('Satu pertanyaan pelan', '“Kejual dua kali?”', true), arr(), node('Dua piring', 'Ruangan ramai'), arr(), node('Keputusan', 'Lengkap dengan harganya'))) +
        p('Tidak ada satu baris kode pun yang berbeda di antara dua rapat itu. Yang bergeser adalah siapa yang bisa ikut berpikir.') +
        p('Pertanyaan pelan di tengah itu layak diingat. Ia datang dari orang yang mengira dirinya ketinggalan, dan ternyata merangkum tiga halaman menjadi satu kalimat. Sediakan tempat untuk pertanyaan seperti itu, sebelum maupun sesudah rapat.') },
      { id: 'enam', title: 'Enam gagasan dalam enam baris', body:
        table(['Gagasan', 'Yang perlu diingat', 'Kalimat siap pakai'],
          ['Hening', 'Bisa sangat jelas, bisa sangat gelap.', '“Besok pagi, apa yang berubah di pekerjaanmu?”'],
          ['Sesama ahli', 'Yang asing hanya istilahmu.', '“Bagian mana yang paling sering salah oleh orang baru?”'],
          ['Perisai', 'Nama yang tepat bisa menutupi celah.', '“Yang itu aku belum tahu. Kamis kukabari.”'],
          ['Akibat', 'Siapa, kapan, apa yang dialami.', '“Pukul dua belas, pembeli kedua sudah bayar, lalu....”'],
          ['Uji ulang', 'Penjelasan dinilai dari cerita yang kembali.', '“Kalau ditanya rekanmu, kamu akan bilang apa?”'],
          ['Tiga hal', 'Satu gambar, satu akibat, satu pilihan.', '“Pernah terjadi di sini?”']) +
        p('Tidak perlu menghafal semuanya. Lingkari satu baris yang paling jarang kamu lakukan, lalu ucapkan kalimatnya sekali pada pertemuan berikutnya.') },
      { id: 'periksa', title: 'Daftar periksa', body:
        checks('Sebelum masuk ruangan',
          'Aku tahu satu keputusan yang dibutuhkan hari ini.',
          'Kata yang hanya dipakai timku sudah diganti atau dicoret.',
          'Aku punya satu kejadian yang menyebut orang dan waktu.',
          'Setiap pilihan punya harga, termasuk pilihan tidak berbuat apa-apa.',
          'Penjelasannya sudah kucoba pada satu orang di luar bidangku.') +
        checks('Selama dan sesudahnya',
          'Aku berhenti bicara ketika mereka mulai bercerita.',
          'Risiko yang tersisa kusebut sebelum mereka memilih.',
          'Seseorang menceritakan ulang keputusannya dengan kata sendiri.',
          'Hal yang belum kutahu punya tanggal jawaban.',
          'Rincian teknis tersimpan untuk rekan yang membutuhkannya.') +
        p('Kalau waktumu hanya cukup untuk satu baris, pilih kejadian yang menyebut orang dan waktu. Baris lain biasanya ikut terbuka setelah ruangan mulai bercerita.') },
      { id: 'jujur', title: 'Dua pagar', body:
        ul(b('Jangan mengurangi kenyataannya.') + ' Ganti katanya, pertahankan angka, syarat, dan bagian yang tidak enak.',
          b('Jangan merendahkan suaranya.') + ' Kalau nadamu berubah seperti bicara kepada anak kecil, berhenti dan ingat siapa yang ahli memasak santan.') +
        p('Pakai seluruh cara ini seperlunya. Di ulasan kode dan obrolan sesama tim, istilah yang tepat menghemat waktu semua orang. Ruangannya yang menentukan.') +
        p('Kalau ragu di tengah pembicaraan, periksa dengan satu pertanyaan: seandainya mereka tahu semua yang aku tahu, apakah mereka akan memilih hal yang sama? Jawaban “mungkin tidak” berarti masih ada yang harus kamu sampaikan.',
          'Kesalahan kecil akan tetap terjadi. Kamu akan kelepasan memakai istilah, atau memilih contoh yang tidak mereka kenali. Tertawalah, ganti dengan kejadian lain, lalu lanjutkan.') },
      { id: 'ukur', title: 'Sampai mana kamu sekarang?', body:
        p('Ingat pertemuan terakhir dengan orang di luar bidangmu, lalu cari baris yang paling mirip:') +
        ul(b('Mereka diam dan setuju.') + ' Hubungi satu orang dan tanyakan apa yang ia tangkap. Masih sempat.',
          b('Mereka bertanya hal dasar.') + ' Bagus, ada pegangan. Lain kali letakkan kejadiannya di kalimat pertama.',
          b('Mereka bercerita panjang.') + ' Kamu sudah membuka pintunya. Sekarang latih menutupnya dengan keputusan yang jelas.',
          b('Mereka membantah pilihanmu.') + ' Mungkin itu tanda terbaik. Orang hanya bisa membantah hal yang mereka mengerti.') },
      { id: 'langkah', title: 'Satu langkah saja', body:
        p('Ambil satu istilah yang sering kamu ucapkan. Tulis satu kalimat tentang apa yang dialami orang ketika hal itu terjadi, tanpa menyebut istilahnya. Bacakan kepada seseorang di rumah, lalu minta ia menceritakannya kembali.') +
        quote('“[Waktu], [siapa] sedang [melakukan apa], lalu [yang terjadi].”') +
        p('Kalau ceritanya kembali dengan utuh, bawa kalimat itu ke rapat berikutnya. Kalau melenceng, kamu baru saja mendapat perbaikan gratis.',
          'Dan kalau ia balik bertanya, “Lho, kenapa tidak begini saja?”, ambil pena. Mungkin itu usul yang selama ini tidak terpikir oleh siapa pun di timmu.') },
    ],
  },
];
