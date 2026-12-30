import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, fig, node, arr, ask, row, anatomy, dots, stack } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w51-31-sampai-ketemu-di-tahun-kedua',
    title: 'Sampai Ketemu di Tahun Kedua, dengan Bingung yang Lain',
    excerpt: 'Yang layak dibawa dari tahun pertama ternyata sedikit: satu pertanyaan yang diajukan, satu surat untuk dirimu nanti, dan kursi yang siap ditarik.',
    tags: ['Karier', 'Tahun pertama'],
    lead: 'Surat biasanya ditutup dengan salam. Yang ini ditutup dengan dua tugas kecil dan satu kursi.',
    sections: [
      { id: 'garis', title: 'Tidak ada bel yang berbunyi', body:
        p('Suatu pagi kamu menyadari kartu aksesmu sudah setahun umurnya. Fotonya mulai pudar. Tidak ada upacara, tidak ada yang mengganti gelarmu, dan tugas hari itu tetap soal laporan stok gudang yang selisih tiga.',
          'Kalau kamu berharap tahun kedua datang membawa rasa yakin, mungkin ada kecewa sedikit. Kamu masih mencari arti pesan error. Kamu masih bertanya. Yang berubah lebih halus: kamu tahu bertanya ke siapa, dan kamu tidak lagi menganggap kebingungan sebagai tanda bahaya.') },
      { id: 'satu', title: 'Kalau hanya satu yang kamu bawa', body:
        p('Bawalah kebiasaan mengeluarkan pertanyaan sebelum basi. Pilih satu hal yang sudah kamu simpan lebih dari sehari, lalu tanyakan hari ini. Isinya cukup tiga: yang ingin kamu capai, yang sudah kamu coba, tempat kamu berhenti.',
          'Kenapa yang ini dari sekian banyak nasihat? Karena hampir semua hal lain di tahun pertama bergantung padanya. Orang bisa menolong setelah tahu kamu butuh. Kamu bisa belajar lebih cepat setelah berhenti berputar di tempat yang sama. Catatanmu pun terisi oleh jawaban yang kamu terima.') },
      { id: 'surat', title: 'Kalau mau satu lagi: surat untuk tahun depan', body:
        p('Tulis surat pendek kepada dirimu setahun dari sekarang. Ceritakan apa yang sedang membingungkan, sejujur mungkin. Surat ini tidak perlu bijak, dan justru lebih berharga ketika isinya masih mentah.') +
        anatomy('Surat lima kalimat', 'Contoh. Milikmu boleh lebih berantakan.',
          ['Halo, aku yang nanti.', 'Tidak perlu pembukaan yang lebih bagus.'],
          ['Hari ini aku tidak paham kenapa stok gudang dihitung dua kali.', 'Satu kebingungan yang spesifik.'],
          ['Aku takut dianggap lambat di rapat Senin.', 'Satu kekhawatiran, apa adanya.'],
          ['Yang menolongku pekan ini orang dari bagian gudang.', 'Satu nama atau peran.'],
          ['Kamu masih ingat ini terasa berat?', 'Satu pertanyaan untuk dijawab nanti.']) +
        p('Simpan di tempat yang akan kamu temukan, misalnya kalender dengan pengingat setahun lagi. Ketika dibuka, surat itu menunjukkan jarak yang sudah kamu tempuh. Ia juga mengingatkanmu bagaimana rasanya baru, dan ingatan itu cepat sekali hilang.') },
      { id: 'bawaan', title: 'Barang yang ternyata tidak perlu ikut', body:
        p('Beberapa hal boleh ditinggal di tahun pertama. Rasa malu karena pernah salah menyebut istilah di rapat, misalnya. Orang lain sudah lupa sejak sore itu. Tinggalkan juga daftar teknologi yang belum sempat kamu pelajari, sebab tahun depan daftarnya toh berganti. Kopernya jadi jauh lebih ringan.') },
      { id: 'pilih', title: 'Yang boleh kamu lewati', body:
        p('Sebuah surat ditulis tanpa tahu siapa yang membacanya, jadi sebagian isinya mungkin meleset. Ambil yang cocok.') +
        table(['Kalau kamu …', 'Maka …'],
          ['Sudah nyaman bertanya', 'Lewati bagian itu, dan bantu orang yang belum'],
          ['Datang dari pekerjaan lain', 'Banyak yang sudah kamu tahu: rapat, pelanggan, tenggat. Sebutkan pengalaman itu, jangan disembunyikan'],
          ['Satu-satunya programmer di tempatmu', 'Cari teman bertukar pikiran di luar, tanpa membawa rahasia kantor'],
          ['Bekerja di tempat yang menghukum pertanyaan', 'Jangan menambal tempatnya dengan kebiasaanmu. Kamu boleh pergi']) +
        p('Baris terakhir perlu diucapkan dengan jelas. Kebiasaan yang baik bekerja di tempat yang cukup sehat. Di tempat yang memperlakukan ketidaktahuan sebagai kesalahan, orang paling rajin pun akan kelelahan, dan mencari tempat yang lebih baik adalah keputusan yang masuk akal.') },
      { id: 'kursi', title: 'Kursi yang sekarang giliranmu', body:
        p('Lalu akan ada orang baru di sebelahmu. Ia mengangguk pada singkatan yang tidak ia kenal, dan kamu mengenali anggukan itu karena pernah memilikinya.') +
        fig('Perjalanan sebuah kursi', 'Tidak ada langkah yang menuntutmu tahu segalanya.',
          row(node('Tahun pertama', 'Seseorang menarik kursi ke mejamu'), arr(), node('Di antaranya', 'Kamu mencatat apa yang menolong'), arr(), node('Tahun kedua', 'Kamu menarik kursi ke meja orang lain', true))) +
        p('Kamu mungkin merasa belum pantas menolong. Coba lihat dari sisi orang baru itu: senior yang sudah sepuluh tahun di sana sering lupa bagian mana yang membingungkan. Kamu masih ingat. Jarakmu yang dekat adalah kelebihan, setidaknya untuk satu atau dua tahun ini.',
          'Kalau ia menanyakan hal yang belum kamu tahu, katakan begitu, lalu cari bersama. Ia akan mendapat dua hal sekaligus: jawabannya, dan bukti bahwa orang tahun kedua pun masih mencari.') },
      { id: 'salam', title: 'Salam penutup', body:
        quote('Tarik kursimu, dan katakan kamu juga pernah bingung.') +
        p('Kalimat itu merangkum hampir semua isi surat ini. Ia tidak menjanjikan solusi. Ia hanya memberi tahu seseorang bahwa ia berada di jalan yang memang dilewati orang.',
          'Kalau kamu sekarang masih di tahun pertama, tidak perlu terburu-buru sampai ke sana. Selesaikan dulu hari ini. Kirim satu pertanyaan yang sudah terlalu lama kamu simpan, tulis suratnya kalau sempat, lalu pulang.',
          'Sampai ketemu di tahun kedua. Bawa bingungmu yang baru.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w51-32-orang-baru-terlambat-mengangguk',
    title: 'Orang Baru di Sebelahmu Mengangguk Sedikit Terlambat',
    excerpt: 'Rapat bubar, tetapi ia masih duduk dan mengetik singkatan tadi di HP. Cara menghampiri tanpa mempermalukan, dan apa yang dikatakan di sepuluh menit pertama.',
    tags: ['Mentoring', 'Kerja tim'],
    lead: '“SLA-nya aman, tinggal nunggu UAT.” Seisi ruangan mengangguk serempak. Satu kepala menyusul setengah detik kemudian.',
    sections: [
      { id: 'lihat', title: 'Setengah detik yang hanya kamu lihat', body:
        p('Orang lain tidak memperhatikannya. Kamu memperhatikan, karena setahun lalu kepala yang terlambat itu milikmu. Di bawah meja, ia mengetik sesuatu di HP. Kamu hampir yakin itu tiga huruf yang baru saja diucapkan.',
          'Rapat aplikasi ambulans itu selesai. Orang-orang berdiri. Ia tetap duduk, pura-pura merapikan catatan. Ada kursi kosong di sampingnya, dan ada kopi yang menunggumu di pantri.') },
      { id: 'dalam', title: 'Yang mungkin sedang berputar di kepalanya', body:
        iceberg('Anggukan yang terlambat', 'Kamu tidak perlu menebak yang mana. Cukup tahu bahwa di bawahnya ada sesuatu.', 'Ia mengangguk dan mencatat',
          'Ada lima istilah yang belum ia tahu, dan daftarnya bertambah', 'Ia takut pertanyaannya menghambat rapat', 'Ia sedang menghitung kapan orang akan sadar', 'Ia mengira semua orang di ruangan ini paham sejak hari pertama') +
        p('Yang terakhir itu bisa kamu bantah dengan sangat murah, sebab kamu buktinya.') },
      { id: 'salah', title: 'Bantuan yang bisa terasa seperti sorotan', body:
        p('Niat baik kadang datang dengan suara terlalu keras. Bandingkan dua cara ini.') +
        vs('Menghampiri orang yang sedang malu', 'Membuatnya terpojok', 'Memberi ruang',
          ['“Kamu tadi nggak ngerti, ya?”', '“Rapat tadi banyak singkatannya. Dulu aku pusing di situ.”'],
          ['Menjelaskan di depan semua orang', 'Menunggu ruangan sepi'],
          ['Menguliahi dari awal sampai akhir', 'Menawarkan satu hal, lalu melihat reaksinya'],
          ['“Tanya aja kalau bingung!”, lalu pergi', 'Duduk, dan tetap di sana sebentar']) +
        p('Baris terakhir sering mengejutkan orang yang ramah. “Tanya saja” terdengar terbuka, tetapi ia menyerahkan seluruh beban memulai kepada orang yang justru sulit memulai.') },
      { id: 'sepuluh', title: 'Sepuluh menit di kursi itu', body:
        ol(b('Duduk.') + ' Berdiri di sebelah orang yang duduk membuat obrolan terasa seperti pemeriksaan.',
          b('Buka dengan pengalamanmu sendiri.') + ' Satu kalimat saja, jangan sampai menjadi cerita panjang tentangmu.',
          b('Jelaskan satu istilah yang pasti muncul lagi.') + ' Pakai contoh dari rapat tadi.',
          b('Beri tahu tempat mencari yang lain.') + ' Kamus tim, kalau ada. Kalau belum ada, kertas catatanmu yang lama.',
          b('Sebut kapan kamu bisa ditanya.') + ' “Habis makan siang aku biasanya santai.” Undangan yang punya jam lebih mudah dipakai. Kalau besok ia benar-benar datang pada jam itu, sambut dengan wajah yang sama supaya kunjungan keduanya lebih ringan lagi.') +
        chat('Seperti apa bunyinya', 'Percakapan contoh. Istilahnya diganti dengan milik timmu.',
          { who: 'Kamu', text: 'Singkatan di rapat ini banyak banget. Dulu kutulis di kertas, sampai dua halaman.', me: true },
          { who: 'Orang baru', text: 'Hehe, iya. UAT itu tes, ya?' },
          { who: 'Kamu', text: 'Betul, tes oleh calon pemakainya. Yang ini dicoba petugas ambulans hari Kamis.', me: true },
          { who: 'Orang baru', text: 'Oh. Pantes tadi semua nunggu Kamis.' }) +
        p('Lihat kalimat terakhirnya. Sekarang ia menangkap isi rapat, tidak hanya arti singkatannya.') },
      { id: 'tolak', title: 'Kalau ia menjawab “aman, kok”', body:
        p('Terima saja. Mungkin ia memang baik-baik saja, mungkin belum siap. Memaksa orang mengaku bingung hanya menambah satu hal yang harus ia sembunyikan. Tinggalkan pintu terbuka: “Oke. Kalau nanti butuh daftar istilahnya, ada di aku.”',
          'Lalu lakukan sesuatu yang menolong tanpa menunjuk siapa pun. Pada rapat berikutnya, tanyakan singkatan itu dengan suaramu sendiri: “UAT kali ini siapa yang ikut?” Atau sebut kepanjangannya ketika memakainya. Semua orang mendapat penjelasan, termasuk mereka yang sudah lima tahun di sana dan diam-diam lupa.') },
      { id: 'ingat', title: 'Kenapa kamu orang yang tepat', body:
        p('Mungkin terlintas, “Biar senior saja yang menjelaskan, aku sendiri masih sering bingung.” Justru di situ kelebihanmu. Orang yang sudah sepuluh tahun memakai kata UAT tidak lagi mendengarnya sebagai singkatan. Ia akan kesulitan menebak kata mana yang gelap bagi orang baru.',
          'Kamu masih punya peta kebingungan yang segar. Kamu tahu bahwa yang membuat pusing sering kali lima istilah yang datang berurutan, dan bahwa satu contoh dari pekerjaan nyata lebih melekat daripada kepanjangan hurufnya.',
          'Ada untungnya juga bagimu. Ketika menjelaskan sesuatu dengan bahasa biasa, kamu segera menemukan bagian yang selama ini hanya kamu hafal. Kalau penjelasanmu tersendat di tengah, tertawakan berdua, lalu cari jawabannya. Orang baru itu pulang membawa satu istilah, dan kamu pulang dengan pengertian yang lebih rapi.') },
      { id: 'batas', title: 'Kamu tidak harus menjadi pembimbingnya', body:
        p('Menghampiri sekali tidak berarti menandatangani kontrak. Pekerjaanmu tetap ada. Kalau ia butuh pendampingan rutin, sampaikan kepada atasan supaya waktunya disediakan dengan resmi, dan supaya beban itu tidak jatuh hanya pada orang yang paling peka.',
          'Hati-hati pula dengan godaan menjadi satu-satunya tempat bertanya. Rasanya menyenangkan, lalu kalian berdua terjebak. Kenalkan ia kepada satu orang lain sebelum pekan berakhir.',
          'Kopinya mungkin sudah agak dingin ketika kamu sampai di pantri. Tidak apa-apa. Setahun lagi, orang itu akan melihat kepala lain yang terlambat setengah detik.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w51-33-bingung-yang-naik-tingkat',
    title: 'Bingung yang Naik Tingkat: Dari “Di Mana” ke “Haruskah”',
    excerpt: 'Kemajuan jarang terasa karena kebingungannya tidak habis, hanya berganti jenis. Cara membaca perkembanganmu dari bentuk pertanyaan yang kamu ajukan.',
    tags: ['Belajar', 'Pertumbuhan'],
    lead: 'Setahun lalu kamu tidak tahu berkasnya ada di mana. Kini kamu menemukannya dalam lima detik, lalu termenung: kenapa berkas ini ada?',
    sections: [
      { id: 'prinsip', title: 'Jumlahnya tetap, jenisnya berubah', body:
        p('Banyak orang membayangkan belajar seperti mengosongkan bak. Hari demi hari kebingungan berkurang, sampai suatu saat dasarnya terlihat. Dengan bayangan itu, setiap kebingungan baru terasa seperti kemunduran.',
          'Yang biasanya terjadi berbeda. ' + b('Begitu satu lapis pertanyaan terjawab, kamu baru bisa melihat lapis berikutnya.') + ' Orang yang belum tahu letak berkas tidak mungkin mempertanyakan apakah berkas itu sebaiknya dipecah. Pertanyaan kedua hanya tersedia bagi orang yang sudah melewati yang pertama.') },
      { id: 'tangga', title: 'Empat lapis pertanyaan', body:
        p('Ambil satu fitur: pengingat jadwal imunisasi di aplikasi posyandu. Orang yang sama akan menatapnya dengan pertanyaan berbeda seiring waktu.') +
        stack('Dari dasar ke atas', 'Setiap lapis bertumpu pada lapis di bawahnya.',
          { name: 'Haruskah?', does: 'Apakah pengingat lewat SMS masih tepat untuk ibu yang nomornya sering ganti?', without: 'kamu membangun dengan rapi sesuatu yang tidak menolong' },
          { name: 'Kenapa begini?', does: 'Kenapa pengingat dikirim malam, dan apa yang terjadi kalau diubah?', without: 'keputusan lama dibongkar tanpa tahu alasannya' },
          { name: 'Bagaimana caranya?', does: 'Bagaimana mengubah isi pesannya dan mengujinya?', without: 'kamu tahu tempatnya dan takut menyentuhnya' },
          { name: 'Di mana?', does: 'Berkas mana yang mengirim pengingat ini?', without: 'semua pertanyaan lain belum bisa dimulai' }) +
        p('Lapis atas tidak lebih mulia. Orang yang sangat berpengalaman pun kembali ke “di mana” setiap kali pindah proyek. Bedanya, ia sudah tahu bahwa lapis itu akan terlewati, sehingga ia tidak panik.') },
      { id: 'rasa', title: 'Kenapa kemajuan ini tidak terasa', body:
        p('Pertanyaan yang sudah terjawab berhenti terasa sebagai pengetahuan. Letak berkas pengingat kini sekadar hal yang kamu tahu, seperti letak sendok di dapur. Kepala tidak memberi tepuk tangan untuk itu. Perhatiannya sudah pindah ke pertanyaan yang belum terjawab.',
          'Lapis atas juga lebih lambat memberi kepastian. “Di mana” punya satu jawaban yang bisa langsung diperiksa. “Haruskah” mungkin baru terjawab setelah berbicara dengan kader posyandu, melihat data, dan tetap menyisakan ragu. Jadi wajar bila tahun kedua terasa lebih kabur daripada tahun pertama, padahal kemampuanmu bertambah.') +
        dots('Seberapa cepat pertanyaannya terjawab', 'Gambaran kasar, untuk membandingkan rasanya.',
          ['Di mana?', 5, 'Bisa diperiksa hari itu juga.'],
          ['Bagaimana caranya?', 4, 'Coba, lihat hasilnya, ulangi.'],
          ['Kenapa begini?', 2, 'Perlu riwayat dan orang yang masih ingat.'],
          ['Haruskah?', 1, 'Jawabannya sering berupa pilihan, dan bisa berubah.']) },
      { id: 'masak', title: 'Juru masak dan soal garam', body:
        p('Orang yang baru belajar memasak bertanya seberapa banyak garamnya. Setelah beberapa bulan, ia bertanya kapan garam dimasukkan. Bertahun-tahun kemudian ia berdiri di depan panci dan bertanya apakah masakan ini perlu garam sama sekali, atau cukup asam.',
          'Kalau kamu menilainya dari jumlah pertanyaan, ia tampak tidak pernah pandai. Kalau kamu mendengarkan isinya, jaraknya jelas. Pertanyaan terakhir itu hanya lahir dari ratusan panci sebelumnya.') },
      { id: 'teman', title: 'Dua orang, satu perubahan kode', body:
        p('Bayangkan kamu dan orang baru membuka perubahan yang sama: jam kirim pengingat digeser dari pukul tujuh malam ke pukul sembilan pagi. Ia bertanya, “Angkanya diatur di mana?” Kamu bertanya, “Kalau pagi, apakah kadernya sudah selesai mengisi data kemarin?”',
          'Kalian sama-sama bertanya, dan dari luar mungkin tampak sama bingungnya. Namun pertanyaanmu hanya bisa muncul karena kamu pernah melihat kader mengisi data menjelang malam. Pengalaman sering menyamar sebagai kegelisahan yang lebih spesifik.',
          'Karena itu, menghitung berapa kali kamu bertanya dalam sepekan tidak memberi tahu banyak hal. Isi pertanyaannya yang bercerita.') },
      { id: 'pakai', title: 'Membaca kemajuanmu dari pertanyaan', body:
        p('Cara memeriksanya sederhana. Cari lima pertanyaan yang kamu ajukan pada bulan-bulan awal, di riwayat obrolan atau catatan. Lalu kumpulkan lima yang terbaru.') +
        ul('Beri masing-masing label: di mana, bagaimana, kenapa, atau haruskah.',
          'Lihat apakah campurannya bergeser.',
          'Dari lima yang lama, hitung berapa yang sekarang bisa kamu jawab untuk orang lain.') +
        p('Kalau hampir semuanya masih “di mana” setelah lama bekerja di proyek yang sama, itu keterangan yang berguna. Mungkin petanya memang tidak pernah ditulis, mungkin kamu selalu diberi tugas sejenis. Minta satu tugas yang menuntut pertanyaan berbeda, dan sampaikan alasannya.') },
      { id: 'batas', title: 'Ketika bingung memang tanda masalah', body:
        p('Prinsip ini bisa disalahgunakan untuk menenangkan diri terlalu cepat. Kebingungan yang berganti jenis menandakan gerak. Kebingungan yang persis sama selama berbulan-bulan menandakan ada yang tersumbat, dan perlu dibicarakan dengan seseorang.',
          'Ada pula kebingungan yang berasal dari luar dirimu: prioritas yang berubah tiap hari, dua atasan dengan permintaan bertentangan, atau sistem yang memang ruwet. Itu tidak akan terurai dengan belajar lebih giat.',
          'Untuk selebihnya, lain kali rasa “kok aku masih bingung” datang, tulis pertanyaannya. Baca sekali lagi sambil bertanya: apakah setahun lalu aku bisa memikirkan ini? Kalau jawabannya tidak, kamu baru saja menemukan buktinya.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w51-34-mitos-tidak-betah-pasti-salahku',
    title: 'Mitos: Kalau Aku Tidak Betah, Pasti Salahku',
    excerpt: 'Sebagian kesulitan orang baru memang soal belajar. Sebagian lain berasal dari tempatnya. Cara membedakan keduanya sebelum kamu menyalahkan diri sendiri.',
    tags: ['Karier', 'Lingkungan kerja'],
    lead: 'Kamu menghitung kekuranganmu di perjalanan pulang. Daftarnya panjang. Anehnya, nama tempat kerjamu tidak pernah masuk.',
    sections: [
      { id: 'asal', title: 'Kenapa orang baru menunjuk dirinya dulu', body:
        p('Kamu satu-satunya hal yang baru di ruangan itu. Semua orang lain sudah di sana sebelum kamu datang dan tampak baik-baik saja. Maka kalau ada yang terasa salah, tersangkanya jelas.',
          'Kamu juga belum punya pembanding. Kalau ini pekerjaan pertamamu, ejekan di rapat bisa terlihat seperti “memang begini dunia kerja”. Orang yang pernah bekerja di tiga tempat mungkin langsung mengernyit. Kamu hanya mengira kulitmu kurang tebal. Lalu kamu berlatih menebalkannya, dan makin jarang bercerita.') },
      { id: 'dua', title: 'Dua jenis tidak betah', body:
        p('Keduanya terasa sama di dada: berat bangun pagi, lega saat hujan deras membuat rapat batal. Bedanya terlihat ketika kamu memperhatikan apa yang terjadi setelah kamu melakukan sesuatu yang wajar.') +
        table(['Yang kamu lakukan', 'Soal belajar', 'Soal tempatnya'],
          ['Bertanya dengan persiapan', 'Dijawab, kadang singkat', 'Ditertawakan atau dijadikan bahan rapat'],
          ['Membuat kesalahan', 'Diperbaiki bersama, dibahas sebabnya', 'Dicari orangnya, diungkit berbulan-bulan'],
          ['Mengaku belum bisa', 'Diberi waktu atau teman', 'Dipakai sebagai alasan merendahkan'],
          ['Pulang tepat waktu', 'Biasa saja', 'Disindir, padahal pekerjaan selesai'],
          ['Tiga bulan berlalu', 'Sedikit demi sedikit lebih ringan', 'Kamu makin pandai, dan tetap takut']) +
        p('Baris terakhir paling membantu. Kesulitan belajar menyusut bersama kemampuanmu. Kalau kemampuanmu naik dan rasa takutnya tidak turun, ada hal lain yang memeliharanya.') },
      { id: 'harga', title: 'Harga dari menyalahkan diri terus', body:
        p('Selama kamu yakin masalahnya kamu, satu-satunya jalan yang terlihat adalah berusaha lebih keras. Kamu datang lebih pagi, meminta maaf lebih banyak, bertanya lebih sedikit. Di tempat yang menghukum pertanyaan, cara itu membuatmu lebih sendirian tanpa mengubah apa pun.') +
        story('Bagaimana lingkarannya mengencang', 'Contoh rangkaian. Kamu bisa keluar di titik mana saja.',
          { at: 'Bulan 1', title: 'Pertanyaan ditertawakan', text: 'Kamu menyimpulkan pertanyaannya bodoh.', mood: 'down' },
          { at: 'Bulan 2', title: 'Kamu berhenti bertanya', text: 'Kesalahan bertambah karena kamu menebak.', mood: 'down' },
          { at: 'Bulan 3', title: 'Kesalahannya diungkit', text: 'Kini ada bukti bahwa kamu memang kurang.', mood: 'down' },
          { at: 'Bulan 4', title: 'Seorang teman bertanya', text: '“Di tempatku, orang yang bertanya begitu dibantu. Kok di sana ditertawakan?”', tag: 'pembanding', mood: 'up' }) +
        p('Pembanding dari luar sering menjadi hal pertama yang membuka lingkaran itu.') },
      { id: 'periksa', title: 'Memeriksa sebelum menyimpulkan', body:
        p('Satu hari buruk tidak cukup untuk menghakimi siapa pun, termasuk tempat kerjamu. Kumpulkan sedikit keterangan.') +
        ol(b('Catat kejadiannya, tanpa tafsir.') + ' Tanggal, apa yang dikatakan, siapa yang ada di sana.',
          b('Lihat apakah hanya kamu.') + ' Bagaimana orang baru lain diperlakukan? Kenapa orang sebelum kamu pergi?',
          b('Coba satu permintaan yang jelas.') + ' “Bisa kita bahas kesalahan berdua dulu sebelum di rapat?” Tanggapannya memberi tahu banyak hal.',
          b('Ceritakan kepada orang di luar.') + ' Teman seprofesi, kakak kelas, keluarga yang kamu percaya.') +
        p('Kalau kamu menghadapi pelecehan, ancaman, atau diminta melakukan sesuatu yang melanggar hukum, langkah-langkah itu tidak perlu ditunggu. Cari bantuan segera, dari bagian yang berwenang di kantor, orang yang kamu percaya, atau lembaga pendamping di luar.') },
      { id: 'pembanding', title: 'Pertanyaan yang bisa kamu bawa ke teman', body:
        p('Teman di tempat lain tidak bisa menilai kantormu dari jauh, dan kamu pun sebaiknya tidak membocorkan rahasia pekerjaan. Yang bisa dibandingkan adalah kebiasaannya:') +
        ul('“Kalau orang baru di tempatmu salah merilis, apa yang terjadi sesudahnya?”',
          '“Berapa lama kamu diberi waktu sebelum diharapkan mandiri?”',
          '“Kapan terakhir kali atasanmu bilang ‘aku juga tidak tahu’?”',
          '“Kalau kamu bertanya hal yang sama dua kali, bagaimana tanggapannya?”') +
        p('Tanyakan kepada dua atau tiga orang, sebab satu tempat yang sangat baik juga bisa memberi ukuran yang miring. Kalau jawaban mereka mirip dan keadaanmu jauh berbeda, kamu sudah mendapat keterangan yang tidak bisa diperoleh dari merenung sendirian di perjalanan pulang.') },
      { id: 'benar', title: 'Ketika sebagian memang dari diri sendiri', body:
        p('Mitos yang sebaliknya sama tidak membantunya: semua hal yang tidak enak adalah kesalahan kantor. Umpan balik yang jujur terasa perih di tempat paling sehat sekalipun. Bulan-bulan awal di tempat yang baik pun melelahkan, karena semuanya baru.',
          'Bisa juga keduanya benar sekaligus. Kamu masih perlu belajar menaksir waktu, dan atasanmu tetap tidak pantas membentak ketika taksiranmu meleset. Mengakui yang pertama tidak membuat yang kedua menjadi wajar.') },
      { id: 'pergi', title: 'Pergi juga pilihan yang sah', body:
        p('Kalau tempatnya memang bermasalah, kamu punya beberapa jalan: meminta perubahan, pindah tim, atau mencari pekerjaan lain. Keadaan setiap orang berbeda. Ada tagihan, ada keluarga, ada pasar kerja yang sedang sepi, jadi bertahan sambil mencari pun masuk akal.') +
        quote('“Aku masih belajar, dan tempat ini membuat belajar jadi menakutkan.”') +
        p('Coba ucapkan kalimat itu untuk menggantikan “pasti salahku”. Kedua bagiannya boleh benar. Yang pertama kamu kerjakan setiap hari. Yang kedua perlu kamu ceritakan kepada seseorang, dan hari ini adalah waktu yang baik untuk memilih siapa orangnya.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w51-35-pertanyaan-tiga-kalimat',
    title: 'Pertanyaan Tiga Kalimat, Terkirim Sebelum Makan Siang',
    excerpt: 'Aku sedang mencoba, aku sudah mencoba, aku berhenti di sini. Isi tiga kalimat ini untuk satu hal yang membuatmu mentok, lengkap dengan contoh yang diperbaiki.',
    tags: ['Meminta bantuan', 'Komunikasi'],
    lead: 'Pilih satu hal yang sudah lebih dari sehari membuatmu mentok. Satu saja. Yang lain boleh menunggu sampai yang ini terkirim.',
    sections: [
      { id: 'cetakan', title: 'Cetakannya', body:
        ol('“Aku sedang mencoba …”', '“Aku sudah mencoba … dan hasilnya …”', '“Aku berhenti di … Boleh minta petunjuk?”') +
        p('Kalimat pertama memberi tujuan, sehingga orang bisa berkata “oh, ada jalan yang lebih pendek”. Kalimat kedua memberi bukti, sehingga ia tidak mengulang langkahmu. Kalimat ketiga menunjuk satu titik, sehingga ia tahu dari mana mulai membantu.',
          'Urutannya sengaja begitu. Orang yang langsung menulis titik macetnya sering mendapat jawaban untuk masalah yang salah.') },
      { id: 'mentah', title: 'Mulai dari pesan mentahnya', body:
        p('Supaya nyata, pakai satu kasus. Kamu bekerja di aplikasi kasir kedai kopi dan sudah sehari setengah berkutat dengan cetak struk. Pesan yang hampir kamu kirim berbunyi: “Printernya nggak mau jalan, ada yang tahu kenapa?”',
          'Pesan itu jujur, tetapi pembacanya harus mengajukan empat pertanyaan sebelum bisa menolong. Printer yang mana? Tidak jalan bagaimana? Kapan terakhir berhasil? Apa yang sudah kamu coba?') },
      { id: 'isi', title: 'Isi satu per satu', body:
        p(b('Kalimat 1, tujuannya.') + ' Tanyakan pada diri sendiri: kalau ini berhasil, siapa yang bisa melakukan apa? “Aku sedang mencoba membuat kasir bisa mencetak ulang struk dari halaman riwayat.” Ternyata masalahnya hanya soal cetak ulang. Cetak biasa baik-baik saja, dan kamu baru sadar pesan mentahmu tidak menyebutkannya.',
          b('Kalimat 2, percobaan dan hasil.') + ' Tulis paling banyak tiga percobaan, masing-masing dengan hasilnya. “Sudah kucoba” tanpa hasil sama saja dengan belum bercerita. “Aku sudah mencoba memanggil fungsi cetak yang sama dengan halaman kasir. Hasilnya kertas keluar, tetapi kosong. Datanya sudah kuperiksa dan terisi.”',
          b('Kalimat 3, titik berhenti.') + ' Sebut hal terakhir yang kamu yakini dan hal pertama yang tidak kamu tahu. “Aku berhenti di beda kedua halaman itu: aku tidak tahu apa yang disiapkan halaman kasir sebelum mencetak. Boleh minta petunjuk?”') },
      { id: 'hasil', title: 'Sebelum dan sesudah', body:
        fig('Perjalanan sebuah pertanyaan', 'Perhatikan berapa kali pesan harus bolak-balik.',
          row(node('Pesan mentah', '“Printernya nggak mau jalan”'), arr('4 pertanyaan balik'), node('Baru mulai dibantu', 'Sesudah makan siang')),
          row(node('Tiga kalimat', 'Tujuan, percobaan, titik berhenti', true), arr('langsung'), node('Dibantu', '“Oh, templatenya harus dimuat dulu”'))) +
        p('Contoh jawaban itu tidak terjadi karena rekanmu jenius. Ia bisa menjawab karena kamu sudah menyempitkan masalahnya sampai ke satu perbedaan antara dua halaman.') },
      { id: 'macet', title: 'Kalau ada kalimat yang tidak bisa diisi', body:
        table(['Yang macet', 'Artinya', 'Langkah berikutnya'],
          ['Kalimat 1', 'Tujuan tugasnya belum jelas bagimu', 'Itulah pertanyaanmu. Kirim ke pemberi tugas.'],
          ['Kalimat 2', 'Kamu belum mencoba apa pun', 'Coba satu hal selama lima belas menit, atau akui belum tahu mulai dari mana.'],
          ['Kalimat 3', 'Titik macetnya lebih dari satu', 'Pilih yang paling awal. Yang lain sering ikut hilang.']) +
        p('“Aku belum tahu harus mulai dari mana” juga pertanyaan yang sah, terutama pada pekan-pekan pertama. Lebih baik ia diucapkan pagi ini daripada menyamar menjadi kesibukan selama tiga hari.') },
      { id: 'lisan', title: 'Versi lisan, untuk orang di sebelahmu', body:
        p('Cetakan yang sama berlaku ketika kamu menghampiri meja seseorang. Ucapkan ketiganya sebelum menunjukkan layar: “Aku lagi bikin cetak ulang. Sudah kupanggil fungsi yang sama, kertasnya keluar kosong. Aku mentok di apa yang disiapkan halaman kasir. Sempat lima menit?”',
          'Kalau langsung menyodorkan layar, orang akan membaca kode dari baris pertama yang terlihat dan mulai mengomentari hal lain, misalnya penamaan. Tujuan di awal menjaga percakapan tetap pada masalahmu.',
          'Ada bonus kecil. Banyak pertanyaan terjawab saat diucapkan keras-keras, sebelum orang di depanmu sempat menarik napas. Menyusun tiga kalimat memaksamu berjalan ulang dari awal, dan di jalan itulah langkah yang terlewat biasanya kelihatan. Kalau itu terjadi, katakan saja, “Eh, ketemu. Makasih sudah didengarkan.” Tidak ada waktu yang terbuang.') },
      { id: 'kirim', title: 'Kirim, lalu tutup lingkarannya', body:
        p('Targetnya sebelum makan siang. Alasannya praktis: orang masih punya sisa hari untuk menjawab, dan kamu tidak membawa masalah itu ke meja makan. Pilih saluran tim kalau isinya tidak rahasia, supaya siapa pun yang tahu bisa membantu.') +
        checks('Sebelum menekan kirim',
          'Ketiga kalimatnya terisi, tanpa cerita tambahan.',
          'Pesan error ditempel sebagai teks, sehingga bisa dicari dan disalin.',
          'Tidak ada kunci akses atau data pelanggan di dalamnya.',
          'Hanya ada satu pertanyaan.',
          'Jelas kapan kamu butuh jawabannya.') +
        p('Setelah terjawab, luangkan tiga menit. Balas dengan apa yang akhirnya berhasil, lalu tulis masalah dan jawabannya di tempat yang bisa ditemukan orang baru berikutnya. Untuk kasus tadi cukup satu baris di panduan: “Cetak ulang struk butuh memuat template dulu, lihat halaman kasir.”',
          'Kalau masalahnya darurat, misalnya semua kedai tidak bisa menerima pembayaran, lupakan cetakan ini. Telepon seseorang, katakan apa yang mati, dan rapikan ceritanya nanti.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w51-36-kertas-kecil-di-meja-lama',
    title: 'Kertas Kecil yang Ingin Kamu Selipkan di Meja Lama',
    excerpt: 'Kamu boleh mengirim satu kalimat kepada dirimu di hari pertama kerja. Apa isinya? Panduan menulisnya, membacanya kembali, dan memakainya untuk hari ini.',
    tags: ['Refleksi', 'Karier'],
    lead: 'Kertasnya seukuran bungkus permen karet. Muat satu kalimat, itu pun kalau hurufnya kecil.',
    sections: [
      { id: 'tulis', title: 'Tulis dulu, tanpa menjadi bijak', body:
        p('Bayangkan meja tempat kamu pertama kali bekerja, atau meja belajarmu ketika mulai mengenal kode. Ada dirimu di sana, sedang keluar sebentar mengambil minum. Kamu punya waktu untuk menyelipkan satu kertas di bawah papan ketiknya.',
          'Tulis kalimat pertama yang datang. Jangan memilih yang terdengar bagus di dinding kantor. “Tanya aja, dia baik” lebih berguna daripada “Teruslah bertumbuh”. Kalau yang muncul justru “Simpan kopinya jauh dari laptop”, tulis juga. Kertas itu milikmu.') },
      { id: 'jenis', title: 'Kalimatmu termasuk yang mana?', body:
        p('Sekarang baca kembali kalimat itu dan cocokkan. Mungkin ia berada di antara dua baris.') +
        table(['Nadanya', 'Contoh', 'Yang mungkin sedang kamu bawa'],
          ['Menenangkan', '“Semua orang juga bingung.”', 'Dulu kamu merasa sendirian'],
          ['Memperingatkan', '“Jangan janji selesai sore ini.”', 'Ada kejadian yang masih kamu ingat'],
          ['Memberi izin', '“Kamu boleh pulang.”', 'Kamu lama menunggu seseorang mengatakannya'],
          ['Menunjukkan jalan', '“Bagian gudang tahu jawabannya.”', 'Kamu berputar jauh sebelum menemukan orang yang tepat'],
          ['Meminta maaf', '“Maaf, aku keras sekali padamu.”', 'Kamu mulai lebih lunak kepada diri sendiri']) +
        p('Tidak ada nada yang lebih dewasa. Yang berguna adalah kolom ketiganya, karena ia menunjukkan apa yang dulu kurang.') },
      { id: 'uji', title: 'Apakah dirimu yang dulu akan percaya?', body:
        p('Ini bagian yang sering mengejutkan. Banyak dari kalimat itu sebenarnya pernah diucapkan seseorang kepadamu. Seorang senior mungkin sudah berkata “tanya saja” di hari pertama. Kamu mengangguk dan tidak melakukannya.',
          'Jadi tanyakan: apa yang membuat nasihat itu tidak sampai? Barangkali terlalu umum. Barangkali orang yang mengucapkannya tampak terlalu sibuk. Barangkali kamu perlu mengalaminya sendiri lebih dulu.') +
        vs('Mempertajam kalimatnya', 'Mudah dilewatkan', 'Sulit diabaikan',
          ['“Jangan takut bertanya.”', '“Pertanyaan soal format tanggal itu, tanyakan hari Senin. Jawabannya dua menit.”'],
          ['“Jaga kesehatan.”', '“Makan siang jangan di depan layar.”'],
          ['“Percaya diri saja.”', '“Taksiranmu benar. Ucapkan.”']) +
        p('Coba tulis ulang kalimatmu dengan satu kejadian di dalamnya. Ia akan lebih panjang sedikit, dan jauh lebih jujur.') },
      { id: 'balik', title: 'Kalau kamu sekarang di tahun pertama', body:
        p('Balik arah kertasnya. Tulis satu pertanyaan kepada dirimu di tahun kedua. Beberapa pembuka yang bisa dipinjam:') +
        ul('“Apakah … akhirnya masuk akal?”',
          '“Kapan rasa takut soal … berhenti, dan karena apa?”',
          '“Apa yang sekarang kukejar dan ternyata tidak perlu?”',
          '“Siapa yang seharusnya kuajak bicara lebih cepat?”') +
        p('Pertanyaan yang kamu pilih menunjukkan apa yang paling menekan saat ini. Kalau isinya “apakah aku akan dianggap mampu?”, cobalah menanyakannya lebih dekat: kepada atasanmu, pekan ini, dengan kalimat “menurutmu apa yang sudah baik dan apa yang perlu kulatih?”. Tidak perlu menunggu setahun untuk sebagian jawabannya.') },
      { id: 'dua', title: 'Tulis satu lagi dari sudut yang lain', body:
        p('Sekarang bayangkan kertas itu ditulis oleh orang yang menemanimu waktu itu: rekan semeja, penguji, atau kakak yang mendengarkan keluhanmu di telepon. Apa yang akan ia tulis untukmu?',
          'Kalimat mereka biasanya lebih ramah. Kamu menulis “jangan terlalu lambat”, sedangkan mereka mungkin menulis “kamu teliti, itu kenapa lama”. Dari dalam, yang terlihat hanya kekurangannya. Dari kursi sebelah, usahanya juga kelihatan.',
          'Kalau orangnya masih bisa dihubungi, tanyakan sungguhan. “Waktu aku baru masuk, menurutmu aku seperti apa?” Pertanyaan ini agak canggung selama sepuluh detik, lalu sering berubah menjadi obrolan paling hangat pekan itu. Bandingkan jawabannya dengan kalimatmu, dan perhatikan bagian yang tidak pernah kamu sebutkan.') },
      { id: 'kini', title: 'Siapa yang butuh kertas itu hari ini?', body:
        p('Dirimu yang dulu tidak akan pernah menerima kertas itu. Ada dua orang yang bisa.') +
        fig('Dua alamat yang masih bisa dituju', 'Pilih satu untuk hari ini.',
          row(ask('Untuk siapa kalimatmu berguna sekarang?')),
          row(node('Orang baru di dekatmu', 'Ucapkan dengan kejadiannya, lalu tawarkan bantuan'), node('Dirimu sendiri', 'Periksa apakah kamu masih melanggarnya', true))) +
        p('Alamat kedua sering lebih menyengat. Orang yang menulis “kamu boleh pulang” kadang masih duduk di kantor ketika menulisnya. Orang yang menulis “tanya saja” mungkin sedang menyimpan satu pertanyaan sejak kemarin. Kalau itu kamu, kalimatnya sudah tersedia. Tinggal diikuti. Kerjakan sebelum menutup halaman ini, selagi rasanya masih dekat dan alasannya belum sempat kamu susun.') },
      { id: 'tempel', title: 'Satu langkah penutup', body:
        p('Tulis kalimat itu di kertas sungguhan dan tempel di tempat yang kamu lihat setiap pagi. Beri tanggal di pojoknya. Beberapa bulan lagi, baca lagi dan tanyakan apakah kamu masih akan memilih kalimat yang sama.',
          'Kalau jawabannya tidak, ganti kertasnya dan simpan yang lama. Setumpuk kertas kecil bertanggal bisa bercerita tentang perjalananmu lebih baik daripada daftar jabatan.',
          'Kalau yang kamu temukan ternyata kenangan yang berat, tidak apa-apa berhenti di tengah. Ceritakan kepada orang yang kamu percaya. Latihan ini dibuat untuk menemanimu, dan ia bisa menunggu.') },
    ],
  },
];
