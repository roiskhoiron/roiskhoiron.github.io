import { p, ul, ol, b, table, vs, story, checks, chat, quote, anatomy, quad, dots, fig, node, arr, row, loop, cycle } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w40-31-mengulang-dengan-kata-sendiri',
    title: 'Ulangi Kesepakatannya, Pakai Kata-katamu Sendiri',
    excerpt: 'Kamus kecil menolong untuk satu kata. Untuk “segera”, “aman”, dan “seperti yang lama”, ada kebiasaan yang lebih murah: mengulang hasilnya sebelum bubar.',
    tags: ['Kesepakatan', 'Rapat'],
    lead: 'Kamu tidak mungkin membuat kamus untuk semua kata yang licin. Untungnya ada satu kebiasaan yang bekerja untuk kata apa pun, tidak butuh papan, dan selesai dalam dua kalimat.',
    sections: [
      { id: 'licin', title: 'Kata licin tidak pernah habis', body:
        p('Setelah kata “selesai” punya arti yang jelas, telingamu akan mulai menangkap saudaranya. “Segera kukirim.” “Datanya aman.” “Bikin yang sederhana saja.” “Tampilannya seperti yang lama.” Setiap kalimat itu bisa diisi sesuka pendengarnya.',
          'Memberi arti resmi pada semuanya akan membuat timmu sibuk mengurus bahasa. Lagi pula arti “segera” memang berubah-ubah. Dalam urusan listrik padam di ruang pendingin, segera berarti menit. Dalam urusan ganti seragam, segera bisa berarti bulan depan.',
          'Jadi yang perlu diperiksa adalah kesepakatan hari itu, dengan segala kata yang kebetulan dipakai di dalamnya.') },
      { id: 'kebiasaan', title: 'Kebiasaan sebelum bubar', body:
        p('Di akhir pembicaraan, satu orang mengulang hasilnya dengan kata-katanya sendiri. Isinya orang, benda, dan waktu. Misalkan kalian mengurus sistem pemesanan bibit untuk petani.') +
        quote('“Jadi penguji mencoba pembatalan pesanan besok pagi, hasilnya masuk ke kartu sebelum makan siang, dan belum ada yang menghubungi kelompok tani sampai aku tulis bisa dipakai. Benar?”') +
        p('Kadang semua berkata “benar”. Kadang ada yang berkata “sebentar”, dan kata itulah yang dicari. Tujuan mengulang adalah memberi kesempatan terakhir kepada perbedaan untuk muncul, selagi orang-orangnya masih duduk bersama.') },
      { id: 'syarat', title: 'Satu syarat yang menentukan', body:
        p(`Syaratnya cuma satu: ${b('pakai kata sendiri, jangan menyalin kalimat yang tadi diucapkan.')} Kalau hasil rapatnya “pembatalan selesai besok” dan kamu mengulang “berarti pembatalan selesai besok, ya”, kabutnya ikut tersalin utuh.`) +
        vs('Mengulang dan menyalin', 'Menyalin', 'Mengulang',
          ['“Berarti segera dikirim, ya.”', '“Berarti bibitnya keluar gudang hari ini sebelum jam tiga.”'],
          ['“Oke, tampilannya seperti yang lama.”', '“Oke, urutan tombolnya tetap, warnanya boleh baru.”'],
          ['“Sip, datanya aman.”', '“Sip, daftar petani disalin dulu sebelum diubah.”']) +
        p('Kolom kanan mengandung risiko. Kamu bisa keliru, dan orang bisa membetulkanmu di depan yang lain. Justru di situ gunanya. Kalimat yang tidak mungkin salah juga tidak mungkin menemukan apa-apa.') },
      { id: 'kapan', title: 'Kapan perlu, kapan tidak', body:
        p('Kalau setiap obrolan ditutup dengan pengulangan, orang akan lelah dan kebiasaannya mati. Pakai peta kecil ini.') +
        quad('Kapan kesepakatan perlu diulang', 'Kotak yang disorot tidak boleh lewat tanpa pengulangan.',
          ['Tetap di dalam tim', 'Diteruskan ke luar'], ['Sulit ditarik', 'Mudah dibetulkan'],
          [['Ulangi singkat', 'Misalnya menghapus data lama.'], ['Selalu ulangi', 'Tanggal, harga, dan janji.'],
            ['Langsung kerjakan', 'Salahnya beres lima menit.'], ['Ulangi kalau ragu', 'Kabar kecil yang bisa disusul.']], 1) +
        p('Pasangan kerja yang sudah bertahun-tahun bersama sering cukup dengan setengah kalimat. Hormati itu. Kebiasaan ini paling berguna ketika orang, pekerjaan, atau akibatnya berbeda dari yang biasa kalian hadapi.') },
      { id: 'siapa', title: 'Siapa yang mengulang', body:
        p('Siapa pun boleh, dan bergantian lebih baik. Kalau selalu pemimpin rapat yang mengulang, kalian hanya memeriksa pemahaman satu orang, dan orang lain sungkan membetulkannya. Kalau yang mengulang adalah orang yang akan mengerjakan, kalian memeriksa gambar yang benar-benar akan menjadi tindakan.',
          'Untuk orang yang belum terbiasa, tawarkan dengan ringan: “Boleh diulang menurut versimu, supaya aku tahu penjelasanku tidak ada yang tertinggal?” Bebannya ada di penjelasanmu, sehingga ia tidak merasa sedang dites.') },
      { id: 'mulai', title: 'Satu pertemuan untuk mencoba', body:
        p('Pilih satu pertemuan yang hasilnya akan dibawa ke luar tim. Sebelum bubar, minta izin mengulang dalam dua kalimat. Sebutkan juga satu hal yang belum akan dilakukan, karena di situlah orang paling sering melangkah terlalu cepat.',
          'Sesudah itu, perhatikan wajah-wajahnya selama beberapa detik. Dahi yang berkerut atau orang yang membuka lagi catatannya adalah hasil yang kamu cari. Tanyakan apa yang berbeda dalam bayangannya.',
          'Kalau tidak ada yang berubah, tulis dua kalimat itu di catatan rapat. Orang yang tidak hadir akan menerima kesepakatan yang sama, lengkap dengan orang, benda, dan waktunya. Kamu pun punya sesuatu untuk dibuka kalau suatu malam ada yang menulis, “Kan kemarin sudah sepakat.”') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w40-32-sebentar-kata-orang-terakhir',
    title: '“Sebentar”, Kata Orang yang Sudah Setengah Berdiri',
    excerpt: 'Laptop sudah ditutup ketika kamu mengulang hasil rapat, lalu seseorang duduk kembali. Mengapa saat canggung itu berharga dan apa yang dilakukan sesudahnya.',
    tags: ['Rapat', 'Kesepakatan'],
    lead: 'Kursi sudah digeser. Seseorang memasukkan charger ke tas. Kamu mengangkat tangan dan berkata, “Aku ulang sebentar, ya.” Dua orang mengangguk sambil berdiri. Yang ketiga berhenti di tengah gerakan.',
    sections: [
      { id: 'saat', title: 'Kalimat yang membuatnya duduk lagi', body:
        p('Katakan kalian baru membahas perubahan jam tayang untuk aplikasi tiket bioskop kota. Ulanganmu pendek: penguji memeriksa besok pagi, hasilnya dicatat sebelum makan siang, dan belum ada yang memberi tahu pihak bioskop.') +
        chat('Tiga puluh detik terakhir', 'Kabar terpenting rapat itu baru muncul setelah laptop ditutup.',
          { who: 'Kamu', text: 'Dan belum ada yang memberi tahu bioskop sampai aku tulis bisa dipakai. Benar?', me: true },
          { who: 'Penguji', text: 'Benar.' },
          { who: 'Penghubung', text: 'Sebentar. Aku sudah telanjur bilang ke satu bioskop.' },
          { who: 'Kamu', text: 'Oke, untung ketahuan. Yang mana, dan apa yang kamu janjikan?', me: true }) +
        p('Selama empat puluh menit pembahasan, tidak seorang pun tahu soal itu. Penghubungnya pun tidak menyembunyikan apa-apa. Ia hanya belum sadar bahwa hal tersebut penting.') },
      { id: 'mengapa', title: 'Mengapa baru muncul sekarang', body:
        p('Sepanjang rapat, orang menyimak bagian yang menyangkut dirinya. Ketika kalian membahas pengujian, penghubung mungkin memikirkan teleponnya setelah ini. Ulangan di akhir menyusun semuanya dalam satu kalimat dan menyebut perannya secara langsung. Barulah kata “belum ada yang memberi tahu” bertabrakan dengan ingatannya tentang kemarin sore.',
          'Hal yang belum dilakukan memang jarang disebut dalam rapat. Kita membicarakan rencana, dan mengira semua orang tahu apa yang tidak termasuk di dalamnya. Menyebutkannya dengan jelas sering menjadi pemicu kata “sebentar”.') },
      { id: 'tanda', title: 'Tanda yang lebih halus daripada kata', body:
        p('Tidak semua orang akan berkata “sebentar”. Beberapa hanya memperlihatkannya.') +
        ul('Anggukannya terlambat satu detik dibandingkan yang lain.',
          'Ia melihat ponselnya, seperti memeriksa pesan yang pernah dikirim.',
          'Ia berkata “harusnya sih benar”.',
          'Ia menoleh ke orang lain sebelum menjawab.') +
        p('Kalau kamu melihatnya, sebutkan dengan lembut dan beri jalan yang mudah: “Kayaknya ada yang mengganjal. Bagian mana?” Pertanyaan itu mengandaikan bahwa mengganjal adalah hal biasa. Kalau ia tetap berkata tidak ada, jangan didesak di depan orang banyak. Hampiri setelahnya.') },
      { id: 'menit', title: 'Sepuluh menit setelah “sebentar”', body:
        ol(`${b('Sambut kabarnya.')} “Untung ketahuan sekarang” harus keluar sebelum pertanyaan apa pun. Dua kata pertamamu menentukan apakah orang akan mengaku lagi di lain waktu.`,
          `${b('Tanyakan isi janjinya.')} Kepada siapa, kapan, dan dengan kalimat seperti apa? “Sudah kubilang” bisa berarti kabar santai, bisa juga tanggal yang sudah dicetak.`,
          `${b('Cari jarak antara janji dan rencana.')} Kalau bioskop mengira perubahan berlaku Jumat dan kalian baru siap Senin, selisihnya tiga hari dan melewati akhir pekan.`,
          `${b('Putuskan siapa yang menghubungi.')} Biasanya orang yang sama, hari itu juga, dengan kabar yang pasti.`,
          `${b('Ulangi sekali lagi.')} Rencananya sudah berubah, jadi ulangan yang tadi tidak berlaku.`) +
        p('Langkah kelima mudah terlewat karena semua orang sudah telat ke acara berikutnya. Satu kalimat saja cukup.') },
      { id: 'jangan', title: 'Yang bisa merusak saat ini', body:
        p('Pertanyaan “kok baru bilang sekarang?” terasa wajar dan hampir selalu merugikan. Orangnya baru saja memberi tahu hal yang bisa ia simpan sendiri. Kalau balasannya teguran, pelajaran yang ia bawa pulang adalah sebaiknya tidak berkata “sebentar”.',
          'Bercanda di atas kecanggungannya pun perlu hati-hati. “Nah kan, sudah kuduga” terdengar akrab bagimu dan bisa terdengar seperti jebakan baginya, seolah kamu mengulang hasil rapat khusus untuk menangkapnya.',
          'Kalau kamu memang perlu membahas mengapa kabarnya keluar terlalu cepat, lakukan berdua, besok, setelah bioskopnya dihubungi. Pembahasan itu biasanya berujung pada satu hal kecil, misalnya status yang kurang jelas.') },
      { id: 'hitung', title: 'Harga tiga puluh detik', body:
        table(['Kalau ketahuan…', 'Yang harus dikerjakan'],
          ['Sebelum bubar', 'Satu telepon, jadwalnya disesuaikan'],
          ['Besok siang', 'Telepon, permintaan maaf, dan rapat ulang'],
          ['Hari Jumat', 'Penonton datang pada jam yang salah']) +
        p('Rapat itu berakhir lima menit lebih lambat dari rencana. Tidak ada yang akan mengingat lima menitnya. Dan kalau suatu hari ulanganmu tidak menghasilkan “sebentar” sama sekali, tetap lakukan pada rapat berikutnya. Alarm asap juga lebih sering diam, dan tidak ada yang mencabutnya karena itu.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w40-33-mengulang-adalah-memeriksa',
    title: 'Mengulang Itu Memeriksa, dan Caranya Menentukan',
    excerpt: 'Kalimat yang disalin membawa serta kaburnya. Kalimat yang diterjemahkan memaksa lubangnya terisi, sehingga orang lain mendapat sesuatu untuk dibetulkan.',
    tags: ['Berpikir jernih', 'Komunikasi tim'],
    lead: 'Burung beo bisa mengulang kalimatmu dengan sempurna. Ketepatan bunyinya tidak memberi tahu apa pun tentang apa yang ia pahami. Pada manusia, kita sering lupa membedakannya.',
    sections: [
      { id: 'prinsip', title: 'Menyalin dan menerjemahkan', body:
        p('Seorang ibu berpesan kepada anaknya, “Nanti nasinya dihangatkan kalau sudah sore.” Anaknya menjawab, “Iya, dihangatkan kalau sudah sore.” Bunyinya tepat. Ibu itu tetap tidak tahu apakah anaknya akan memakai kompor atau penanak nasi, dan apakah sore baginya jam empat atau menjelang magrib.',
          'Bandingkan dengan jawaban ini: “Berarti jam lima kupencet tombol hangat di penanak nasi, ya?” Sekarang ibunya bisa berkata, “Jam empat saja, adikmu pulang lebih awal.”',
          `Itulah prinsipnya. ${b('Mengulang baru menjadi pemeriksaan ketika kamu menerjemahkan, karena saat menerjemahkan kamu terpaksa mengisi bagian yang tadi kosong.')}`) },
      { id: 'lubang', title: 'Mengapa lubangnya terisi', body:
        p('Kalimat kesepakatan sering kehilangan salah satu dari tiga hal: siapa, melakukan apa, dan kapan. Bahasa sehari-hari membolehkannya. “Nanti dikabari” terdengar utuh, padahal pelakunya tidak disebut dan waktunya menguap.',
          'Ketika kamu mengucapkannya ulang dengan kalimat sendiri, kamu harus memilih kata kerja dan pelakunya. Pada saat itu kamu akan tersandung kalau memang tidak tahu. Sandungan tersebut adalah temuan pertama, dan ia terjadi bahkan sebelum orang lain membuka mulut.') +
        table(['Yang disepakati', 'Lubangnya', 'Setelah diterjemahkan'],
          ['“Nanti dikabari.”', 'Siapa, kapan', '“Aku mengirim pesan ke wali murid Rabu malam.”'],
          ['“Datanya dirapikan.”', 'Apa persisnya', '“Nama ganda digabung, yang kosong ditandai.”'],
          ['“Kita coba dulu.”', 'Sampai kapan', '“Dua pekan di satu cabang, lalu dinilai.”']) },
      { id: 'betul', title: 'Orang lain mendapat bahan untuk membetulkan', body:
        p('Temuan kedua datang dari pendengar. Membetulkan jauh lebih mudah daripada menjelaskan dari awal. Kalau kamu bertanya “ada yang kurang?”, orang harus memindai seluruh isi kepalanya. Kalau kamu mengucapkan versi yang konkret dan sedikit keliru, bagian yang keliru itu langsung menonjol.') +
        fig('Jalan sebuah koreksi', 'Tanpa kotak tengah, tidak ada yang bisa dibetulkan.',
          row(node('Kesepakatan', 'Masih umum'), arr(), node('Terjemahanmu', 'Orang, benda, waktu', true), arr(), node('Tanggapan', '“Eh, maksudku…”')),
          loop('Ada koreksi: terjemahkan sekali lagi dengan versi yang sudah dibetulkan')) +
        p('Karena itu kamu tidak perlu takut salah mengulang. Terjemahan yang keliru dan dibetulkan di tempat lebih berharga daripada terjemahan hati-hati yang tidak menyebut apa pun.') },
      { id: 'lain', title: 'Bidang yang nyawanya bergantung padanya', body:
        p('Dalam penerbangan, pilot membaca ulang izin dari pengatur lalu lintas udara, seperti ketinggian dan nomor landasan, supaya kekeliruan pendengaran tertangkap. Di rumah sakit, perintah obat yang diberikan lisan biasanya dibacakan kembali lengkap dengan dosisnya sebelum dijalankan.',
          'Ada perbedaan yang menarik. Mereka mengulang hampir persis, dan cara itu tepat untuk mereka. Istilahnya sudah baku lewat latihan panjang, sehingga yang perlu diperiksa adalah apakah angkanya terdengar benar. Di rapatmu, angka jarang menjadi masalah. Yang bercabang adalah artinya, jadi yang kamu perlukan adalah terjemahan.',
          'Kalau kesepakatanmu berisi nomor rekening, tanggal, atau alamat, pinjamlah cara mereka: ulangi persis, angka demi angka.') },
      { id: 'jebak', title: 'Bentuk pengulangan yang menipu', body:
        ul('Mengulang lalu menambahkan hal baru. Orang mengira tambahanmu bagian dari kesepakatan, dan diam saja.',
          'Mengulang versi yang kamu harapkan. “Berarti semua setuju mundur sepekan, ya?” padahal baru satu orang yang mengusulkan.',
          'Mengulang terlalu panjang. Setelah kalimat kelima, pendengar berhenti membandingkan.',
          'Mengulang sambil berdiri menuju pintu. Orang menangkap bahwa koreksi tidak benar-benar ditunggu.') +
        p('Dua yang pertama lebih berbahaya karena tampak seperti ketelitian. Kalau kamu memang ingin menambah sesuatu, pisahkan dengan jelas: “Itu yang disepakati. Usulku satu lagi…”') },
      { id: 'batas', title: 'Yang tidak bisa diperbaiki dengan mengulang', body:
        p('Mengulang menemukan perbedaan arti. Ia tidak menyelesaikan perbedaan keinginan. Kalau dua orang sudah saling memahami dengan sempurna dan tetap tidak setuju, terjemahan yang bagus hanya memperjelas perselisihannya. Itu masih berguna, tetapi langkah berikutnya adalah memutuskan.',
          'Ia juga tidak menolong kalau orang yang tepat tidak hadir. Kesepakatan tentang jadwal bendahara yang diulang tanpa bendahara tetaplah sebuah tebakan.',
          'Di luar dua keadaan itu, biayanya hampir nol. Koreksi di ruang rapat memakan beberapa detik. Koreksi setelah wali murid membaca pengumumannya memakan jauh lebih banyak, dan sebagian orang akan terus memegang versi yang pertama.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w40-34-mengulang-tanda-lambat',
    title: 'Mitos: Mengulang Kesepakatan Tandanya Lambat Menangkap',
    excerpt: 'Banyak orang menahan “aku ulang, ya” karena takut terlihat tidak cepat paham. Dari kursi pendengar, kalimat itu justru terdengar seperti orang yang teliti.',
    tags: ['Percaya diri', 'Rapat'],
    lead: 'Kalimatnya sudah ada di ujung lidah. Lalu kamu melihat orang lain sudah menutup buku dengan yakin, dan kamu menelannya lagi. Nanti kucari tahu sendiri saja, pikirmu.',
    sections: [
      { id: 'asal', title: 'Dari mana rasa takutnya', body:
        p('Sejak sekolah kita melihat hadiah diberikan kepada orang yang cepat menjawab. Tangan yang terangkat pertama dipuji, dan “coba diulang, Bu” sering disambut tawa dari bangku belakang. Kebiasaan itu ikut masuk ke ruang rapat. Paham seketika terasa seperti tanda kecerdasan.',
          'Ada juga salah hitung yang wajar. Kamu mengetahui keraguanmu sendiri dengan jelas, sementara keraguan orang lain tidak terlihat. Yang tampak hanya wajah-wajah tenang. Kamu lalu menyimpulkan bahwa hanya kamu yang belum yakin, padahal mungkin tiga orang lain sedang menyimpulkan hal yang sama tentang dirinya.') },
      { id: 'kursi', title: 'Pindah ke kursi pendengar', body:
        p('Coba balik posisinya. Kamu seorang pemilik toko kue yang baru menerima pesanan besar. Pegawaimu berkata, “Aku ulang dulu supaya tidak keliru. Dua ratus kotak, diantar Sabtu jam tujuh ke gedung serbaguna, tulisannya tanpa gelar.” Apa pendapatmu tentang pegawai itu?',
          'Hampir pasti kamu merasa tenang. Kamu tidak berpikir ia lambat. Kamu berpikir pesanannya berada di tangan yang tepat. Pegawai yang hanya berkata “siap” sambil berjalan pergi mungkin malah membuatmu ingin menelepon lagi nanti malam.') +
        vs('Kalimat yang sama dari dua kursi', 'Yang kamu takutkan', 'Yang biasanya terdengar',
          ['“Ia belum paham.”', '“Ia sedang memastikan.”'],
          ['“Ia memperlambat.”', '“Untung ada yang merangkum.”'],
          ['“Ia tidak percaya diri.”', '“Ia mau bertanggung jawab atas hasilnya.”']) },
      { id: 'harga', title: 'Harga menelan kalimat itu', body:
        p('Orang yang menahan diri jarang berhenti ragu. Ia memindahkan keraguannya ke tempat lain. Sepulang rapat ia membaca ulang catatan, menebak, lalu bertanya kepada satu orang lewat pesan pribadi. Jawaban yang ia terima belum tentu sama dengan maksud orang yang memutuskan.',
          'Sering kali lebih banyak waktu habis di sini daripada dua kalimat yang tadi ditahan. Dan kalau tebakannya salah, kesan yang ingin ia hindari malah muncul lebih kuat: pekerjaannya keliru, dan ternyata ia sudah ragu sejak awal.',
          'Timnya juga ikut membayar. Orang lain yang sama ragunya tidak mendapat kesempatan mendengar kejelasan itu.') },
      { id: 'ucap', title: 'Mengucapkannya tanpa terasa kecil', body:
        p('Sebagian rasa takut itu datang dari kalimat pembukanya. “Maaf, aku agak lemot” mengajari orang untuk menganggapmu lambat. Buang bagian itu dan langsung sebutkan gunanya.') +
        table(['Ganti ini', 'Dengan ini'],
          ['“Maaf, aku agak lemot…”', '“Aku ulang dulu supaya tidak keliru.”'],
          ['“Boleh dijelaskan lagi?”', '“Kutangkap begini, betulkan kalau meleset.”'],
          ['“Jadi gimana tadi?”', '“Sebelum bubar, aku rangkum dua kalimat.”']) +
        p('Kolom kanan menunjukkan bahwa kamu sudah mengolah isinya. Kamu datang membawa versi, dan meminta orang memeriksanya. Itu posisi yang jauh lebih kuat daripada meminta penjelasan dari awal, dan orang yang menjawab pun lebih mudah menolongmu.') },
      { id: 'pimpin', title: 'Kalau kamu yang dituakan di ruangan itu', body:
        p('Rasa takut ini paling cepat hilang ketika orang yang dihormati melakukannya lebih dulu. Kalau kamu senior atau pemimpin tim, ulangi kesepakatan dengan katamu sendiri dan biarkan dirimu dibetulkan. “Oh, Senin ya, kukira Jumat. Bagus kuulang.” Satu kejadian seperti itu lebih meyakinkan daripada sepuluh anjuran.',
          'Jaga juga tanggapanmu saat orang lain mencoba. Mengecek ponsel ketika anak magang sedang mengulang hasil rapat sudah cukup untuk membuatnya tidak mencoba lagi.') },
      { id: 'benar', title: 'Kapan mengulang memang memperlambat', body:
        p('Mitos ini punya sebutir kebenaran. Kalau kamu mengulang setiap kalimat dalam obrolan ringan, orang akan lelah, dan wajar kalau mereka mulai menghela napas. Hal kecil yang bisa dibetulkan dalam lima menit sebaiknya langsung dikerjakan.',
          'Mengulang karena tidak menyimak juga berbeda ceritanya. Kalau kamu sibuk membalas pesan selama pembahasan lalu meminta semuanya dirangkum, kesan kurang baiknya memang beralasan.',
          'Simpan kebiasaan ini untuk tanggal, uang, janji kepada orang luar, dan hal yang sulit ditarik. Di empat tempat itu, orang yang berkata “aku ulang dulu” sedang mengerjakan sesuatu yang diam-diam diharapkan semua orang di ruangan.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w40-35-dua-kalimat-sebelum-bubar',
    title: 'Dua Kalimat dan Lima Detik Sebelum Rapat Bubar',
    excerpt: 'Pola siap pakai untuk menutup pembicaraan penting: siapa, melakukan apa, sebelum kapan, dan apa yang belum. Dikerjakan pada satu contoh sampai catatannya.',
    tags: ['Rapat', 'Kesepakatan'],
    lead: 'Kamu tidak butuh keahlian memimpin rapat untuk melakukan ini. Kamu butuh satu pola kalimat, keberanian untuk diam lima detik, dan tempat menulis hasilnya.',
    sections: [
      { id: 'pola', title: 'Polanya', body:
        anatomy('Kalimat penutup yang bisa dihafal', 'Isi bagian dalam kurung dengan kata-katamu sendiri.',
          ['Aku ulang, ya.', 'Meminta perhatian sebentar.'],
          ['[Siapa] akan [melakukan apa] sebelum [kapan].', 'Orang, benda, dan waktu.'],
          ['Yang belum kita lakukan adalah [apa].', 'Pagar supaya tidak ada yang melangkah duluan.'],
          ['Ada yang membayangkan berbeda?', 'Undangan untuk mengoreksi.']) +
        p('Pertanyaan penutupnya dipilih dengan sengaja. “Benar, ya?” mengundang persetujuan. “Ada yang membayangkan berbeda?” menganggap perbedaan sebagai hal yang mungkin ada, sehingga orang yang memilikinya tidak merasa sedang mengganggu.') },
      { id: 'isi', title: 'Langkah 1: kumpulkan bahannya selama rapat', body:
        p('Contoh kita: panitia acara lari sebuah kota membahas perubahan rute di aplikasi peserta. Sambil mendengarkan, tulis empat kotak kecil di catatanmu: siapa, apa, kapan, belum. Isi setiap kali ada yang terdengar.') +
        table(['Kotak', 'Yang terdengar', 'Yang masih kurang'],
          ['Siapa', '“Nanti tim peta yang urus.”', 'Siapa orangnya?'],
          ['Apa', '“Rutenya diganti.”', 'Seluruhnya atau satu ruas?'],
          ['Kapan', '“Sebelum pengambilan nomor.”', 'Tanggalnya Kamis'],
          ['Belum', 'Tidak ada yang menyebut', 'Peserta belum dikabari']) +
        p('Kotak yang kosong memberitahumu pertanyaan mana yang harus diajukan sebelum waktu habis. Kotak “belum” hampir selalu kosong, karena jarang ada orang yang membicarakan hal yang tidak akan dilakukan.') },
      { id: 'ucap', title: 'Langkah 2: ucapkan versimu', body:
        p('Lakukan ketika pembahasan sudah reda dan orang belum berkemas. Kira-kira tiga menit sebelum waktu habis adalah saat yang pas.') +
        quote('“Aku ulang, ya. Koordinator peta akan mengganti ruas depan pasar di aplikasi sebelum Kamis jam dua belas, dan ruas lainnya tetap. Yang belum kita lakukan adalah mengabari peserta, itu menunggu izin jalan keluar. Ada yang membayangkan berbeda?”') +
        p('Perhatikan bahwa kalimat ini memilih. Ia berkata “ruas depan pasar”, padahal tadi orang hanya menyebut “rutenya diganti”. Kalau pilihan itu keliru, koordinator peta akan segera membetulkannya. Kalau kamu menghindari pilihan dan ikut berkata “rutenya diganti”, kekeliruannya pulang bersama kalian.') },
      { id: 'diam', title: 'Langkah 3: diam selama lima detik', body:
        p('Ini bagian yang paling sulit. Setelah bertanya, kamu akan tergoda mengisi keheningan dengan “oke, kalau tidak ada, terima kasih”. Tahan. Orang butuh waktu untuk membandingkan kalimatmu dengan gambarnya.',
          'Hitung dalam hati sampai lima. Sambil menghitung, lihat wajah orang yang tugasnya baru saja kamu sebut. Dalam rapat jarak jauh, beri waktu lebih panjang karena suara datang terlambat dan orang perlu menyalakan mikrofonnya.',
          'Lima detik terasa canggung pada percobaan pertama. Sesudah beberapa kali, tim akan mengenalinya sebagai waktu yang memang disediakan untuk berpikir.') },
      { id: 'betul', title: 'Langkah 4 dan 5: ulangi yang dibetulkan, lalu tulis', body:
        p('Misalkan koordinator peta berkata, “Bukan cuma depan pasar, belokan setelah jembatan juga.” Jangan berhenti di “oh, oke”. Ulangi sekali lagi dengan versi baru, cukup bagian yang berubah: “Baik, dua ruas: depan pasar dan belokan setelah jembatan, tetap sebelum Kamis jam dua belas.”',
          'Lalu tulis kalimat itu di catatan rapat, persis seperti versi terakhir yang disetujui. Jangan meringkasnya lagi menjadi “perubahan rute: oke”.') +
        vs('Catatan yang ditinggalkan', 'Kurang', 'Cukup',
          ['Perubahan rute: oke', 'Koordinator peta mengganti dua ruas sebelum Kamis jam 12'],
          ['Peserta: menyusul', 'Peserta belum dikabari, menunggu izin jalan']) +
        p('Orang yang tidak hadir akan membaca versi yang sama dengan orang yang mendengar langsung.') },
      { id: 'cek', title: 'Kartu kecil untuk dibawa', body:
        checks('Sebelum kursi digeser',
          'Aku menyebut orang atau perannya.',
          'Aku menyebut benda yang dikerjakan dengan kataku sendiri.',
          'Waktunya punya hari dan jam.',
          'Aku menyebut satu hal yang belum dilakukan.',
          'Aku diam lima detik sesudah bertanya.',
          'Versi terakhirnya sudah tertulis di catatan.') +
        p('Kalau ada lebih dari tiga kesepakatan dalam satu rapat, pilih yang paling sulit ditarik kembali untuk diucapkan, dan tulis sisanya di catatan untuk diperiksa bersama. Untuk obrolan ringan di meja sebelah, simpan kartunya. Pola ini dibuat untuk pembicaraan yang hasilnya akan dibawa seseorang ke tempat lain.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w40-36-siapa-pengulang-di-timmu',
    title: 'Siapa yang Selalu Berkata “Jadi Maksudnya Begini, Ya?”',
    excerpt: 'Di banyak tim ada satu orang yang merangkum sebelum semua bubar. Kenali perannya, lihat apa yang terjadi saat ia absen, dan putuskan apakah kamu mau ikut.',
    tags: ['Refleksi', 'Peran tim'],
    lead: 'Mungkin orangnya pendiam selama pembahasan. Lalu menjelang akhir ia mengangkat kepala dan berkata, “Jadi maksudnya begini, ya?” Setelah itu barulah semua orang benar-benar tahu apa yang diputuskan.',
    sections: [
      { id: 'cari', title: 'Kenali orangnya', body:
        p('Ingat lima pembicaraan terakhir yang menghasilkan keputusan. Bisa rapat kerja, musyawarah pengurus RT, atau obrolan persiapan hajatan. Untuk masing-masing, jawab satu hal: siapa yang mengulang hasilnya sebelum bubar?') +
        table(['Yang kamu temukan', 'Artinya kemungkinan besar'],
          ['Selalu orang yang sama', 'Ada penjaga, dan semuanya bergantung padanya'],
          ['Bergantian', 'Sudah menjadi kebiasaan bersama'],
          ['Selalu pemimpinnya', 'Yang diperiksa hanya pemahaman satu orang'],
          ['Tidak ada', 'Kalian baru tahu hasilnya setelah dikerjakan'],
          ['Kamu sendiri', 'Kamu mungkin yang paling sering membereskan akibatnya']) +
        p('Kalau jawabannya kamu, ingat juga sejak kapan. Banyak pengulang lahir dari satu kejadian yang tidak ingin mereka alami dua kali.') },
      { id: 'jasa', title: 'Jasa yang jarang terlihat', body:
        p('Pekerjaan pengulang sulit dihargai karena hasilnya berupa hal yang tidak terjadi. Tidak ada undangan yang salah cetak, tidak ada dua orang yang membeli gula untuk acara yang sama. Tidak ada yang bertepuk tangan untuk kejadian yang batal muncul.',
          'Coba ingat satu saat ketika ulangannya menyelamatkan pekerjaan. Apa yang hampir terjadi? Siapa yang akan menanggungnya? Kalau kamu bisa menjawab dua pertanyaan itu, kamu punya bahan untuk satu ucapan terima kasih yang jarang ia terima. Sebutkan kejadiannya, karena pujian umum seperti “kamu teliti” tidak memberi tahu bagian mana yang berguna.') },
      { id: 'absen', title: 'Bayangkan ia tidak hadir', body:
        p('Sekarang ujian yang lebih menarik. Ingat rapat ketika orang itu cuti atau terlambat. Apakah ada yang menggantikannya?') +
        story('Dua kemungkinan saat pengulangnya absen', 'Cocokkan dengan kejadian di tempatmu.',
          { at: 'Menit akhir', title: 'Semua bersiap berdiri', text: 'Ada jeda pendek. Biasanya di sini ia berbicara.' },
          { at: 'Versi A', title: 'Orang lain mengambilnya', text: '“Tadi jadinya siapa yang pesan tenda?”', tag: 'kebiasaan tim', mood: 'up' },
          { at: 'Versi B', title: 'Tidak ada yang bicara', text: 'Tiga hari kemudian tenda belum dipesan siapa pun.', tag: 'kebiasaan satu orang', mood: 'down' }) +
        p('Versi B sangat umum. Selama ini semua orang merasa timnya rapi, padahal yang rapi satu orang. Itu beban yang berat baginya dan rapuh bagi kalian.') },
      { id: 'kamu', title: 'Apa yang menahanmu?', body:
        p('Kalau kamu belum pernah melakukannya, periksa alasannya dengan jujur.') +
        dots('Seberapa kuat alasan ini bagimu', 'Titiknya contoh. Ganti dengan ukuranmu sendiri.',
          ['Sudah ada yang melakukannya', 4, 'Sampai ia pindah atau sakit.'],
          ['Aku belum cukup paham', 3, 'Justru ulanganmu paling berguna.'],
          ['Itu tugas pemimpin rapat', 3, 'Ia sering sibuk menjaga waktu.'],
          ['Takut dibetulkan', 2, 'Yang dibetulkan kalimatnya.']) +
        p('Alasan kedua perlu dilihat lebih dekat. Orang yang paling paham cenderung melompati bagian yang baginya sudah jelas. Orang yang baru separuh paham akan mengucapkan tebakannya, dan tebakan itulah yang bisa diperiksa bersama. Kamu tidak perlu menunggu mengerti sepenuhnya untuk mulai mengulang.') },
      { id: 'gagal', title: 'Kejadian ketika tidak ada yang mengulang', body:
        p('Cari juga satu kejadian sebaliknya, yaitu saat semua orang bubar tanpa ulangan dan akibatnya baru terasa kemudian. Tuliskan kalimat yang seandainya diucapkan akan mencegahnya. Biasanya kalimat itu pendek sekali, seperti “berarti yang jemput pembicara bukan aku, ya?”',
          'Lihat panjang kalimatmu, lalu bandingkan dengan panjang masalahnya. Perbandingan itu lebih meyakinkan daripada nasihat apa pun, sebab kamu mengalaminya sendiri.',
          'Kalau kamu tidak menemukan kejadian semacam itu, mungkin pengulang di timmu bekerja sangat baik. Mungkin juga akibatnya sampai ke orang lain dan tidak pernah kembali ke telingamu. Tanyakan kepada orang yang biasa mengerjakan hasil rapat kalian.') },
      { id: 'langkah', title: 'Satu giliran untukmu', body:
        p('Pada pembicaraan berikutnya, ambil satu giliran. Kalau di timmu sudah ada pengulang, beri tahu ia lebih dulu: “Hari ini aku yang rangkum, ya. Tolong betulkan kalau ada yang luput.” Ia mungkin akan senang punya teman.',
          'Kalau belum ada siapa pun, mulailah dengan satu kesepakatan saja, yang paling mungkin membuat dua orang bertindak berbeda. Dua kalimat cukup.',
          'Setelah beberapa kali, perhatikan apakah ada orang lain yang ikut melakukannya tanpa diminta. Ketika itu terjadi, kebiasaan itu sudah tidak lagi menempel pada satu orang, dan ia akan tetap ada walaupun suatu hari kamu yang tidak hadir.') },
    ],
  },
];
