import { p, ul, ol, b, quote, table, vs, checks, story, chat, receipt, cycle, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w42-prolog-voucher-yang-pulang-lima-kali',
    title: 'Voucher yang Pulang Lima Kali',
    excerpt: 'Satu fitur voucher, lima catatan QA, dan uang lima puluh ribu yang kembali menjadi delapan puluh ribu. Prolog tentang programmer dan orang yang menguji kodenya.',
    tags: ['QA', 'Kerja tim'],
    lead: 'Di setiap tim ada orang yang pekerjaannya menemukan kekuranganmu, dan ia dibayar untuk melakukannya dengan baik. Hubungan kalian bisa menjadi yang paling melelahkan di kantor, atau yang paling berguna.',
    sections: [
      { id: 'senin', title: 'Tiket yang kamu kira sudah selesai', body:
        p('Hari Senin kamu menutup tiket berjudul “Pakai voucher saat bayar”. Orang memilih voucher, totalnya berkurang, lalu ia membayar dengan saldo di aplikasi. Rapi. Kamu bahkan sudah membuka tiket berikutnya.',
          'Sepekan kemudian tiket itu masih ada di papanmu, dengan angka lima kecil di pojoknya. Lima kali dibuka lagi. Catatan terakhir dari QA berbunyi: voucher yang sudah lewat masa berlakunya masih bisa dipakai kalau jam HP dimundurkan. Kamu membacanya berulang-ulang sambil bertanya dalam hati, siapa yang memundurkan jam HP demi potongan harga?',
          'Tulisan ini mengikuti tiket itu sampai benar-benar selesai. Sepanjang jalan ada enam gagasan tentang bekerja bersama orang yang menguji kodemu, dan setiap gagasan punya artikel lanjutan.') +
        story('Peta perjalanan', 'Kodenya berubah beberapa kali. Cara membaca catatannya hanya perlu berubah sekali.',
          { at: '1', title: 'Dibuka lagi', text: 'Angka lima terasa seperti nilai merah.', mood: 'down' },
          { at: '2', title: 'Menghitung keluhan', text: '“Dia cari-cari kesalahan” diperiksa satu per satu.' },
          { at: '3', title: 'Uji yang selalu lolos', text: 'Satu jam di jalan lurus, empat menit di jalan bengkok.' },
          { at: '4', title: 'Tiga angka di kertas', text: 'Bug besar ditemukan sehari sebelum terbit.', tag: 'titik balik' },
          { at: '5', title: 'Dua puluh menit di awal', text: 'Pertanyaan datang sebelum kodenya ada.', mood: 'up' },
          { at: '6', title: 'Lebih dari “oke”', text: 'Satu kalimat yang menyebut akibat yang dicegah.', mood: 'up' }) },
      { id: 'lima', title: 'Angka lima dan isi di baliknya', body:
        p('Yang pertama terasa adalah malu. Tiket yang kembali terlihat oleh seluruh tim, dan angkanya tidak menjelaskan apa-apa. Lima bisa berarti kamu ceroboh. Lima juga bisa berarti fiturnya menyentuh banyak keadaan yang belum pernah dibicarakan siapa pun.',
          'Coba baca kelimanya sebagai satu daftar. Voucher tertinggal di keranjang kosong. Total menjadi minus. Ketukan ganda memasang dua voucher. Mundur dari halaman bayar menghanguskan voucher. Lalu soal jam. Setiap catatan menunjuk tempat yang berbeda, dan bersama-sama mereka menggambar peta fitur yang jauh lebih luas daripada judul tiketnya.',
          'Tiket yang kembali membawa kabar. Kamu boleh kesal dengan kurirnya sebentar, asalkan paketnya tetap dibuka.') },
      { id: 'hitung', title: 'Keluhan yang gugur saat dihitung', body:
        p('Siangnya kamu mengeluh kepada seorang rekan di warung nasi. Kalimatmu mantap, sampai ia bertanya balik.') +
        chat('Percakapan di meja makan', 'Satu pertanyaan pendek, dan keyakinannya mulai bocor.',
          { who: 'Kamu', text: 'Dia cari-cari kesalahan.', me: true },
          { who: 'Rekan', text: 'Empat yang sebelumnya juga?' },
          { who: 'Kamu', text: 'Ya. Eh, sebagian.', me: true }) +
        p('Kembali ke meja, kamu membuka riwayatnya dengan niat membuktikan bahwa kamu benar. Keranjang kosong, itu bug. Total minus, itu bug, dan agak memalukan. Ketukan ganda, orang memang sering begitu. Mundur dari halaman bayar, kamu sendiri melakukannya hampir setiap hari.',
          'Tinggal soal jam. Ternyata masa berlaku voucher diperiksa di aplikasi, memakai jam HP, dan server tidak memeriksanya lagi. Orang tidak perlu berniat curang. HP yang jamnya salah setel sudah cukup untuk menolak voucher yang sah. Lima dari lima.',
          'Rasa lelahmu tidak hilang karena itu, dan memang tidak harus. Lelah dikoreksi dan salah dikoreksi adalah dua hal yang berbeda. Kamu boleh merasakan yang pertama tanpa menuduh orang lain melakukan yang kedua.') },
      { id: 'lurus', title: 'Satu jam di jalan yang sama', body:
        p('Kamu bertekad tidak akan ada yang keenam. Pemeriksaan tanggal kamu pindahkan ke server, lalu kamu menguji sendiri selama satu jam. Pilih voucher, bayar, berhasil. Pilih yang lain, bayar, berhasil. Yang kedaluwarsa, ditolak. Semuanya hijau.',
          'Empat menit setelah kamu menyerahkannya, QA memegang dua HP. Satu voucher, dua pembayaran, dan keduanya berhasil.') +
        vs('Dua cara memakai fitur yang sama', 'Satu jammu', 'Empat menitnya',
          ['Berjalan maju sampai selesai', 'Mundur di tengah jalan'],
          ['Satu orang, satu HP', 'Dua HP pada saat yang sama'],
          ['Satu ketukan yang sabar', 'Ketukan orang terburu-buru'],
          ['Mencari bukti bahwa ia jalan', 'Mencari cara ia rusak']) +
        p('Kamu tidak malas. Kamu menguji cerita yang sama dengan cerita yang ada di kepalamu ketika menulis kodenya, jadi tentu saja hasilnya selalu cocok. Menambah satu jam lagi di jalan itu tidak akan menolong. Yang kurang adalah belokan.',
          'Ada kerumitan lain yang baru terlihat sekarang. Setiap temuan berarti membongkar sesuatu yang sudah kamu anggap rapi, lalu menunggu giliran diuji lagi. Satu putaran memakan satu hari. Yang membuatnya lama adalah urutan kerja kalian, karena setiap pertanyaan baru boleh datang setelah semuanya selesai.') },
      { id: 'kamis', title: 'Kamis sore, tiga angka', body:
        p('Sehari sebelum terbit, urusan dua HP sudah beres dan catatan rilisnya setengah jadi. QA berdiri di samping mejamu dan berkata, “Jangan terbit dulu.” Di buku kecilnya ada hitungan tangan.') +
        receipt('Satu pesanan yang dibatalkan', 'Angkanya contoh. Periksa sendiri baris terakhirnya.', 'saldo bertambah 30.000 dari udara',
          ['Harga belanja', '80.000'],
          ['Potongan voucher', '30.000'],
          ['Dibayar dari saldo', '50.000'],
          ['Pesanan dibatalkan, saldo kembali', '80.000']) +
        p('Vouchernya ikut kembali, jadi langkahnya bisa diulang sampai bosan. Dan letak masalahnya mengejutkan: kode pembatalan dibuat berbulan-bulan sebelum ada voucher. Dulu harga pesanan selalu sama dengan uang yang dibayar, sehingga mengembalikan harga pesanan memang benar. Fitur barumu membuat anggapan itu tidak berlaku lagi, tanpa mengubah satu baris pun di sana.',
          'Kamu bertanya bagaimana ia bisa terpikir untuk membatalkan. Jawabannya sederhana. Orang yang memakai voucher juga bisa berubah pikiran.',
          'Malam itu lima catatan lama kamu baca sekali lagi. Kalimatnya masih sama persis, dan nadanya terdengar lain.') },
      { id: 'awal', title: 'Pertanyaan yang sama, dimajukan', body:
        p('Memperbaiki pembatalannya hanya butuh sehari. Rilisnya mundur beberapa hari, dan kamu harus menjelaskan alasannya kepada atasan. Setelah semuanya reda, tersisa satu pertanyaan yang mengganggu: kalau QA sebagus itu dalam bertanya, kenapa ia baru diajak bicara setelah kodenya jadi?',
          'Untuk fitur berikutnya, kirim saldo ke teman, kamu membawa selembar kertas dan duduk bersamanya dua puluh menit. Ia bertanya apa yang terjadi kalau penerima sudah menutup akun, kalau dua kiriman datang bersamaan padahal saldonya cukup untuk satu, dan fitur lama mana yang ikut membaca angka saldo. Dari sembilan pertanyaan, dua mengubah rancanganmu. Biayanya satu kotak yang dicoret.',
          'Harganya tetap ada. Antrean uji milik orang lain sempat menumpuk, kodenya dimulai sehari lebih lambat, dan beberapa pertanyaan harus menunggu bagian keuangan. Tiketnya pun masih kembali dua kali, untuk hal yang memang baru terlihat setelah aplikasinya bisa disentuh. Yang berkurang adalah kejutan besar pada hari terakhir.') },
      { id: 'terima', title: 'Kalimat yang menutup lingkaran', body:
        p('Dulu setiap temuan kamu balas dengan “oke”, kadang tanpa titik. Sekarang kamu mencoba satu kalimat yang lebih panjang: “Makasih, yang ini akan membuat orang bisa menggandakan saldo. Aku tidak terpikir soal pembatalan.”',
          'Kalimat itu tidak bisa ditulis sebelum kamu mengerti bug-nya. Penemunya jadi tahu temuan mana yang paling berarti, dan siapa pun yang membuka tiketnya tahun depan ikut belajar. Tidak semua catatan memerlukannya. Salah ketik cukup diperbaiki lalu ditutup, dan kalau kamu tidak setuju, sampaikan alasanmu dengan terang.') +
        table(['Kalau yang kamu rasakan...', 'Mulai dari gagasan'],
          ['Perut menegang setiap tiket dibuka lagi', '1. Dibuka lagi'],
          ['Yakin QA mengada-ada', '2. Menghitung keluhan'],
          ['Sudah menguji lama, tetap ada yang lolos', '3. Uji yang selalu lolos'],
          ['Rilis sering ditahan di hari terakhir', '4. Tiga angka di kertas'],
          ['Temuan selalu datang setelah semuanya jadi', '5. Dua puluh menit di awal'],
          ['Balasanmu di tiket hanya satu kata', '6. Lebih dari “oke”']) +
        p('Kalau kamu sendiri yang menguji, baca juga dari kursimu. Di seberang catatan yang kamu tulis ada orang yang sedang belajar memisahkan rasa lelah dari rasa dituduh. Satu kalimat tentang akibat, di awal catatanmu, membuat pekerjaannya jauh lebih ringan.',
          'Kode voucher itu akhirnya terbit. Tidak ada pelanggan yang tahu bahwa saldonya hampir bisa digandakan, dan tidak ada yang mengirim ucapan selamat. Kabar bagus dari kerja sama seperti ini memang sering berbentuk hari Jumat yang biasa saja.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w42-38-satu-halaman-saat-tiket-kembali',
    title: 'Satu Halaman untuk Dibuka Saat Tiketmu Kembali',
    excerpt: 'Ringkasan enam gagasan tentang bekerja bersama QA: kalimat siap pakai, daftar periksa sebelum menyerahkan kode, dan satu langkah kecil untuk dimulai hari ini.',
    tags: ['Ringkasan', 'QA'],
    lead: 'Simpan halaman ini untuk hari ketika pemberitahuan “dibuka kembali” muncul dan jarimu sudah bersiap membantah. Membacanya lebih cepat daripada menulis bantahan.',
    sections: [
      { id: 'inti', title: 'Yang berubah dan yang tetap', body:
        p('Fitur voucher itu dikembalikan lima kali, ditahan sehari sebelum terbit, lalu selesai tanpa keributan. QA melakukan hal yang sama dari awal sampai akhir: mencoba, mencatat, bertanya. Pergeserannya ada pada waktu pertanyaan itu datang dan cara catatannya dibaca.') +
        fig('Dari akhir ke awal', 'Kotak yang disorot adalah tempat pertanyaan paling murah dijawab.',
          row(node('Rancangan', 'jawaban berupa coretan', true), arr(), node('Kode jadi', 'jawaban berupa bongkar pasang'), arr(), node('Sudah terbit', 'jawaban berupa permintaan maaf'))) +
        p('Kalau kamu hanya sempat mengingat satu hal dari halaman ini, ingat gambar itu. Pertanyaan QA hampir selalu akan datang. Yang bisa kamu atur hanyalah harganya.',
          'Sisa halaman ini berisi cara mengatur harga itu, mulai dari kalimat yang bisa langsung diucapkan sampai daftar yang bisa dicentang sebelum kamu menekan tombol serahkan.') },
      { id: 'enam', title: 'Enam gagasan dan kalimatnya', body:
        table(['Gagasan', 'Yang perlu diingat', 'Kalimat siap pakai'],
          ['Tiket kembali', 'Baca isinya sebagai satu daftar.', '“Kelima catatan ini tersebar atau mirip?”'],
          ['Rasa kesal', 'Lelah belum tentu berarti salah dikoreksi.', '“Berapa yang benar-benar berlebihan?”'],
          ['Menguji sendiri', 'Kamu cenderung mengulang cerita di kepalamu.', '“Bagaimana kalau ia mundur di sini?”'],
          ['Kode lama', 'Fitur baru bisa menggugurkan anggapannya.', '“Siapa lagi yang membaca angka ini?”'],
          ['Sejak awal', 'Dua puluh menit sebelum kode pertama.', '“Aku belum mulai. Menurutmu bisa rusak di mana?”'],
          ['Terima kasih', 'Sebut akibat yang dicegah.', '“Kalau ini lolos, orang akan....”']) +
        p('Cari baris yang paling jarang kamu lakukan. Biasanya itu juga baris yang paling cepat terasa hasilnya, karena belum pernah dicoba. Pakai kalimatnya apa adanya dulu, lalu ganti dengan gaya bicaramu sendiri setelah dua tiga kali.') },
      { id: 'periksa', title: 'Dua daftar untuk dicentang', body:
        checks('Sebelum menyerahkan ke QA',
          'Aku sudah membuka fiturnya sendiri sampai selesai.',
          'Aku mencoba mundur, mengetuk dua kali, dan memutus jaringan.',
          'Aku mencoba dengan dua perangkat kalau datanya dipakai bersama.',
          'Aku tahu fitur lama mana yang membaca data yang sama.',
          'Untuk uang, jalan pulangnya sudah kuhitung di kertas.',
          'Aturan penting diperiksa di server.') +
        checks('Saat tiket dikembalikan',
          'Langkahnya sudah kuulangi sebelum membalas.',
          'Akibatnya kutulis dalam satu kalimat yang menyebut orang.',
          'Aku mencari tempat lain dengan masalah serupa.',
          'Kalau tidak setuju, alasanku tertulis.',
          'Temuan penting mendapat balasan lebih dari satu kata.') },
      { id: 'putaran', title: 'Kebiasaan yang berputar', body:
        cycle('Satu fitur, satu putaran', 'Langkah keempat memberi bahan untuk langkah pertama pada fitur berikutnya.', 'Fitur',
          ['Bertanya', 'bersama QA saat rancangannya masih di kertas.'],
          ['Menulis', 'kode dan mencoba jalan bengkoknya sendiri.'],
          ['Menerima', 'catatan, lalu memahami akibatnya.'],
          ['Mencatat', 'temuan yang tidak ada di daftar pertanyaan awal.']) +
        p('Setelah tiga atau empat fitur, daftar pertanyaanmu mulai berisi hal yang khas bagi aplikasimu. Di aplikasi bengkel mungkin soal suku cadang yang habis di tengah servis. Di aplikasi rapor mungkin soal murid yang pindah kelas pada pertengahan semester. Daftar umum dari internet tidak akan memberimu itu.') },
      { id: 'batas', title: 'Pakai secukupnya', body:
        ul(b('Perubahan kecil tidak perlu upacara.') + ' Mengganti teks tombol cukup diperiksa lalu diserahkan.',
          b('Tidak semua catatan adalah bug.') + ' Kadang itu permintaan baru atau perbedaan selera. Bahas dengan orang yang memutuskan produknya.',
          b('QA tidak menanggung semuanya.') + ' Kalau ada yang lolos ke pengguna, tanyakan apa yang terlewat oleh tim, termasuk olehmu.',
          b('Tim tanpa QA tetap butuh penanya.') + ' Gilir perannya kepada orang yang tidak menulis kodenya.') +
        p('Kalau sebuah catatan terdengar merendahkan orangnya, itu persoalan lain. Bicarakan langsung, atau minta bantuan ketua tim. Menghargai temuan tidak mewajibkanmu menerima cara bicara yang buruk.') },
      { id: 'langkah', title: 'Satu langkah untuk hari ini', body:
        p('Buka satu tiket yang pernah dikembalikan kepadamu dan sekarang sudah selesai. Lalu:') +
        ol('Baca ulang catatannya sekali, tanpa membuka balasanmu dulu.',
          'Tulis apa yang akan dialami pengguna kalau catatan itu tidak pernah ada.',
          'Kirim kalimat itu kepada penemunya.',
          'Tanyakan pendapatnya tentang fitur yang belum kamu mulai.') +
        quote('“Baru kubaca lagi tiket [nama tiket]. Kalau waktu itu lolos, [siapa] akan [mengalami apa]. Makasih ya. Aku mau mulai [fitur berikutnya], boleh kupinjam dua puluh menitmu?”') +
        p('Pesan itu pendek, dan mungkin dibalas dengan heran. Tidak apa-apa. Pertanyaan pertama yang ia ajukan sesudahnya mungkin saja persis pertanyaan yang biasanya baru muncul pada Kamis sore.') },
    ],
  },
];
