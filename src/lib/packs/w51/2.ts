import { p, ul, ol, b, quote, table, vs, checks, story, chat, cycle, quad, dots, receipt, fig, row, node, arr } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w51-07-tiga-hal-yang-dikira-penting',
    title: 'Pintar, Serba Tahu, Cepat: Tiga Kejaran yang Bikin Sepi',
    excerpt: 'Tiga hal ini terasa seperti syarat bertahan di tahun pertama. Masing-masing masuk akal, dan ketiganya punya efek samping yang sama: tak ada yang menolongmu.',
    tags: ['Karier', 'Tahun pertama'],
    lead: 'Tidak ada yang menyuruhmu mengejarnya. Tahu-tahu kamu sudah berlari, dan dari luar larimu kelihatan bagus sekali.',
    sections: [
      { id: 'pintar', title: 'Kejaran pertama: terlihat pintar', body:
        p('Di hari-hari awal, setiap percakapan terasa seperti lanjutan wawancara. Orang menyebut sesuatu yang belum kamu kenal, lalu kamu mengangguk dan mencari artinya diam-diam di toilet. Cara itu berhasil untuk satu istilah. Untuk dua puluh istilah sehari, kamu mulai sering ke toilet.',
          'Yang membuatnya mahal adalah penundaan. Istilah yang tidak kamu tanyakan pada hari Senin akan dipakai di dalam penjelasan hari Selasa. Pada hari Kamis kamu tidak lagi bingung pada satu kata, tetapi pada satu rapat penuh. Dan sekarang bertanya terasa makin berat, karena semua orang mengira kamu sudah mengikuti sejak awal.') +
        p('Ada cara yang lebih tenang untuk terlihat cakap. Orang yang bertanya, “Ini sama dengan yang tadi disebut di bagian pembayaran, atau berbeda?” terdengar mengikuti pembicaraan. Pertanyaannya mengaku tidak tahu, dan pada saat yang sama menunjukkan bahwa ia menyimak.') },
      { id: 'alat', title: 'Kejaran kedua: tahu semua alat', body:
        p('Daftarnya panjang, dan orang-orang di internet menambahkannya setiap pekan. Kamu membuka tujuh tutorial, menyelesaikan bagian pengenalan dari masing-masing, lalu merasa bersalah pada semuanya.',
          'Pengenalan memang menyenangkan. Semua contohnya jalan, tidak ada data yang aneh, tidak ada pelanggan yang menelepon. Bagian yang mengajarkan sesuatu biasanya baru dimulai ketika alat itu dipakai untuk urusan sungguhan dan menolak bekerja sama. Di situlah tujuh tutorial tadi ditinggalkan.') +
        p('Sementara itu, tim di sebelahmu mungkin hanya memakai tiga atau empat alat setiap hari. Kamu bisa mengetahuinya dengan bertanya sekali, dan daftar panjang itu langsung menyusut menjadi ukuran manusia.') },
      { id: 'cepat', title: 'Kejaran ketiga: cepat', body:
        p('Seseorang bertanya kapan selesai. Menurut hatimu dua hari, tetapi mulutmu berkata “sore ini”. Sorenya belum selesai. Kamu melanjutkannya di rumah sampai larut, dan besok pagi hasilnya sudah ada.') +
        story('Bagaimana satu janji melahirkan ukuran palsu', 'Jam lembur itu tidak pernah tercatat, jadi tidak ada yang bisa memperhitungkannya.',
          { at: 'Pagi', title: 'Berjanji sore ini', text: 'Perkiraan jujurnya dua hari.' },
          { at: 'Sore', title: 'Belum selesai', text: 'Kamu berkata “tinggal sedikit lagi”.', mood: 'down' },
          { at: 'Malam', title: 'Dikerjakan diam-diam', text: 'Tidak ada seorang pun yang tahu.', tag: 'tak tercatat', mood: 'down' },
          { at: 'Besok', title: 'Selesai, dipuji cepat', text: 'Terasa enak sebentar.', mood: 'up' },
          { at: 'Lusa', title: 'Tugas serupa datang', text: 'Diberi waktu satu hari, sesuai ukuran kemarin.', mood: 'down' }) +
        p('Pujian itu tulus. Hanya saja ia diberikan kepada angka yang keliru, dan angka itulah yang dipakai untuk rencana berikutnya.') },
      { id: 'samping', title: 'Efek samping yang sama', body:
        p('Ketiga kejaran tadi berangkat dari ketakutan yang wajar: jangan sampai tampak sebagai orang yang salah direkrut. Hasilnya sama persis. Orang di sekitarmu tidak tahu kamu butuh bantuan.') +
        table(['Yang kamu tampilkan', 'Yang disimpulkan orang', 'Yang tidak pernah terjadi'],
          ['Mengangguk di rapat', 'Ia sudah paham', 'Tidak ada yang menjelaskan istilahnya'],
          ['Menyebut banyak alat', 'Ia sudah punya jalur sendiri', 'Tidak ada yang menunjukkan alat mana yang dipakai di sini'],
          ['Selesai lebih cepat', 'Tugasnya pas untuknya', 'Tidak ada yang membagi bebannya']) +
        p('Senior yang mau menolong melewati mejamu sambil membatin, syukurlah, yang ini lancar. Ia lalu duduk di sebelah orang lain. Kamu tidak diabaikan. Kamu hanya berhasil meyakinkannya.') },
      { id: 'ganti', title: 'Tiga pengganti yang lebih murah', body:
        p('Kamu tidak perlu berubah menjadi orang yang menceritakan segala kesulitan. Ganti saja satu gerakan kecil di tiap kejaran.') +
        ul(b('Dari mengangguk ke mencatat.') + ' Tulis istilahnya di depan orang banyak. Setelah rapat, tanyakan satu kepada orang terdekat.',
          b('Dari tujuh alat ke satu tugas.') + ' Pelajari apa yang dibutuhkan pekerjaanmu sekarang, sampai kamu bisa memakainya tanpa contekan.',
          b('Dari janji ke kabar.') + ' Katakan “kukira dua hari, besok siang kukabari sudah sampai mana.” Lalu benar-benar beri kabar, termasuk kalau meleset.') +
        p('Yang ketiga membangun kepercayaan dengan cara yang mengejutkan. Orang yang memberi kabar buruk lebih awal ternyata lebih enak diajak bekerja daripada orang yang selalu bilang aman sampai hari terakhir.') +
        p('Kalau ketiganya terasa berat sekaligus, mulai dari yang paling jarang dilihat orang. Mencatat istilah bisa kamu lakukan hari ini juga tanpa persetujuan siapa pun, dan catatan itu akan memberimu bahan ketika kamu siap bertanya.') },
      { id: 'jujur', title: 'Pintar dan cepat tetap berguna', body:
        p('Tidak ada yang salah dengan ingin paham, ingin menguasai alat, atau ingin gesit. Semua itu datang sebagai hasil dari pekerjaan yang diulang. Masalahnya muncul ketika kamu harus menampilkannya sebelum sempat memilikinya.',
          'Ada pula tempat kerja yang memang memperlakukan ketidaktahuan sebagai aib. Kalau tempatmu seperti itu, pilih orang yang aman untuk bertanya dan jangan memaksakan keterbukaan di depan semua orang.',
          'Kalau saat ini kamu sedang sibuk terlihat baik-baik saja, tenang. Banyak orang memulai dari sana. Pilih satu dari tiga kejaran di atas, yang paling melelahkan, dan longgarkan sedikit besok pagi.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w51-08-namamu-disebut-setelah-singkatan',
    title: '“Kamu yang Pegang, Ya?” Padahal Istilahnya Belum Kamu Kenal',
    excerpt: 'Semua mengangguk pada satu singkatan, kamu ikut. Lima menit kemudian singkatan itu disebut bersama namamu. Ini yang bisa dikatakan saat semua menoleh.',
    tags: ['Rapat', 'Komunikasi'],
    lead: 'Pulpenmu berhenti di tengah kata. Enam wajah menoleh, dan kamu baru sadar anggukan tadi dihitung sebagai jawaban.',
    sections: [
      { id: 'ruang', title: 'Kembali ke lima menit sebelumnya', body:
        p('Rapatnya membahas aplikasi koperasi. Seseorang berkata, “Yang rekon jangan sampai lewat tanggal lima.” Semua mengangguk. Kamu tidak tahu apa itu rekon, tetapi kalimatnya sudah berjalan terus, dan memotong rapat untuk satu kata terasa berlebihan. Jadi kepalamu ikut bergerak.',
          'Anggukan itu sebenarnya hanya berarti “silakan lanjut”. Sayangnya di ruangan ini ia juga berarti “aku mengerti”. Ketika pembagian tugas tiba, namamu terdengar masuk akal: kamu kelihatan paham, dan pekerjaanmu sedang longgar.') },
      { id: 'pilihan', title: 'Yang bisa kamu katakan saat semua menoleh', body:
        p('Kamu punya waktu sekitar satu tarikan napas. Untungnya kalimat yang dibutuhkan pendek.') +
        chat('Bertanya setelah terlanjur mengangguk', 'Mengaku saat ini hanya memakan sepuluh detik.',
          { who: 'Pemimpin rapat', text: 'Rekon bulan ini kamu yang pegang, ya?' },
          { who: 'Kamu', text: 'Mau. Sebelum kusanggupi, rekon di sini maksudnya mencocokkan apa dengan apa?', me: true },
          { who: 'Bendahara', text: 'Catatan simpanan di aplikasi dengan mutasi rekening bank. Harus sama.' },
          { who: 'Kamu', text: 'Oke. Habis ini boleh kulihat contoh bulan lalu?', me: true }) +
        p('Perhatikan kata “di sini”. Banyak singkatan memang punya arti yang berbeda antara satu tempat dan tempat lain, sehingga pertanyaanmu terdengar seperti ketelitian. Dan memang begitu adanya.',
          'Kalau suaramu tercekat, pakai yang lebih pendek lagi: “Aku mau, tapi butuh dijelaskan dulu setelah rapat. Dengan siapa enaknya?” Kamu tetap menerima, sambil memberi tahu bahwa ada yang belum lengkap.') +
        p('Ada satu versi yang sebaiknya dihindari: “Oke, nanti kucari tahu.” Kalimat ini terdengar mandiri, tetapi ia menutup percakapan tepat ketika orang yang mengerti masih duduk di depanmu. Mereka akan membereskan laptopnya dengan perasaan bahwa semua sudah jelas.') },
      { id: 'jebakan', title: 'Kenapa “oke” terasa jauh lebih mudah', body:
        dots('Yang menarikmu ke arah “oke”', 'Perbandingan rasa, tanpa pengukuran apa pun.',
          ['Semua orang sedang menoleh', 5, 'Diam satu detik terasa seperti satu menit.'],
          ['Tadi sudah mengangguk', 4, 'Bertanya sekarang berarti membuka anggukan itu.'],
          ['Bisa dicari nanti', 4, 'Internet tahu arti kata, tidak tahu arti di tim ini.'],
          ['Tidak ingin memperpanjang rapat', 2, 'Padahal penjelasannya hanya sekalimat.']) +
        p('Alasan ketiga paling sering menjebak. Kamu mencari “rekon” malam itu dan menemukan sepuluh penjelasan yang rapi. Tak satu pun menyebut bahwa di koperasi ini simpanan sukarela dicatat terpisah. Kamu mengerjakan sesuatu yang benar menurut internet dan salah menurut bendahara.') },
      { id: 'telanjur', title: 'Kalau rapatnya sudah bubar', body:
        p('Mungkin kamu terlanjur berkata “oke” dan orang-orang sudah berdiri. Kesempatannya belum hilang. Sepuluh menit setelah rapat adalah waktu terbaik kedua, sebab isinya masih segar di kepala semua orang.') +
        ol(b('Tulis apa yang kamu dengar.') + ' “Rekon, tanggal lima, simpanan, bendahara tahu.” Potongan pun cukup.',
          b('Dekati orang yang paling paham.') + ' Biasanya ia yang menyebut kata itu pertama kali, atau yang menambahkan detail.',
          b('Ucapkan apa adanya.') + ' “Tadi aku mengiyakan rekon, tapi aku belum tahu isinya. Boleh lima menit?”',
          b('Ulangi dengan kalimatmu.') + ' “Jadi aku mencocokkan dua daftar, dan kalau ada selisih kulaporkan ke kamu.” Kalau ada yang keliru, ia akan membetulkannya saat itu juga.') +
        p('Hampir semua orang akan menjawab dengan biasa saja. Bagi mereka, kamu baru saja mencegah pekerjaan yang salah arah sampai tanggal lima.') +
        p('Pilih kata “mengiyakan” dan ucapkan tanpa bumbu. Kamu tidak perlu menceritakan betapa gugupnya tadi, dan tidak perlu mengarang alasan bahwa suaranya kurang terdengar. Pengakuan yang datar justru membuat percakapan cepat beralih ke isi pekerjaannya.') },
      { id: 'tunda', title: 'Yang terjadi kalau dibiarkan', body:
        p('Besok kamu berniat bertanya, tetapi pagi itu ramai. Lusa rasanya sudah terlambat. Pada hari keempat, seseorang bertanya, “Rekonnya sudah sampai mana?” Sekarang ada dua hal yang harus kamu akui: kamu belum mengerti, dan kamu sudah diam selama empat hari.',
          'Hal pertama hampir tidak pernah membuat orang marah. Hal kedua yang mengusik, sebab orang lain sudah menyusun rencana di atas jawabanmu.') +
        p('Kalau kamu sudah berada di hari keempat, sampaikan keduanya dalam satu tarikan napas: “Aku belum mulai, karena ternyata aku belum paham maksudnya, dan seharusnya kubilang sejak Senin. Hari ini bisa dijelaskan?” Tidak nyaman, memang. Hari kelima akan lebih tidak nyaman lagi.') },
      { id: 'berikut', title: 'Untuk rapat berikutnya', body:
        p('Siapkan satu kebiasaan yang membuat anggukanmu tidak lagi menipu. Saat mendengar kata asing, tuliskan dan beri tanda tanya. Kalau dalam dua atau tiga menit kata itu belum terjelaskan dan masih dipakai, angkat tangan: “Sebentar, rekon itu apa?”',
          'Tidak semua istilah perlu dihentikan di tengah jalan. Kalau pembahasannya jauh dari pekerjaanmu, catat dan tanyakan belakangan. Patokannya kedekatan: semakin besar kemungkinan namamu disebut bersama kata itu, semakin cepat ia perlu kamu mengerti.',
          'Sering kali, setelah satu orang bertanya, ada kepala lain yang ikut terangkat dengan lega. Kamu mungkin mengira hanya kamu yang tidak tahu. Orang di seberang meja sedang mengira hal yang sama tentang dirinya.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w51-09-sinyal-lancar-menjauhkan-bantuan',
    title: 'Bantuan Mengalir ke Tempat yang Terlihat Membutuhkan',
    excerpt: 'Selalu menjawab “lancar” terasa aman, tetapi orang memercayainya lalu pergi menolong yang lain. Satu kebingungan yang disebut jelas bisa membalik arahnya.',
    tags: ['Kerja tim', 'Komunikasi'],
    lead: 'Pramusaji di rumah makan yang ramai tidak mendatangi meja yang tampak tenang. Ia datang ke meja yang mengangkat tangan.',
    sections: [
      { id: 'prinsip', title: 'Perhatian itu terbatas', body:
        p('Orang yang mampu menolongmu biasanya juga orang yang paling sibuk. Ia membagi waktunya berdasarkan apa yang terlihat. Meja mana yang macet? Siapa yang wajahnya kusut? Tugas mana yang sudah merah di papan?',
          'Ketika kamu menjawab “lancar”, ia melakukan hal yang masuk akal: mencoretmu dari daftar dan pindah ke orang lain. Ia tidak lalai. Ia memakai informasi yang kamu berikan.',
          'Prinsipnya kira-kira begini: ' + b('bantuan mengikuti sinyal, dan sinyal hanya bisa datang dari orang yang mengalami masalahnya') + '. Semakin rapi kamu menutupi, semakin kecil peluang ada yang datang.') },
      { id: 'putaran', title: 'Putaran yang menguatkan dirinya sendiri', body:
        cycle('Bagaimana “lancar” memperbanyak kesulitan', 'Putaran ini bisa diputus di langkah mana saja, dan paling murah di langkah pertama.', 'Lancar',
          ['Menjawab “lancar”', 'karena mengaku bingung terasa berisiko.'],
          ['Bantuan pergi', 'ke orang yang kesulitannya terlihat.'],
          ['Masalah membesar', 'sebab dikerjakan sendirian lebih lama.'],
          ['Makin sulit mengaku', 'karena sekarang harus menjelaskan kenapa diam.']) +
        p('Langkah keempat yang membuatnya lengket. Mengaku bingung setelah satu jam itu ringan. Mengaku bingung setelah sepekan melaporkan semuanya aman butuh keberanian yang jauh lebih besar, padahal kebingungannya mungkin sama.') +
        p('Lihat juga dari sisi orang yang hendak menolong. Ketika masalahmu akhirnya terbongkar, ia ikut merasa bersalah karena tidak menyadarinya. Kabar yang datang lebih awal melindungi kalian berdua dari percakapan yang serba salah itu.') },
      { id: 'dosis', title: 'Satu kebingungan, disebut dengan jelas', body:
        p('Memutus putaran ini tidak menuntutmu mengumumkan semua keraguan. Itu malah membuat orang bingung harus mulai dari mana. Cukup satu hal yang nyata.') +
        table(['Yang diucapkan', 'Apa yang bisa dilakukan pendengar'],
          ['“Lancar.”', 'Tidak ada'],
          ['“Aku bingung semuanya.”', 'Menghibur, lalu ikut bingung'],
          ['“Agak susah, tapi aman.”', 'Menebak-nebak, biasanya memilih “aman”'],
          ['“Bagian hitung denda belum kupahami. Kenapa hari libur ikut dihitung?”', 'Menjelaskan, atau menunjuk orang yang tahu']) +
        p('Contoh terakhir berasal dari aplikasi perpustakaan, tetapi bentuknya berlaku di mana saja: nama bagiannya, lalu satu pertanyaan. Ini seperti membuka satu pintu dan berdiri di sebelahnya. Orang tahu harus masuk lewat mana.') +
        p('Kalau kamu belum bisa menyusun pertanyaannya, sebutkan saja tempatnya. “Aku mandek di berkas denda, belum tahu harus bertanya apa” tetap berguna. Orang yang pernah lewat sana biasanya langsung mengenali batu yang membuatmu tersandung.') },
      { id: 'domain', title: 'Mengapa dokter bertanya “sakitnya di mana?”', body:
        p('Bayangkan kamu datang ke klinik dan menjawab setiap pertanyaan dengan “baik-baik saja, Dok”. Dokternya bisa sangat ahli dan tetap tidak bisa berbuat apa-apa. Keahliannya butuh pintu masuk: sebelah mana, sejak kapan, lebih sakit saat apa.',
          'Pasien juga tidak perlu tahu nama penyakitnya. “Perih di sini setelah makan pedas” sudah lebih berguna daripada tebakan yang terdengar pintar. Begitu pula kamu. Kamu boleh menyampaikan gejalanya saja: apa yang kamu lihat, di mana, dan apa yang membuatmu heran. Mencari nama masalahnya bisa dilakukan berdua.') +
        p('Perhatikan bahwa dokter tidak menunggu pasiennya datang dengan pengetahuan medis. Ia juga tidak kecewa ketika pasien berkata “tidak tahu” pada salah satu pertanyaan. Jawaban itu tetap informasi, dan ia lanjut bertanya. Rekan yang baik memperlakukan kebingunganmu dengan cara serupa.') },
      { id: 'tempat', title: 'Tempat yang enak untuk memberi sinyal', body:
        p('Tidak semua sinyal harus disiarkan di rapat. Kamu bisa memilih yang paling ringan untukmu:') +
        ul('Pada kabar harian, tambahkan satu baris: “Yang masih kucari: kenapa denda dihitung ulang tengah malam.”',
          'Pada tiket tugas, tulis pertanyaannya di kolom komentar. Orang yang lewat bisa menjawab kapan saja.',
          'Pada obrolan pribadi dengan pembimbingmu, sebutkan bagian mana yang paling lama kamu pandangi hari ini.') +
        p('Cara tertulis punya keuntungan tambahan. Jawabannya bisa dibaca lagi olehmu, dan oleh orang baru sesudahmu.') +
        p('Pilih satu tempat dan jadikan tetap. Kalau orang tahu bahwa setiap sore ada satu baris “yang masih kucari” darimu, mereka mulai membacanya tanpa diminta. Lama-lama sinyalmu menjadi kebiasaan yang wajar, dan kamu tidak lagi butuh keberanian khusus untuk mengirimnya.') },
      { id: 'batas', title: 'Kapan prinsip ini goyah', body:
        p('Sinyal hanya bekerja kalau ada yang mau membacanya. Di tim yang semua orangnya kewalahan, “bagian ini belum kupahami” bisa menggantung tanpa balasan. Ulangi sekali kepada satu orang tertentu, sebab pertanyaan untuk semua orang sering dianggap urusan orang lain. Kalau tetap sepi, minta atasanmu menunjuk siapa yang bisa kamu tanyai.',
          'Sinyal juga bisa kehilangan arti kalau terlalu sering dibunyikan tanpa usaha. Orang yang bertanya sebelum membaca pesan di layarnya akan perlahan-lahan didiamkan. Tunjukkan apa yang sudah kamu lihat, dan sinyalmu tetap dipercaya.',
          'Terakhir, “lancar” tetap jawaban yang bagus ketika memang lancar. Justru karena kamu berani berkata “belum” pada hari lain, kata itu punya bobot saat kamu mengucapkannya.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w51-10-mitos-kuasai-semua-alat-dulu',
    title: 'Mitos: Kuasai Semua Alatnya Dulu, Baru Layak Mulai',
    excerpt: 'Daftar alat yang “wajib dikuasai” selalu lebih panjang daripada waktumu. Mengapa menunggu lengkap membuatmu berhenti, dan bagaimana memilih yang satu.',
    tags: ['Belajar', 'Alat kerja'],
    lead: 'Peramban di laptopmu punya tab yang judulnya tinggal satu huruf. Semuanya berisi hal yang katanya harus dikuasai sebelum disebut programmer.',
    sections: [
      { id: 'asal', title: 'Dari mana daftar itu datang', body:
        p('Lowongan kerja menyebut sembilan teknologi. Peta belajar di internet menyebut empat puluh. Rekan di sebelah menyebut satu lagi yang belum pernah kamu dengar. Kalau semuanya dijumlahkan, wajar bila kamu merasa tertinggal sebelum berangkat.',
          'Yang jarang disebutkan, daftar itu gabungan dari banyak orang. Orang yang mengerti basis data dengan dalam mungkin gugup menghadapi tata letak halaman. Orang yang membuat animasi halus mungkin bertanya kepada temannya soal server. Tidak ada satu manusia di ujung sana yang hafal seluruhnya. Kamu sedang membandingkan dirimu dengan jumlah semua orang.') +
        p('Lowongan pun sering disusun dengan cara serupa. Beberapa orang menambahkan apa yang mereka inginkan, lalu hasilnya ditempel menjadi satu halaman. Ia lebih mirip daftar harapan daripada syarat mutlak, dan banyak orang yang bekerja di sana sekarang juga tidak memenuhi semuanya.') },
      { id: 'enak', title: 'Kenapa menumpuk tutorial terasa produktif', body:
        p('Tutorial dirancang supaya berhasil. Kamu mengikuti langkahnya, muncul hasil di layar, dan otakmu memberi tanda centang. Tujuh pengenalan berarti tujuh tanda centang.',
          'Tugas sungguhan tidak semurah hati itu. Contoh kodenya tidak cocok, datanya berisi nama dengan tanda petik, dan pesan errornya tidak ada di tutorial mana pun. Rasanya seperti mundur. Maka kembali membuka tutorial baru terasa lebih nyaman, dan daftar itu pun bertambah.') +
        receipt('Struk untuk tujuh tutorial setengah jalan', 'Semua baris ini dibayar walaupun tidak ada yang selesai.', 'Lelah, tanpa hasil yang bisa dipakai',
          ['Memasang tujuh alat', 'Beberapa malam'], ['Mengulang bagian pengenalan', 'Tujuh kali hal yang mirip'], ['Mengingat sintaks yang tertukar', 'Setiap kali berpindah'], ['Rasa bersalah pada enam sisanya', 'Dibayar tiap akhir pekan']) },
      { id: 'pilih', title: 'Biarkan tugas yang memilihkan', body:
        p('Ada penyaring yang lebih adil daripada daftar siapa pun: pekerjaan yang ada di mejamu sekarang. Misalkan kamu harus menampilkan jadwal dokter di aplikasi klinik. Tugas itu menyebut kebutuhannya sendiri.') +
        fig('Dari tugas ke alat', 'Mulai dari kiri. Kotak yang disorot adalah satu-satunya bahan belajarmu saat ini.',
          row(node('Tugas', 'Tampilkan jadwal dokter'), arr(), node('Yang macet', 'Data jadwalnya tidak muncul'), arr(), node('Yang dipelajari', 'Cara halaman ini mengambil data', true), arr(), node('Sisanya', 'Menunggu dibutuhkan'))) +
        p('Belajar dengan urutan ini terasa lambat di awal, sebab kamu masuk di tengah-tengah. Imbalannya, setiap hal yang dipelajari langsung menempel pada sesuatu yang nyata. Kamu akan ingat cara mengambil data karena pernah melihat jadwal dokter kosong gara-gara salah menuliskannya.') +
        p('Cara ini juga memberi tanda kapan boleh berhenti. Belajar dari daftar tidak punya ujung, karena selalu ada bagian berikutnya. Belajar dari tugas berujung ketika jadwal dokter itu tampil dengan benar dan kamu bisa menjelaskan jalannya kepada rekan yang memeriksa.') },
      { id: 'dalam', title: 'Apa yang diajarkan satu alat yang dipakai sungguhan', body:
        p('Satu alat yang kamu bawa sampai urusan selesai mengajarkan hal-hal yang tidak pernah muncul di halaman pertama tutorial:') +
        ul('Bagaimana rasanya ketika ia gagal, dan di mana pesan gagalnya ditulis.',
          'Bagian mana dari dokumentasinya yang bisa diandalkan.',
          'Apa yang sebaiknya tidak dikerjakan dengannya.',
          'Bagaimana orang di timmu memakainya, termasuk kebiasaan yang tidak tertulis.') +
        p('Pengetahuan semacam itu mudah dipindahkan. Orang yang pernah benar-benar bergulat dengan satu sistem basis data akan mengenali pertanyaan yang tepat ketika bertemu sistem berikutnya. Alat kedua hampir selalu lebih cepat dipelajari, karena kamu sudah tahu apa yang harus dicari.') +
        p('Bandingkan dengan orang yang menyentuh lima alat sejenis di permukaan. Ketika halaman pasien tiba-tiba kosong, ia punya lima tempat untuk menebak. Orang yang mengenal satu alat dengan baik punya satu tempat untuk mulai memeriksa, dan ia tahu seperti apa keadaan normalnya.') },
      { id: 'benar', title: 'Bagian yang benar dari mitos ini', body:
        p('Beberapa hal memang sebaiknya dikenali sejak awal, karena hampir setiap tugas akan menyentuhnya. Menyimpan perubahan dengan Git, membaca pesan error, memakai penyunting kode dengan nyaman, dan mengerti cara menjalankan proyekmu termasuk di sini. Kamu tidak perlu mahir. Cukup bisa memakainya tanpa takut.',
          'Hal yang menyangkut keamanan juga tidak boleh menunggu. Kalau tugasmu menyimpan kata sandi atau data pasien, pelajari caranya sebelum menulis, dan minta orang berpengalaman memeriksanya.',
          'Ada juga nilai dalam melihat-lihat. Membaca sekilas tentang alat baru membantumu tahu bahwa sesuatu itu ada, sehingga kelak kamu ingat ketika butuh. Batasi saja waktunya, dan jangan menghitungnya sebagai utang yang harus dilunasi.') },
      { id: 'keyakinan', title: 'Kalimat pengganti', body:
        quote('“Aku belum pernah memakai itu. Yang kupakai sekarang ini, dan aku bisa menunjukkan apa yang sudah kubuat dengannya.”') +
        p('Kalimat itu bisa dipakai saat berkenalan dengan tim, saat ditanya di wawancara, atau saat daftar di internet mulai membuatmu sesak. Ia jujur soal batasmu dan tetap menunjukkan kemampuan.',
          'Malam ini, tutup tab yang judulnya tinggal satu huruf itu. Kalau ada yang penting di sana, ia akan datang lagi bersama tugas yang membutuhkannya.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w51-11-menyortir-tutorial-setengah-jalan',
    title: 'Menyortir Tutorial Setengah Jalan dalam Satu Sore',
    excerpt: 'Tulis semua yang sedang dipelajari, lingkari satu, parkir sisanya. Contoh lengkap dengan tujuh bahan belajar dan satu tugas nyata di aplikasi bengkel.',
    tags: ['Belajar', 'Fokus'],
    lead: 'Kamu butuh kertas, waktu setengah jam, dan kerelaan untuk mengakui bahwa kursus yang dibeli tahun lalu berhenti di video ketiga.',
    sections: [
      { id: 'tulis', title: 'Langkah 1: keluarkan semuanya', body:
        p('Tulis setiap hal yang sedang kamu pelajari dan belum selesai. Sertakan kursus berbayar, buku, seri video, dan proyek latihan. Buka juga riwayat peramban dan folder unduhan, sebab ingatanmu cenderung menghapus yang paling memalukan.',
          'Mari pakai satu contoh sepanjang artikel ini. Kamu bekerja di tim yang membuat aplikasi pemesanan servis untuk bengkel motor. Setelah dikumpulkan, daftarnya begini.') +
        table(['Bahan belajar', 'Berhenti di', 'Alasan mulai'],
          ['Kursus TypeScript', 'Video 3', 'Dipakai di kantor'],
          ['Buku algoritma', 'Halaman 40', 'Merasa kurang dasar'],
          ['Kontainer', 'Pengenalan', 'Disebut di lowongan'],
          ['Bahasa pemrograman kedua', 'Latihan 5', 'Ramai dibicarakan'],
          ['Animasi web', 'Bagian 1', 'Kelihatan seru'],
          ['SQL dasar', 'Bagian 2', 'Sering bingung baca laporan'],
          ['Pembelajaran mesin', 'Video 1', 'Takut ketinggalan']) +
        p('Tujuh baris itu tidak perlu dijelaskan kepada siapa pun. Jangan pula menghakimi alasan di kolom terakhir. “Takut ketinggalan” adalah jawaban yang jujur, dan justru jawaban itulah yang nanti memudahkanmu memutuskan mana yang boleh menunggu.') },
      { id: 'lingkari', title: 'Langkah 2: lingkari satu', body:
        p('Buka daftar tugasmu dan ambil yang sedang berjalan. Dalam contoh ini tugasnya menampilkan motor yang sudah enam bulan tidak diservis. Sekarang tanyakan pada tiap baris: apakah ini membantuku menyelesaikan tugas itu?',
          'TypeScript membantu, sebab kodenya ditulis di sana. SQL lebih membantu lagi, karena bagian yang membuatmu macet adalah mengambil data motor berdasarkan tanggal servis terakhir. Maka lingkari SQL.',
          'Kalau dua hal sama kuatnya, pilih yang sedang menghentikanmu hari ini. Yang satunya tetap akan terpakai sambil jalan, hanya saja tanpa jadwal belajar khusus.') +
        p('Godaan terbesarnya adalah melingkari dua, dengan alasan yang satu untuk siang dan yang lain untuk malam. Tahan dulu. Kamu baru saja melihat akibat dari tujuh, dan dua punya cara halus untuk kembali menjadi tujuh dalam beberapa pekan.') },
      { id: 'parkir', title: 'Langkah 3: parkir sisanya dengan sopan', body:
        p('Pindahkan enam sisanya ke catatan bernama “Nanti”. Untuk setiap baris, tulis syarat yang akan mengeluarkannya dari parkiran. Syarat ini yang membuat hatimu tenang, karena kamu tidak membuangnya.') +
        ul('Kontainer: saat aku ikut mengurus cara aplikasi dipasang di server.',
          'Animasi web: saat ada tugas yang memintanya.',
          'Buku algoritma: saat ada halaman yang lambat dan aku tidak tahu sebabnya.',
          'Pembelajaran mesin: kalau tiga bulan lagi aku masih penasaran.') +
        p('Sesudah itu tutup tabnya dan matikan pengingatnya. Notifikasi “kamu belum belajar hari ini” dari enam aplikasi berbeda akan terus menarikmu kembali ke titik awal.') +
        p('Kursus yang sudah dibayar biasanya paling susah diparkir. Uangnya sudah keluar, baik kamu menontonnya sekarang maupun tidak. Yang masih bisa kamu hemat adalah malam-malammu berikutnya. Periksa saja apakah aksesnya berbatas waktu, lalu catat tanggalnya di samping syaratnya.') },
      { id: 'pakai', title: 'Langkah 4: pakai untuk satu hal yang nyata', body:
        p('Jangan lanjutkan kursusnya dari bagian dua. Mulai dari pertanyaan yang harus dijawab tugasmu, lalu buka bahan belajar untuk menambal bagian yang bolong.') +
        story('SQL, dari macet sampai terpakai', 'Jumlah harinya contoh. Setiap langkah berakhir dengan sesuatu yang bisa dilihat.',
          { at: 'Hari 1', title: 'Lihat datanya', text: 'Ambil sepuluh baris servis. Kenali nama kolomnya.' },
          { at: 'Hari 2', title: 'Servis terakhir', text: 'Cari tanggal paling baru untuk setiap motor.', tag: 'GROUP BY, MAX' },
          { at: 'Hari 3', title: 'Saring enam bulan', text: 'Motor tanpa servis sama sekali ternyata tidak ikut muncul.', mood: 'down' },
          { at: 'Hari 4', title: 'Tambal yang bolong', text: 'Pelajari LEFT JOIN karena sekarang ada alasannya.', mood: 'up' },
          { at: 'Hari 5', title: 'Minta diperiksa', text: 'Rekan melihat hasilnya dan menyarankan satu perbaikan.', mood: 'up' }) +
        p('Hari ketiga adalah bagian terbaiknya. Kursus mungkin membahas LEFT JOIN di bagian enam dengan contoh toko buku. Kamu menemuinya karena motor yang belum pernah diservis hilang dari daftar, dan itu susah dilupakan.',
          'Kerjakan latihan seperti ini di basis data percobaan, dengan perintah yang hanya membaca. Data bengkel yang asli tidak perlu ikut belajar bersamamu.') +
        p('Di hari kelima, ceritakan juga apa yang kamu pelajari ketika meminta pemeriksaan. “Ini pertama kalinya aku memakai LEFT JOIN, tolong lihat apakah tepat” membuat rekanmu memeriksa di tempat yang benar, dan sering kali ia menambahkan satu trik yang tidak ada di kursus.') },
      { id: 'tinjau', title: 'Langkah 5: buka parkiran sebulan kemudian', body:
        p('Pasang satu pengingat. Ketika harinya tiba, baca daftar “Nanti” dan coret yang sudah tidak menarik. Beberapa baris mungkin sudah tidak kamu ingat alasannya, dan itu jawaban yang cukup jelas.',
          'Batasnya perlu disebut. Cara ini cocok ketika kamu sudah punya tugas. Kalau kamu masih mencari pekerjaan pertama, ganti “tugas” dengan proyek kecil yang kamu tentukan sendiri, misalnya pencatat servis motor milik keluarga. Kalau kamu sedang mengikuti pendidikan dengan kurikulum, selesaikan kewajibannya dan pakai daftar ini hanya untuk tambahan yang kamu pilih sendiri.') +
        checks('Sebelum menutup catatan sore ini',
          'Semua bahan belajar yang setengah jalan sudah tertulis.',
          'Hanya satu yang dilingkari, dan aku tahu tugas mana yang memakainya.',
          'Setiap baris di “Nanti” punya syarat untuk kembali.',
          'Pengingat dari aplikasi belajar lain sudah dimatikan.',
          'Ada tanggal untuk membuka daftar itu lagi.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w51-12-yang-dikejar-dan-yang-disepelekan',
    title: 'Yang Kamu Kejar Mati-matian dan yang Kamu Sepelekan',
    excerpt: 'Mengetik cepat, hafal pintasan, pulang paling malam. Tinjau ke mana tenagamu pergi sebulan terakhir dan bandingkan dengan yang benar-benar menolongmu.',
    tags: ['Refleksi', 'Karier'],
    lead: 'Coba ingat kapan terakhir kali seseorang di tempat kerjamu berterima kasih. Apakah karena kamu mengetik cepat?',
    sections: [
      { id: 'dua', title: 'Dua daftar pendek', body:
        p('Lipat selembar kertas menjadi dua. Di kiri, tulis apa saja yang sebulan terakhir kamu usahakan supaya terlihat baik di pekerjaan. Di kanan, tulis kejadian ketika pekerjaanmu benar-benar terbantu atau membantu orang lain.',
          'Isi yang kiri dengan jujur, termasuk yang agak lucu. Hafal semua pintasan papan ketik. Membalas pesan dalam semenit. Lampu status yang hijau sampai malam. Meja yang penuh catatan tempel. Untuk yang kanan, tulis kejadiannya: “Penguji bilang laporanku mudah diulang” atau “Aku menemukan sebabnya karena membaca pesan error sampai akhir.”') +
        p('Kalau kolom kanan sulit diisi, jangan buru-buru menyimpulkan bahwa kamu tidak membantu siapa pun. Mungkin kamu hanya tidak pernah mencatatnya. Buka riwayat obrolan sebulan terakhir dan cari kata “makasih”. Kejadian-kejadian kecil akan muncul satu per satu.') },
      { id: 'cocok', title: 'Tarik garis di antara keduanya', body:
        p('Sekarang hubungkan setiap kejadian di kanan dengan usaha di kiri yang menyebabkannya. Biasanya ada tiga macam hasil.') +
        ul(b('Garisnya banyak.') + ' Usahamu mengenai sasaran. Pertahankan, dan perhatikan yang mana yang paling sering terhubung.',
          b('Daftar kiri penuh, garisnya sedikit.') + ' Kamu sedang membayar mahal untuk penampilan. Pilih satu yang paling melelahkan dan kurangi selama sepekan untuk melihat apakah ada yang berubah.',
          b('Kejadian di kanan tidak punya pasangan di kiri.') + ' Ini temuan paling berharga. Ada hal baik yang kamu lakukan tanpa sadar, dan kamu bahkan tidak menghitungnya sebagai kemampuan.') +
        p('Kelompok ketiga sering berisi hal yang terdengar biasa: menjawab dengan jelas, menanyakan ulang supaya tidak salah paham, mengabari ketika terlambat, menulis langkah untuk mengulangi masalah.') },
      { id: 'peta', title: 'Letakkan usahamu di peta', body:
        quad('Terlihat dan menolong', 'Dua arah yang sering disangka sama. Kotak yang disorot paling sering disepelekan.',
          ['Kurang menolong', 'Sangat menolong'], ['Terlihat orang', 'Jarang terlihat'],
          [['Hiasan', 'Pulang paling malam, membalas dalam sekejap.'], ['Panggung yang berguna', 'Menunjukkan hasil dan menjelaskan batasnya.'],
           ['Kesibukan diam-diam', 'Merapikan hal yang tidak dipakai siapa pun.'], ['Fondasi', 'Membaca teliti, mencatat, menguji sebelum mengirim.']], 3) +
        p('Tidak ada kotak yang harus dikosongkan. Hafal pintasan tetap menyenangkan, dan pada pekerjaan tertentu memang menghemat waktu. Pertanyaannya hanya soal porsi. Kalau delapan dari sepuluh usahamu berada di kiri atas, wajar kalau kamu capek sekaligus merasa tidak maju.') +
        p('Kotak kanan bawah punya kelemahan yang perlu diketahui: karena jarang terlihat, tidak ada yang akan memujimu untuk itu. Sesekali ceritakan hasilnya. “Kemarin sempat kuuji dengan data kosong, dan ketemu satu masalah” cukup untuk membuat pekerjaan sunyi itu dikenali tanpa terdengar menyombong.') },
      { id: 'takut', title: 'Di balik setiap kejaran ada kekhawatiran', body:
        p('Pilih satu usaha dari daftar kiri yang garisnya tidak ada, lalu tanyakan: apa yang kutakutkan kalau berhenti melakukannya?') +
        table(['Yang dikejar', 'Yang mungkin ditakutkan', 'Yang bisa diperiksa'],
          ['Pulang paling malam', 'Dikira tidak serius', 'Tanyakan kepada atasan apa yang ia nilai'],
          ['Tidak pernah bertanya', 'Dikira salah direkrut', 'Coba satu pertanyaan, lihat tanggapannya'],
          ['Ikut semua obrolan alat baru', 'Tertinggal', 'Lihat alat apa yang dipakai tim tiga bulan ini'],
          ['Menjanjikan waktu tercepat', 'Dikira lambat', 'Beri perkiraan jujur sekali, amati reaksinya']) +
        p('Kolom terakhir penting karena kekhawatiran semacam ini jarang diuji. Kamu bisa menghabiskan setahun menghindari penilaian yang tidak pernah ada di kepala siapa pun. Kalau setelah diperiksa ternyata kekhawatiranmu benar, itu juga berguna. Sekarang kamu tahu apa yang dinilai di tempat itu, dan bisa memutuskan apakah kamu cocok dengannya.') +
        p('Lakukan pemeriksaan ini satu per satu. Mengubah tiga kebiasaan sekaligus akan membuatmu tidak tahu mana yang sebenarnya berpengaruh, dan rasa cemasnya datang bersamaan.') },
      { id: 'jalan', title: 'Kalau tahun pertamamu sudah lewat', body:
        p('Latihan tadi memakai sebulan terakhir. Kalau kamu sudah bekerja lebih dari setahun, ulangi untuk tahun pertamamu, kali ini dengan bantuan jarak. Apa yang dulu kamu kejar dan sekarang tidak pernah kamu pikirkan? Apa yang dulu kamu anggap remeh dan sekarang kamu pakai setiap hari?',
          'Ceritakan dua-duanya kepada orang yang baru masuk, terutama yang pertama. Nasihat “jangan khawatir soal itu” terdengar kosong. “Dulu aku menghafal semua pintasan, dan yang akhirnya paling menolongku adalah belajar menulis laporan masalah” memberi mereka pilihan yang nyata. Tekankan bahwa itu jalanmu, dan jalan mereka mungkin punya belokan lain.') +
        p('Kamu mungkin juga menemukan kejaran yang masih bertahan sampai sekarang, hanya berganti pakaian. Dulu membalas pesan secepatnya, sekarang hadir di setiap rapat. Kalau begitu, latihan di atas berlaku lagi untukmu, tidak peduli sudah tahun keberapa.') },
      { id: 'langkah', title: 'Tukar satu jam saja', body:
        p('Jangan merombak semuanya. Pindahkan kira-kira satu jam pekan depan dari kotak kiri atas ke kotak fondasi. Pulang tepat waktu sekali dan pakai tenaga paginya untuk membaca kode yang akan kamu ubah. Atau lewatkan satu video tentang alat baru dan perbaiki satu laporan yang pernah membuat orang bertanya balik.',
          'Tulis apa yang terjadi. Kalau tidak ada yang memperhatikan bahwa kamu berhenti melakukan sesuatu, kamu baru saja mendapat satu jam gratis untuk seterusnya.') },
    ],
  },
];
