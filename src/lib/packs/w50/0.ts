import { p, ul, ol, b, c, table, vs, checks, story, chat, iceberg, fig, node, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w50-prolog-alat-berganti-pekerjaan-bergeser',
    title: 'Alat Berganti, Pekerjaannya Bergeser',
    excerpt: 'Asisten AI menulis lima baris sebelum kamu selesai mengetik. Prolog tentang apa yang ikut berpindah, apa yang tertinggal, dan apa yang tetap jadi bagianmu.',
    tags: ['Asisten AI', 'Karier'],
    lead: 'Pekerjaan yang dijadwalkan sehari penuh selesai sebelum makan siang. Rasanya seperti menang undian, sampai seseorang bertanya bagian mana yang kamu kerjakan.',
    sections: [
      { id: 'pagi', title: 'Pagi yang terlalu lancar', body:
        p('Tempatkan dirimu di sebuah tim yang membuat aplikasi asuransi. Tiket hari ini pendek: nasabah boleh mengajukan klaim sampai 30 hari setelah kejadian. Kamu mengetik nama fungsinya, ' + c('masihBolehKlaim') + ', dan sebelum sempat membuka kurung, asisten AI menampilkan sisanya. Lima baris, rapi, dengan komentar.',
          'Kamu menekan Tab. Tes dan pesan layarnya menyusul dengan cara yang sama. Semuanya hijau. Di pantri kamu bercerita dengan bangga.') +
        chat('Pukul 11.40, di pantri', 'Pertanyaan sederhana yang akan menemani sisa tulisan ini.',
          { who: 'Kamu', text: 'Aku cuma mengetik judulnya. Sisanya muncul sendiri.', me: true },
          { who: 'Rekan', text: 'Lalu bagian mana yang kamu kerjakan?' }) +
        p('Kamu tertawa, dan tidak punya jawaban. Tulisan ini mencarinya. Ada enam gagasan di sepanjang jalan, dan masing-masing punya artikel lanjutan untuk kamu dalami.') +
        story('Peta perjalanan', 'Enam gagasan dari satu ketukan Tab sampai satu telepon.',
          { at: '1', title: 'Kode muncul sendiri', text: 'Satu ketukan menjadikannya milikmu.', tag: 'terasa menang', mood: 'up' },
          { at: '2', title: '“Kita tidak dibutuhkan”', text: 'Rasa takut dijawab dengan ngebut.', mood: 'down' },
          { at: '3', title: 'Jawaban yang meleset satu hari', text: 'Rapi, hijau, dan salah tepat di batas.', tag: 'ketahuan', mood: 'down' },
          { at: '4', title: 'Turun ke lantai dua', text: 'Yang tidak tertulis harus ditanyakan.', tag: 'titik balik', mood: 'up' },
          { at: '5', title: 'Urutan baru', text: 'Contoh dulu, kode kemudian.', mood: 'up' },
          { at: '6', title: 'Telepon berbunyi', text: 'Yang dicari tetap nama manusia.' }) },
      { id: 'milik', title: 'Satu ketukan, satu tanda tangan', body:
        p('Selama masih abu-abu, usulan itu hanya kemungkinan. Setelah kamu terima, ia masuk ke riwayat dengan namamu. Ketukan itu bekerja seperti tanda tangan: kamu tidak harus menulis setiap hurufnya, tetapi orang akan menganggap kamu sudah membacanya.',
          'Yang membuatnya sulit adalah penampilannya. Dulu kode yang asal biasanya juga kelihatan asal, sehingga matamu tahu kapan harus melambat. Kode dari asisten selalu tampil rapi, entah isinya tepat atau tidak. Kerapian memudahkan kamu membaca, dan tidak menjamin apa pun tentang hitungannya.') +
        p('Karena itu, tanda lama tidak bisa lagi dipakai sebagai penentu. Kamu butuh tanda baru yang datang dari luar kode: bunyi aturannya, satu contoh yang dihitung dengan tangan, atau orang yang tahu jawabannya.') },
      { id: 'takut', title: 'Takut, lalu ngebut', body:
        p('Keesokan harinya rekanmu memutar kursi dan berkata, “Hari ini lima baris, besok lima ratus. Sebentar lagi kita tidak dibutuhkan.” Tidak ada yang membantah.',
          'Reaksi yang umum adalah bekerja lebih cepat lagi. Tiket yang tutup menjadi dua kali lipat, papan tugas tampak indah, atasan senang. Lalu pada Jumat sore seseorang bertanya mengapa sebuah fungsi ditulis begitu, dan kamu membaca kode dengan namamu sendiri seperti surat dari orang asing.',
          'Di sana tampak salah takarnya. Menghasilkan banyak adalah bagian yang paling mudah dibantu alat. Berlomba di situ membuatmu melatih hal yang sedang menjadi murah, sementara pengertianmu menipis. Pekerjaan ini memuat jauh lebih banyak: bertanya, membaca, menguji, menjelaskan, dan membatalkan ide yang buruk.') +
        p('Kalau alat memberimu waktu luang, sebagian waktu itu layak kembali ke bagian-bagian tersebut. Kecemasannya mungkin tidak hilang. Setidaknya ia tidak lagi memilihkan pekerjaan untukmu.') },
      { id: 'batas', title: 'Hari ke-30', body:
        p('Beberapa hari kemudian bagian klaim menelepon. Seorang nasabah ditolak, padahal ia mengajukan tepat pada hari ke-30. Kamu membuka lima baris tadi dan akhirnya membacanya pelan. Di tengahnya tertulis ' + c('selisihHari < 30') + '. Seharusnya ' + c('<=') + '.',
          'Tapi tesnya hijau semua, bukan? Kamu membuka berkas tesnya. Ada tes untuk hari ke-10 dan hari ke-45. Keduanya lolos dengan tanda mana pun. Hanya hari ke-30 yang bisa membedakan, dan hari ke-30 tidak pernah ditanyakan.') +
        iceberg('Semua tes hijau', 'Warna hijau hanya menjawab pertanyaan yang diajukan.', 'Hari ke-10 boleh, hari ke-45 ditolak',
          'Tepat di hari ke-30, bagaimana?', 'Tes dan kodenya lahir dari sumber yang sama', 'Belum ada manusia yang memeriksa bunyi aturannya') +
        p('Kesalahan batas seperti ini sudah dibuat manusia sejak lama. Bedanya, saat mengetik tanda itu sendiri, kamu biasanya sempat ragu sebentar. Kali ini keraguan itu terlewati dalam satu ketukan. Karena tidak lagi datang sendiri, ia harus kamu bawa dengan sengaja.') +
        p('Setelah tandanya dibetulkan, masih ada urusan lain. Nasabah lain mungkin ditolak pada hari yang sama, dan mereka tidak semuanya menelepon. Mencari mereka juga bagian dari pekerjaan yang tidak tampak di editor.') },
      { id: 'orang', title: 'Jawabannya ada di lantai dua', body:
        p('Perbaikannya satu karakter. Kamu hampir mengirimnya, lalu berhenti. Hari ke-30 itu dihitung dari mana?',
          'Kamu bertanya kepada asisten. Dari tanggal kejadian, katanya. Kamu bertanya lagi dengan kalimat lain. Dari tanggal laporan diterima, katanya, sama yakinnya. Dua-duanya masuk akal, dan alat itu tidak punya cara mengetahui kebiasaan kantormu karena tidak pernah ada yang memberitahunya. Kamu sendiri juga tidak tahu.',
          'Maka kamu mengunci laptop dan menemui orang yang menangani klaim setiap hari. “Kalau kejadiannya jam sebelas malam, hari pertamanya kapan?” Ternyata itu masih diperdebatkan setiap bulan. Satu jam di sana memberimu pengecualian, alasan di baliknya, dan nama orang yang berhak memutuskan.',
          'Pertanyaan di pantri akhirnya mulai terjawab. Bagianmu adalah ' + b('mencari tahu apa yang benar, memastikan kodenya melakukan itu, dan berdiri di belakangnya') + ' ketika telepon berbunyi.') +
        p('Tulis hasil percakapan itu di tiket. Yang tadinya hanya hidup di kepala satu orang sekarang bisa dibaca rekanmu, dan bisa juga kamu berikan kepada asisten sebagai bekal.') },
      { id: 'urutan', title: 'Menukar urutannya', body:
        p('Kamu tidak perlu mematikan asistennya. Yang diubah hanya urutannya. Sebelum meminta kode, tulis contohnya: hari ke-29 boleh, hari ke-30 boleh, hari ke-31 tidak. Sepakati dengan bagian klaim, jadikan tes, baru biarkan alat menulis isinya.') +
        fig('Contoh lebih dulu', 'Kode dari siapa pun sekarang bisa diukur dengan penggaris yang sama.',
          row(node('Bertanya', 'ke pemilik aturan'), arr(), node('Contoh', '29 ya, 30 ya, 31 tidak', true), arr(), node('Kode', 'boleh dari alat'), arr(), node('Periksa', 'baca dan jelaskan'))) +
        p('Tambahkan dua kebiasaan. Jangan menerima baris yang tidak bisa kamu jelaskan kepada rekan. Dan sisihkan satu waktu tetap untuk mengerjakan tugas kecil tanpa bantuan, supaya kemampuanmu untuk ragu tidak berkarat.',
          'Harganya terlihat di papan: jumlah tiketmu turun. Atasan mungkin bertanya. Tunjukkan apa yang terjadi pada hari ke-30: satu karakter, beberapa hari perbaikan, dan seorang nasabah yang harus dimintai maaf. Angka itu berbicara lebih jelas daripada kata “kualitas”.') },
      { id: 'telepon', title: 'Tiga pertanyaan, secukupnya', body:
        p('Alatnya tidak akan mengangkat telepon. Jadi sebelum menerima kode yang tidak kamu ketik sendiri, tanyakan:') +
        ol('Bisakah aku menjelaskan setiap barisnya kepada rekan?',
          'Apa yang terjadi tepat di batasnya: nol, kosong, hari terakhir?',
          'Dari mana aku tahu aturannya benar, dan siapa yang bisa memastikan?') +
        p('Pakai secukupnya. Skrip untuk mengganti nama foto liburan cukup dicoba pada salinannya. Ketatkan ketika kodenya menyentuh uang, hak orang, data pribadi, atau sesuatu yang sulit dibatalkan. Dan jangan menempelkan data pelanggan ke alat apa pun sebelum tahu kantormu membolehkannya.') +
        table(['Kalau kamu sering…', 'Mulai dari gagasan'],
          ['Menerima usulan hampir tanpa membaca', '1. Kode muncul sendiri'],
          ['Cemas digantikan dan terus ngebut', '2. “Kita tidak dibutuhkan”'],
          ['Kaget oleh bug pada kode yang tampak rapi', '3. Jawaban yang meleset satu hari'],
          ['Menebak aturan dari bunyi tiket', '4. Turun ke lantai dua'],
          ['Ingin memakai alat tanpa kehilangan kemampuan', '5. Urutan baru'],
          ['Bingung kapan harus memeriksa ketat', '6. Telepon berbunyi']) },
      { id: 'besok', title: 'Yang bisa dikerjakan besok pagi', body:
        p('Tidak ada yang tahu persis bentuk pekerjaan ini beberapa tahun lagi, dan tulisan ini tidak akan berpura-pura tahu. Kecemasannya boleh tetap ada. Yang bisa kamu pegang ukurannya lebih kecil: satu aturan yang kamu pastikan, satu batas yang kamu coba, satu fungsi yang bisa kamu ceritakan tanpa membuka layar.',
          'Mengetik boleh diserahkan. Mengerti tetap kamu bawa sendiri. Dan kalau besok di pantri ada yang bertanya lagi bagian mana yang kamu kerjakan, kamu bisa menjawabnya sebelum kopinya selesai diaduk.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w50-38-satu-halaman-bekerja-dengan-ai',
    title: 'Satu Halaman untuk Bekerja Bersama Asisten AI',
    excerpt: 'Ringkasan enam gagasan, takaran seketat apa memeriksa, dan daftar periksa dari sebelum meminta kode sampai seseorang menelepon menanyakannya.',
    tags: ['Ringkasan', 'Asisten AI'],
    lead: 'Halaman ini dibuat untuk dibuka di sela pekerjaan, saat usulan abu-abu sudah muncul di layar dan jarimu sudah dekat dengan Tab.',
    sections: [
      { id: 'inti', title: 'Perjalanannya dalam satu paragraf', body:
        p('Sebuah fungsi batas klaim muncul sebelum selesai diketik. Kodenya rapi, tesnya hijau, dan nasabah pada hari ke-30 ditolak karena satu tanda kurang. Saat hendak dibetulkan, ternyata tidak ada yang tahu hari pertama dihitung dari mana. Jawabannya datang dari orang yang menjalankan aturannya, lalu ditulis sebagai contoh, dan baru setelah itu kodenya diminta lagi.') +
        vs('Yang bergeser', 'Dulu waktumu habis untuk', 'Sekarang waktumu dibutuhkan untuk',
          ['Mengetik isi fungsi', 'Menentukan contoh hasil yang benar'],
          ['Mengingat susunan kata', 'Membaca dan menjelaskan'],
          ['Mengejar jumlah tiket', 'Memastikan aturan ke orangnya']) +
        p('Alatnya tidak perlu disalahkan, dan juga tidak perlu disingkirkan. Ia mengerjakan bagian yang diminta. Yang berubah adalah tempat perhatianmu dibutuhkan.') },
      { id: 'enam', title: 'Enam gagasan dalam enam baris', body:
        table(['Gagasan', 'Yang diingat', 'Dicoba dengan'],
          ['Kode muncul sendiri', 'Menerima sama dengan menandatangani', 'Baca keras-keras sebelum Tab'],
          ['Takut lalu ngebut', 'Jumlah adalah bagian yang paling mudah ditiru', 'Catat kegiatan sehari, satu kata per baris'],
          ['Jawaban cepat', 'Kesalahan tinggal di garis batas', 'Tiga tes: sebelum, tepat, sesudah'],
          ['Yang tak tertulis', 'Lancar belum tentu tahu', 'Satu jam bersama pemakai aturan'],
          ['Urutan baru', 'Penggaris sebelum kode', 'Satu pagi tanpa asisten'],
          ['Tanggung jawab', 'Ketat menurut akibat', 'Tiga pertanyaan di samping layar']) +
        p('Kolom paling kanan bisa dicoba satu per satu, tanpa urutan. Kalau hanya punya sepuluh menit hari ini, ambil baris ketiga. Tiga tes di satu garis batas adalah latihan yang paling cepat memperlihatkan hasil, dan sering langsung menemukan aturan yang belum pernah dibicarakan.') },
      { id: 'periksa', title: 'Daftar periksa', body:
        p('Untuk kode yang menyentuh uang, hak orang, data pribadi, atau hal yang sulit dibatalkan. Skrip sekali pakai cukup dicoba pada salinannya.') +
        checks('Sebelum meminta kode',
          'Aku punya contoh masukan dan hasilnya, termasuk tepat di batas.',
          'Contoh itu sudah dilihat orang yang memahami aturannya.',
          'Hal yang belum jelas kutulis sebagai belum jelas.',
          'Tidak ada data pelanggan atau rahasia di dalam permintaanku.') +
        checks('Sebelum menerima kode',
          'Setiap baris bisa kujelaskan kepada rekan.',
          'Nol, kosong, dan hari terakhir sudah kucoba.',
          'Tesnya kubaca sebagai daftar pertanyaan, dan yang kurang sudah kutambah.',
          'Sumber aturannya tercatat di tiket atau di dekat kode.') +
        checks('Setelah kodenya jalan',
          'Aku tahu cara mengembalikannya ke versi lama.',
          'Kalau ada yang bertanya, aku siap menjadi tempat pertama ia bertanya.',
          'Setiap kejutan menjadi satu contoh baru.') +
        p('Tidak semua kotak harus tercentang sebelum kamu bergerak. Yang penting, kotak yang kosong diketahui kosong. Tulis di tiket: “Belum memastikan aturan hari libur, menunggu jawaban personalia.” Kalimat seperti itu membuat rekanmu ikut menjaga bagian yang belum kamu jaga.') },
      { id: 'cermin', title: 'Di mana kamu sekarang?', body:
        p('Ambil satu perubahan terakhir yang banyak dibantu alat, lalu pilih kalimat yang paling dekat.') +
        ul(b('“Aku bisa menceritakannya tanpa membuka kode.”') + ' Pertahankan. Coba tantang dirimu menyebut satu keadaan ketika kode itu gagal.',
          b('“Aku tahu fungsinya, tetapi tidak tahu dari mana angkanya.”') + ' Berhenti membaca kode dan cari pemilik aturannya. Satu pesan pendek sudah cukup.',
          b('“Jalan, dan aku tidak ingin menyentuhnya.”') + ' Sediakan setengah jam untuk membacanya sebelum orang lain yang bertanya.',
          b('“Aku memeriksa semuanya dan kehabisan tenaga.”') + ' Pilih mana yang boleh longgar. Ketelitian yang merata biasanya tipis di tempat yang penting.',
          b('“Aku tidak memakainya sama sekali.”') + ' Itu pilihan yang sah. Pertanyaan soal batas dan sumber aturan tetap berlaku untuk kode yang kamu ketik sendiri.') +
        p('Kalimatmu mungkin berbeda untuk setiap perubahan, dan itu wajar. Yang patut diperhatikan adalah kalimat mana yang paling sering muncul pada kode yang memegang uang atau hak orang. Dari sanalah sebaiknya kamu mulai.') },
      { id: 'langkah', title: 'Satu langkah untuk besok', body:
        p('Pilih satu saja, sesuai kalimat yang tadi kamu tandai. Kalau ragu, pakai langkah ini: untuk permintaan kode berikutnya, tulis tiga contoh lebih dulu dan tanyakan contoh yang di tengah kepada satu orang.',
          'Perhatikan wajahnya saat menjawab. Kalau ia langsung mengangguk, kamu mendapat penggaris yang kokoh dalam semenit. Kalau ia berkata “nah, itu yang sering kami perdebatkan”, kamu baru saja menemukan pekerjaan yang tidak akan dikerjakan alat mana pun untukmu. Tarik kursi dan dengarkan.') },
    ],
  },
];
