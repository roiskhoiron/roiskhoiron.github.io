import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, quad, dots, anatomy } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w49-13-dapur-kita-etalase-orang',
    title: 'Membandingkan Dapur Kita dengan Etalase Orang',
    excerpt: 'Kamu hafal semua panci gosong milik sendiri, sedangkan dari orang lain kamu hanya melihat kue jadinya. Kenapa perbandingan ini timpang, dan apa yang tersisa sesudahnya.',
    tags: ['Perbandingan diri', 'Kerja tim'],
    lead: 'Dari depan toko roti, semuanya tampak tenang: lampu hangat, kue berjajar, harga ditulis rapi. Lima langkah ke belakang, ada orang yang sedang mengorek loyang hangus sambil menggerutu.',
    sections: [
      { id: 'belakang', title: 'Sekali waktu kamu melihat sisi belakang', body:
        p('Bayangkan laptopmu rusak dan kamu menumpang di meja rekan yang selama ini kamu anggap paling lancar. Untuk pertama kalinya kamu melihat pekerjaannya dari dekat.',
          'Layarnya penuh tab. Ada catatan tempel dengan huruf besar: KENAPA INI JALAN. Ia menghapus fungsi yang sama tiga kali, mengomel pelan, lalu pergi membuat teh. Kamu tidak yakin boleh melihat semua ini.',
          'Sejam kemudian ia menulis di grup, “Sudah beres ya.” Jempol berdatangan. Kamu menatap jempol-jempol itu dan menyadari sesuatu yang agak menggelikan. Kalau hari ini laptopmu tidak rusak, kamu hanya akan melihat kalimat itu, lalu pulang dengan keyakinan bahwa ia menyelesaikannya tanpa berkeringat.') },
      { id: 'timpang', title: 'Dua kumpulan bukti yang tidak seimbang', body:
        p('Tentang dirimu sendiri, kamu punya rekaman lengkap. Kamu ingat percobaan yang gagal, istilah yang diam-diam dicari, dan setengah jam yang habis karena salah mengetik satu huruf. Tentang orang lain, kamu punya ringkasan yang mereka pilih untuk dibagikan.') +
        iceberg('Satu pesan “sudah beres ya”', 'Kamu mengenal bagian bawah ini dengan baik, selama itu milikmu sendiri.', 'Pekerjaan selesai, semua memberi jempol',
          'Tiga cara yang sudah dicoba dan dibuang', 'Dokumentasi yang dibaca dua kali', 'Pertanyaan ke rekan lewat pesan pribadi', 'Teh yang keburu dingin', 'Rasa ragu sampai menit terakhir') +
        p('Dengan bahan setimpang itu, hasilnya sudah bisa ditebak. Prosesmu yang berantakan selalu kalah dari hasil orang lain yang sudah dilap. Kamu bisa menjadi orang paling cakap di ruangan dan tetap kalah, karena yang ditandingkan bukan benda yang sejenis.') },
      { id: 'sengaja', title: 'Tidak ada yang sedang menipu', body:
        p('Mudah untuk melompat ke kesimpulan bahwa semua orang berpura-pura. Kenyataannya lebih sederhana. Grup kantor memang tempat mengabarkan hasil. Kalau setiap orang menulis seluruh kebingungannya di sana, tidak ada yang bisa menemukan informasi penting.',
          'Kamu pun melakukan hal yang sama. Coba baca pesan-pesanmu sendiri di grup selama sebulan terakhir. Dari luar, kamu mungkin terlihat tenang, cepat, dan tahu apa yang dilakukan. Bisa jadi ada rekan yang membacanya sambil berpikir, “Kok dia lancar terus, ya?”',
          'Etalase itu dibangun bersama-sama tanpa rapat. Setiap orang hanya merapikan bagiannya, lalu semua orang memandang hasilnya dan merasa dapurnya paling kotor.') },
      { id: 'lega', title: 'Sesudah lega, masih ada yang tersisa', body:
        p('Mengetahui hal ini biasanya melegakan. Bahu turun sedikit. Ternyata orang yang kamu kagumi juga bertengkar dengan komputernya.',
          'Namun jangan heran kalau di perjalanan pulang rasa berat itu masih duduk di sebelahmu. Merasa paling lambat mungkin hanya satu lapis. Setelah lapis itu diangkat, terlihat yang di bawahnya: tidur yang pendek selama berminggu-minggu, hari Sabtu yang hilang, dan pertanyaan yang selama ini tertutup oleh kesibukan mengejar.') +
        table(['Lapis', 'Bunyinya', 'Yang bisa menolong'],
          ['Perbandingan', '“Semua lebih cepat.”', 'Melihat proses orang lain'],
          ['Kelelahan', '“Aku tidak punya tenaga.”', 'Istirahat dan beban yang berkurang'],
          ['Arah', '“Aku masih mau di sini?”', 'Waktu, catatan, dan teman bicara']) +
        p('Penting untuk tidak mencampur obatnya. Melihat dapur orang lain tidak mengembalikan tidurmu. Tidur panjang tidak otomatis menjawab apakah kamu masih ingin menekuni bidang ini. Setiap lapis butuh perlakuannya sendiri, dan kamu boleh mengerjakannya satu per satu.') },
      { id: 'buka', title: 'Membuka pintu dapur sedikit', body:
        p('Kamu tidak bisa mengubah etalase semua orang, tetapi bisa membuka pintumu sendiri selebar satu jengkal. Saat mengabarkan pekerjaan selesai, tambahkan satu kalimat tentang jalannya:') +
        quote('“Sudah beres. Yang bikin lama ternyata jam servernya beda zona. Kalau ada yang ketemu gejala serupa, cek itu dulu.”') +
        p('Kalimat itu tetap sopan, tetap singkat, dan memberi dua hal sekaligus. Orang lain mendapat pengetahuan yang berguna. Anggota baru mendapat izin untuk tidak langsung bisa.',
          'Kalau posisimu lebih senior, pintu dapurmu lebih berpengaruh lagi. Ucapan “aku juga belum paham, ayo kita lihat” dari orang yang dihormati bisa membebaskan satu ruangan.',
          'Sementara itu, perlakukan rasa beratmu yang tersisa dengan serius. Kalau ia terus ikut pulang meskipun kamu sudah tahu semua orang punya loyang hangus, ceritakan kepada orang yang kamu percaya atau tenaga profesional. Dapurmu tidak harus rapi dulu sebelum ada yang boleh masuk.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w49-14-menumpang-di-meja-paling-cepat',
    title: 'Menumpang di Meja Orang yang Tidak Pernah Bingung',
    excerpt: 'Laptopmu rusak, kamu duduk di sebelah rekan paling lancar, dan yang kamu lihat ternyata kebingungan. Apa yang sebaiknya dilakukan dengan pemandangan itu.',
    tags: ['Kerja tim', 'Belajar'],
    lead: 'Puluhan tab terbuka, satu catatan berhuruf besar, dan gumaman “lho, kok bisa”. Kamu pura-pura membaca HP, sebab rasanya seperti memergoki seseorang belum mandi.',
    sections: [
      { id: 'adegan', title: 'Pemandangan yang tidak direncanakan', body:
        p('Kamu hanya butuh stopkontak dan sudut meja. Orang di sebelahmu adalah orang yang menurutmu selalu tahu jawabannya. Selama ini kamu mengenalnya dari kabar-kabar pendek di grup dan dari cara ia menjawab pertanyaan sulit dengan tenang.',
          'Sekarang ia menghapus satu fungsi. Menulisnya lagi. Menghapusnya lagi. Ia membuka halaman dokumentasi yang minggu lalu ia sarankan kepadamu, dan membacanya seolah baru pertama kali melihat. Lima menit penuh ia hanya memandangi layar.',
          'Ada dorongan untuk memalingkan muka. Kamu merasa sedang melihat sesuatu yang pribadi. Padahal yang sedang terjadi di depanmu adalah hal paling biasa di pekerjaan ini: orang yang sedang mencari tahu.') },
      { id: 'dua', title: 'Dua hal yang bergerak di kepalamu', body:
        p('Yang pertama adalah lega. “Ternyata dia juga.” Kelegaan itu boleh dinikmati. Kamu baru saja mendapat bukti langsung yang membantah cerita bahwa hanya kamu yang tersesat.',
          'Yang kedua lebih licik: keinginan untuk mengubah pemandangan itu menjadi penilaian baru. “Oh, ternyata dia tidak sehebat itu.” Hati-hati dengan yang ini. Kamu hanya menukar posisi di tangga yang sama, dan tangga itu tetap ada, siap menjatuhkanmu besok.',
          'Pembacaan yang lebih berguna ada di tengah. Ia bingung, dan ia tetap cakap. Kedua hal itu terjadi pada orang yang sama, pada jam yang sama.') +
        vs('Cara membaca layar rekanmu', 'Yang terlihat sekilas', 'Yang sebenarnya dilakukan',
          ['Puluhan tab', 'Membandingkan beberapa kemungkinan'], ['Fungsi dihapus tiga kali', 'Membuang dugaan yang gugur'], ['Diam lima menit', 'Menyusun ulang gambaran di kepala'], ['Pergi membuat teh', 'Menjauh sebelum mencoba lagi']) },
      { id: 'tanda', title: 'Yang layak kamu perhatikan', body:
        p('Kesempatan ini langka, jadi perhatikan caranya mencari jalan. Hasil akhirnya toh akan muncul di grup.') +
        ul('Apa yang ia lakukan pertama kali saat mentok? Membaca pesan galat, mengecilkan masalah, atau mencari contoh?',
          'Kapan ia berhenti mencoba satu cara dan pindah ke cara lain?',
          'Apa yang ia tulis untuk dirinya sendiri?',
          'Bagaimana wajahnya saat tidak tahu? Panik, kesal, atau biasa saja?') +
        p('Butir terakhir mungkin yang paling berharga. Orang yang sudah lama bekerja sering tidak lebih jarang bingung. Mereka hanya tidak menganggap kebingungan sebagai kabar buruk tentang dirinya. Itu keterampilan, dan bisa ditiru.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama di meja itu', body:
        p('Kamu tidak harus diam seperti tamu yang salah masuk rumah. Ada cara ringan untuk hadir tanpa mengganggu:') +
        story('Dari tamu menjadi teman duduk', 'Sesuaikan dengan suasana. Kalau ia sedang sangat fokus, cukup sampai langkah kedua.',
          { at: 'Menit 0–2', title: 'Akui keadaannya', text: '“Aku numpang di sini, ya. Abaikan saja aku.”' },
          { at: 'Menit 2–5', title: 'Kerjakan urusanmu', text: 'Beri ia ruang. Jangan mengomentari layarnya.' },
          { at: 'Menit 5–8', title: 'Tunggu jeda', text: 'Saat ia menghela napas atau berdiri, itu tandanya.' },
          { at: 'Menit 8–10', title: 'Ajukan satu pertanyaan', text: '“Lagi nyari apa?” sudah cukup.', tag: 'ingin tahu', mood: 'up' }) +
        chat('Jeda setelah ia kembali membawa teh', 'Pertanyaan pendek yang tidak menguji siapa pun.',
          { who: 'Kamu', text: 'Lagi nyari apa?', me: true },
          { who: 'Rekan', text: 'Ini harusnya error, tapi malah jalan. Aku nggak suka kalau nggak tahu kenapa.' },
          { who: 'Kamu', text: 'Kukira kamu selalu langsung tahu.', me: true },
          { who: 'Rekan', text: 'Ya ampun. Nggak pernah.' }) +
        p('Percakapan seperti itu sering lebih menenangkan daripada satu buku tentang percaya diri. Rekanmu mungkin juga lega, karena selama ini ia pun merasa harus terlihat tahu.') },
      { id: 'jaga', title: 'Jaga yang kamu lihat', body:
        p('Satu aturan sopan: apa yang kamu lihat di dapur orang tidak dibawa ke etalase. Jangan menceritakan di grup bahwa ia sempat kebingungan setengah hari, walau sebagai candaan. Kalau ia ingin membagikannya, biar ia sendiri yang memilih kata-katanya.',
          'Yang boleh kamu bawa pulang adalah catatan untuk dirimu sendiri. Tulis satu hal tentang caranya menghadapi jalan buntu, lalu coba pada tugasmu berikutnya.',
          'Laptopmu nanti kembali dari perbaikan, dan kamu kembali ke mejamu. Suatu hari mungkin ada anggota baru yang menumpang di sebelahmu, pura-pura membaca HP. Biarkan tab-tabmu terbuka.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w49-15-hanya-melihat-kalimat-terakhir',
    title: 'Kamu Hanya Melihat Kalimat Terakhirnya',
    excerpt: 'Kabar “sudah beres” adalah ujung dari proses yang tidak ikut dikirim. Memahami saringan yang bekerja di sana membantu kamu berhenti menilai diri dari pengumuman.',
    tags: ['Perbandingan diri', 'Komunikasi'],
    lead: 'Resep di buku masak tidak pernah menulis, “Lalu saya menangis sedikit karena santannya pecah.” Ia langsung melompat ke “sajikan selagi hangat”.',
    sections: [
      { id: 'prinsip', title: 'Pengumuman adalah proses yang sudah disaring', body:
        p('Ketika seseorang menulis “sudah beres ya”, tiga kata itu bisa menutupi satu hari penuh tebakan yang salah. Kabar memang dibuat begitu. Ia memilih bagian yang berguna bagi penerima dan membuang sisanya.',
          'Dari sini lahir satu prinsip yang patut diingat pada hari-hari berat: ' + b('jangan membandingkan prosesmu dengan pengumuman orang lain.') + ' Keduanya jenis informasi yang berbeda, seperti membandingkan catatan harian dengan kartu ucapan.',
          'Prinsip ini tidak mengatakan semua orang sama kemampuannya. Ia hanya mengatakan bahwa pengumuman adalah bahan yang buruk untuk mengetahuinya.') },
      { id: 'saringan', title: 'Tiga saringan sebelum kabar sampai kepadamu', body:
        ol(b('Saringan waktu.') + ' Orang mengabarkan sesuatu setelah selesai. Yang masih macet tidak diumumkan, jadi grup terlihat penuh keberhasilan.',
          b('Saringan sopan santun.') + ' Menceritakan kesulitan terasa seperti mengeluh, maka dipendekkan atau dihapus.',
          b('Saringan perhatianmu.') + ' Saat sedang ragu pada diri sendiri, kamu lebih mudah mengingat kabar sukses orang lain daripada kabar “maaf, mundur sehari”.') +
        p('Saringan ketiga berada di pihakmu dan sering luput. Coba gulir grup kantor ke atas dan cari pesan tentang keterlambatan, pertanyaan, atau permintaan bantuan. Biasanya ada. Kamu hanya tidak menyimpannya.') +
        dots('Seberapa mudah kamu melihatnya', 'Titik ini gambaran untuk membandingkan, tanpa pengukuran.',
          ['Kegagalanmu sendiri', 5, 'Kamu hadir di semuanya.'],
          ['Hasil orang lain', 4, 'Diumumkan, diberi jempol.'],
          ['Kesulitan orang lain', 1, 'Jarang ditulis, jarang diingat.']) },
      { id: 'lain', title: 'Saringan yang sama di tempat lain', body:
        p('Guru yang mengajar dengan tenang di kelas mungkin menulis ulang rencana pelajarannya semalam. Pengantin yang tersenyum di foto mungkin baru saja berselisih soal parkir. Album foto liburan jarang memuat antrean toilet.',
          'Di bidang penerbitan, pembaca memegang buku yang rapi. Penulisnya mengingat naskah yang pernah ditolak, paragraf yang dipotong editor, dan halaman kosong pada pukul dua dini hari. Kalau seorang penulis pemula membandingkan drafnya dengan buku di rak, ia akan menyimpulkan bahwa ia tidak berbakat. Padahal ia sedang memegang jenis benda yang juga pernah dipegang penulis buku itu.',
          'Draf layak dibandingkan dengan draf. Kalau ingin adil, carilah draf orang lain.') },
      { id: 'pakai', title: 'Memakai prinsip ini saat rasa itu datang', body:
        p('Mengetahui teorinya jarang cukup pada momen ketika kamu membaca kabar sukses dan perutmu mengencang. Coba baca ulang kabar itu dengan melengkapi bagian yang hilang:') +
        anatomy('“Sudah beres ya.”', 'Tambahan di bawah ini dugaan yang wajar. Gunanya mengingatkan bahwa ada yang tidak dikirim.',
          ['Sudah', 'Setelah berapa kali mencoba? Pesannya tidak bilang.'],
          ['beres', 'Untuk keadaan yang diuji. Mungkin masih ada sisa yang ia ketahui.'],
          ['ya.', 'Ia ikut lega. Titik itu mungkin diketik sambil menghembuskan napas.']) +
        p('Lalu tanyakan kepada dirimu, “Kalau aku yang menulis kabar tentang pekerjaanku pekan ini, seperti apa bunyinya?” Kamu mungkin akan terkejut melihat betapa tenangnya kalimatmu sendiri.') },
      { id: 'batas', title: 'Di mana prinsip ini berhenti', body:
        p('Prinsip ini bisa disalahgunakan sebagai selimut. “Mereka pasti juga kesulitan” terasa hangat, tetapi tidak membantu kalau kamu memang butuh diajari sesuatu. Kalau tugas yang sama terus-menerus tersendat di titik yang sama, bertanyalah. Orang lain bisa saja mengenal jalan pintas yang sah.',
          'Ia juga tidak membuktikan bahwa setiap keberhasilan menyembunyikan penderitaan. Ada pekerjaan yang memang lancar. Rekanmu boleh punya hari yang mudah, dan kamu tidak perlu mencari retakannya supaya merasa lebih baik.',
          'Terakhir, prinsip ini hanya menyentuh perbandingan. Kalau tubuhmu tetap lelah dan hari-harimu tetap berat setelah perbandingan itu dilepas, ada hal lain yang butuh didengar. Bicarakan dengan orang yang kamu percaya, dan jangan segan menemui tenaga profesional kalau tidak mereda.') },
      { id: 'sumbang', title: 'Menambah satu kalimat yang biasanya dibuang', body:
        p('Saringan tidak perlu dihapus. Grup kantor akan kacau kalau semua orang mengirim catatan hariannya. Cukup longgarkan sedikit di tempat yang pas: obrolan berdua, rapat kecil, atau catatan di akhir tugas.',
          '“Beres, setelah dua hari salah menebak” hanya menambah lima kata. Bagi pembaca yang sedang menatap layarnya dengan putus asa, lima kata itu mungkin bagian terpenting dari seluruh pesan.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w49-16-orang-hebat-tidak-pernah-bingung',
    title: 'Mitos: Orang Hebat Tidak Pernah Bingung',
    excerpt: 'Yang membedakan orang berpengalaman sering kali cara mereka memperlakukan kebingungan. Mengapa mitos ini membuatmu diam terlalu lama, dan apa gantinya.',
    tags: ['Belajar', 'Rasa percaya diri'],
    lead: 'Di film, jagoan komputer mengetik tanpa jeda dan pintu bank terbuka. Tidak ada adegan ia membaca pesan galat yang sama empat kali, lalu sadar salah membuka folder.',
    sections: [
      { id: 'asal', title: 'Dari mana gambaran itu datang', body:
        p('Sebagian dari film, sebagian lagi dari pengalaman yang lebih dekat. Kamu bertanya kepada senior, ia menjawab dalam sepuluh detik. Setelah lima kali kejadian serupa, kepalamu menyimpulkan bahwa ia tahu segalanya.',
          'Yang tidak terlihat adalah pemilihannya. Kamu cenderung bertanya kepada orang yang memang menguasai hal itu. Kamu jarang menyaksikan ia di depan soal yang baru baginya. Jawaban sepuluh detik itu pun mungkin berasal dari dua hari kebingungan tiga tahun lalu, yang sudah ia bayar dan sekarang tinggal dipakai.',
          'Mitos ini juga menyenangkan untuk dipercaya, karena memberi garis akhir yang indah: suatu hari nanti aku tidak akan bingung lagi. Sayangnya hari itu terus mundur.') },
      { id: 'nyata', title: 'Bingung berpindah tempat', body:
        p('Seiring pengalaman, hal yang dulu membingungkan menjadi mudah. Lalu tugasnya ikut berubah. Pemula bingung mengapa tombolnya tidak bekerja. Orang yang lebih lama bekerja bingung mengapa dua layanan yang masing-masing benar menghasilkan data yang salah ketika digabung. Yang lebih senior lagi bingung mana dari tiga pilihan yang akan disesali dua tahun mendatang.') +
        table(['Pengalaman', 'Contoh kebingungan', 'Yang berubah'],
          ['Baru mulai', '“Kenapa halamannya kosong?”', 'Hampir semua terasa asing'],
          ['Beberapa tahun', '“Kenapa hanya gagal di server?”', 'Punya cara untuk menyelidiki'],
          ['Lama', '“Mana yang paling mudah dibatalkan?”', 'Terbiasa memutuskan tanpa kepastian']) +
        p('Kalau kamu tidak pernah bingung sama sekali, bisa jadi tugasmu sudah terlalu akrab. Rasa bingung yang wajar justru menandakan kamu berada di tepi hal yang kamu ketahui, dan tepi itulah tempat belajar.') },
      { id: 'harga', title: 'Harga dari percaya pada mitos ini', body:
        p('Kalau bingung dianggap bukti tidak berbakat, kamu akan menyembunyikannya. Kamu menunggu lebih lama sebelum bertanya. Kamu mengangguk di rapat untuk istilah yang tidak kamu kenal, lalu mencarinya diam-diam dengan jantung berdebar. Tiga hari berlalu untuk hal yang bisa dijelaskan dalam tiga menit.',
          'Yang lebih berat, setiap kebingungan menambah satu suara yang berkata kamu salah tempat. Suara itu tidak benar, tetapi kalau diulang setiap hari, ia terdengar seperti pengetahuan. Dari sana jarak ke “aku berhenti saja” menjadi sangat pendek.') +
        vs('Ketika tidak tahu', 'Kalau percaya mitosnya', 'Kalau bingung dianggap biasa',
          ['“Aku harusnya sudah tahu ini.”', '“Oke, ini yang belum kutahu.”'], ['Diam sampai ketahuan', 'Bertanya setelah mencoba sebentar'], ['Panik, mencoba acak', 'Mengecilkan masalahnya'], ['Malu setelah dijelaskan', 'Mencatat supaya berguna lagi']) },
      { id: 'ganti', title: 'Yang lebih tepat untuk dipercaya', body:
        p('Orang berpengalaman lebih terbiasa dengan rasa bingung, sehingga tidak panik ketika ia datang. Mereka punya beberapa kebiasaan untuk melewatinya, dan kebiasaan itu bisa dipelajari:') +
        ul(b('Menamai.') + ' “Aku paham bagian ini, dan tidak paham kenapa nilainya jadi kosong di sini.”',
          b('Mengecilkan.') + ' Membuat contoh paling sederhana yang masih menunjukkan masalahnya.',
          b('Memberi batas.') + ' “Kucoba sampai jam sebelas. Kalau belum ketemu, kutanya.”',
          b('Bertanya dengan bekal.') + ' Menyebut apa yang diharapkan, apa yang terjadi, dan apa yang sudah dicoba.') +
        p('Coba satu saja. Batas waktu sering memberi hasil paling cepat, karena mengubah “aku belum bisa” yang tidak berujung menjadi “aku mencari sampai jam sebelas”.') },
      { id: 'benar', title: 'Kapan kebingungan perlu ditanggapi lain', body:
        p('Ada sisi mitos ini yang boleh kamu simpan: kebingungan yang tidak pernah berkurang memang membawa pesan. Kalau setelah berbulan-bulan kamu masih tersesat di hal yang sama, mungkin penjelasannya selama ini kurang cocok, tugasnya tidak jelas, atau kamu tidak pernah diberi waktu belajar. Bawa itu ke atasan atau senior sebagai masalah kerja yang bisa dipecahkan bersama.',
          'Mungkin juga kepalamu sedang terlalu lelah. Hal-hal yang dulu kamu kuasai mendadak terasa asing, padahal pengetahuanmu tidak pergi. Pada keadaan itu, menambah kursus kurang menolong dibandingkan istirahat dan bercerita kepada seseorang.',
          'Dan kalau kebingungan sehari-hari sudah berubah menjadi keyakinan bahwa dirimu tidak berguna, jangan berdebat dengan keyakinan itu sendirian. Teman dekat, keluarga, atau psikolog bisa membantumu melihat jarak antara “aku belum tahu” dan “aku tidak bisa apa-apa”. Jaraknya jauh sekali.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w49-17-minta-melihat-dapurnya',
    title: 'Minta Melihat Dapurnya: Duduk Setengah Jam di Sebelah Rekan',
    excerpt: 'Cara meminta izin, apa yang diperhatikan, pertanyaan yang tidak menguji, dan cara membalas kebaikannya setelah kamu melihat rekan menghadapi jalan buntu.',
    tags: ['Kerja tim', 'Belajar'],
    lead: 'Hampir tidak ada yang menolak permintaan “boleh aku lihat caramu mengerjakan ini?”. Yang membuatnya jarang terjadi hanyalah tidak ada yang mengucapkannya.',
    sections: [
      { id: 'pilih', title: 'Pilih orang dan waktu yang tepat', body:
        p('Pilih satu rekan yang menurutmu selalu lancar. Lebih baik lagi kalau ia ramah, karena tujuan latihan ini adalah melihat proses, dan proses hanya terlihat ketika orang merasa santai.',
          'Mintalah pada saat ia mengerjakan sesuatu yang sulit. Kalau kamu datang saat tugasnya mudah, kamu hanya akan mendapat etalase yang lain. Hindari pula hari dengan tenggat mendesak atau ketika ada gangguan.') +
        anatomy('Pesan permintaan yang enak diterima', 'Tiga bagian, masing-masing menghapus satu keraguan.',
          ['Boleh aku duduk di sebelahmu setengah jam waktu kamu mengerjakan bug sinkronisasi?', 'Lama dan tugasnya jelas, jadi mudah dijawab.'],
          ['Aku mau belajar caramu mencari sebabnya.', 'Alasannya jujur dan tidak terdengar seperti pengawasan.'],
          ['Nggak usah disiapkan, justru yang berantakan yang mau kulihat.', 'Ia tidak perlu merapikan apa pun.']) },
      { id: 'duduk', title: 'Selama setengah jam itu', body:
        ol(b('Lima menit pertama, dengarkan masalahnya.') + ' Minta ia menceritakan apa yang seharusnya terjadi dan apa yang terjadi.',
          b('Lima belas menit berikutnya, tahan komentar.') + ' Ajak ia berpikir keras-keras kalau ia nyaman. Perhatikan urutan langkahnya, terutama saat mentok.',
          b('Lima menit setelahnya, ajukan pertanyaan.') + ' Mulai dari, “Bagian mana yang paling lama?”',
          b('Lima menit terakhir, tutup dengan terima kasih.') + ' Sebut satu hal spesifik yang kamu pelajari.') +
        p('Kalau bekerja jarak jauh, berbagi layar bisa menggantikan kursi di sebelahnya. Matikan rekaman. Orang lebih leluasa salah kalau salahnya tidak disimpan.') },
      { id: 'contoh', title: 'Contoh: aplikasi antrean bengkel', body:
        p('Misalkan rekanmu sedang mencari sebab mengapa nomor antrean pelanggan melompat dari 14 ke 16. Catatanmu setelah setengah jam mungkin seperti ini:') +
        table(['Yang ia lakukan', 'Yang bisa kutiru'],
          ['Mengulang kejadiannya dulu, belum membuka kode', 'Pastikan masalahnya bisa dimunculkan'],
          ['Menulis tiga dugaan di kertas', 'Dugaan di kertas, tidak di kepala'],
          ['Dugaan pertama gugur, ia tertawa', 'Dugaan gugur itu kemajuan'],
          ['Mentok sepuluh menit, lalu bertanya ke tim lain', 'Tidak menunggu sampai sore'],
          ['Ternyata ada pendaftaran yang dibatalkan', 'Nomor yang hilang tetap punya cerita']) +
        p('Jawabannya atas “bagian mana yang paling lama?” juga berguna: “Meyakinkan diri bahwa ini memang salah. Aku sempat mengira nomornya sengaja dilewati.” Jadi bagian terlama ternyata terjadi sebelum satu baris kode pun diubah. Dari grup kantor, kamu tidak akan pernah tahu.') },
      { id: 'tanya', title: 'Pertanyaan yang membuka dan yang menguji', body:
        p('Nada pertanyaan menentukan apakah dapurnya tetap terbuka. Pertanyaan yang menguji membuat orang membela diri. Pertanyaan yang ingin tahu membuat orang bercerita.') +
        ul('“Tadi kenapa pindah ke cara lain?” lebih baik daripada “Kenapa nggak langsung pakai cara itu?”',
          '“Apa yang kamu lakukan kalau sudah benar-benar mentok?” sering menghasilkan jawaban paling manusiawi.',
          '“Dulu waktu baru mulai, bagian ini susah nggak?” membuka cerita yang jarang ditulis di mana pun.') +
        p('Kalau rekanmu sedang tidak ingin, terima saja. “Lain kali ya” tidak berarti ia keberatan denganmu. Tidak semua orang nyaman bekerja sambil dilihat, dan alasan mereka sama sahnya dengan rasa ingin tahumu.') },
      { id: 'balas', title: 'Balas dengan membuka dapurmu', body:
        p('Latihan ini baru lengkap kalau berjalan dua arah. Ketika tugasmu sendiri selesai, ceritakan bagian yang sempat gagal kepada rekan yang sama, atau kepada anggota baru:') +
        quote('“Punyaku juga beres. Sempat setengah hari salah curiga ke jaringan, padahal datanya memang belum dikirim.”') +
        checks('Setelah selesai',
          'Aku melihat setidaknya satu momen ia tidak tahu.',
          'Aku mencatat satu kebiasaan yang akan kucoba.',
          'Aku berterima kasih dengan menyebut hal yang spesifik.',
          'Kebingungannya tidak kuceritakan ke orang lain tanpa izin.',
          'Aku sudah menceritakan satu kegagalanku sendiri.') +
        p('Sekali atau dua kali sudah cukup untuk mengubah gambaran di kepalamu. Kamu tidak perlu mendatangi semua meja.',
          'Kadang setelah latihan ini kamu merasa lebih ringan dalam bekerja. Kadang hanya sebentar, lalu rasa beratnya kembali. Kalau begitu, setengah jam di sebelah rekan bisa dipakai untuk hal lain. Lain kali, bawa minum, biarkan laptop tertutup, dan ceritakan bagaimana keadaanmu sebenarnya.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w49-18-isi-dapurmu-sebelum-sudah-beres',
    title: 'Apa Isi Dapurmu Sebelum Menulis “Sudah Beres”?',
    excerpt: 'Ajakan menengok pekerjaan terakhir yang tampak lancar dari luar, menemukan kekacauan yang wajar di baliknya, dan memilih bagian mana yang layak dibagikan.',
    tags: ['Refleksi', 'Kerja tim'],
    lead: 'Buka pesan terakhir tempat kamu mengabarkan sesuatu sudah selesai. Bacalah seolah-olah ditulis orang lain. Kelihatannya tenang sekali, ya, orang itu.',
    sections: [
      { id: 'mundur', title: 'Putar mundur dari kalimat itu', body:
        p('Sekarang ingat apa yang terjadi sebelumnya. Mundur satu jam, lalu setengah hari, lalu sampai awal tugas. Tulis kejadiannya apa adanya, termasuk yang konyol. Jumlah tab yang terbuka boleh disebut.') +
        story('Contoh putaran mundur', 'Milik seseorang yang membetulkan struk di aplikasi kasir warung.',
          { at: '16.00', title: '“Struknya sudah beres ya.”', text: 'Tujuh jempol.', mood: 'up' },
          { at: '15.20', title: 'Ternyata lebar kertasnya', text: 'Printer warung itu memakai kertas yang lebih kecil.' },
          { at: '13.00', title: 'Makan siang sambil melamun', text: 'Yakin salahnya ada di kode.', mood: 'down' },
          { at: '10.30', title: 'Mengganti semua ukuran huruf', text: 'Lalu mengembalikannya lagi.', mood: 'down' },
          { at: '09.00', title: '“Ini mah sebentar.”', text: 'Diucapkan dengan sangat yakin.' }) +
        p('Tidak ada yang memalukan di sana. Itu hari kerja yang lengkap. Hanya baris paling atas yang pernah dilihat orang.') },
      { id: 'tanya', title: 'Empat pertanyaan untuk isi dapurmu', body:
        ol(b('Bagian mana yang paling lama?') + ' Kalau jawabannya “memahami masalah”, kamu mengerjakan hal yang memang sulit. Kalau “menunggu jawaban”, waktu itu bukan karena kamu lambat.',
          b('Bagian mana yang tidak ingin kamu ceritakan?') + ' Perhatikan alasannya. Kadang karena tidak penting. Kadang karena kamu menganggapnya bukti bahwa kamu kurang mampu.',
          b('Kalau rekan yang kamu kagumi mengalami hal yang sama, apa pendapatmu tentangnya?') + ' Jawaban ini biasanya jauh lebih ramah daripada yang kamu berikan kepada diri sendiri.',
          b('Siapa yang membantu, meski sedikit?') + ' Sebut namanya dalam hati. Pekerjaan yang terasa sepi sering ternyata ditemani.') },
      { id: 'baca', title: 'Membaca apa yang kamu temukan', body:
        p('Kekacauan punya beberapa jenis, dan masing-masing layak diperlakukan berbeda. Coba tempatkan milikmu di peta ini:') +
        quad('Peta kekacauan', 'Kotak yang disorot paling berguna kalau diceritakan.', ['Jarang terjadi', 'Sering terulang'], ['Berguna bagi orang lain', 'Hanya soal harimu'],
          [['Cerita bagus', 'Sebut saat makan siang.'], ['Catat dan bagikan', 'Rekan akan tersandung di sini juga.'], ['Tertawakan', 'Lalu lupakan.'], ['Dengarkan', 'Mungkin kamu sedang terlalu lelah.']], 1) +
        p('Kotak kanan bawah perlu perhatian khusus. Kalau hampir setiap hari kamu lupa menyimpan berkas, salah membaca nama sendiri, atau harus mengulang hal sederhana, dapurmu mungkin tidak kekurangan keterampilan. Bisa jadi kokinya kurang tidur. Itu patut dibicarakan, sama seriusnya dengan masalah teknis.') },
      { id: 'bagi', title: 'Pilih satu untuk dibagikan', body:
        p('Kalau kamu nyaman, pilih satu kekacauan kecil dan ceritakan. Tidak perlu ke seluruh kantor. Satu orang yang sedang merasa paling lambat sudah menjadi pendengar yang tepat.') +
        table(['Kepada', 'Bentuknya'],
          ['Anggota baru', '“Aku juga pernah setengah hari salah curiga di bagian ini.”'],
          ['Teman satu tim', '“Tebak kenapa struknya lama. Lebar kertas.”'],
          ['Grup kantor', '“Beres. Catatan: cek ukuran kertas printer dulu sebelum mengubah kode.”'],
          ['Diri sendiri', 'Satu baris di buku catatan, bertanggal.']) +
        p('Ceritakan dengan ringan. Kamu tidak sedang mengaku bersalah, dan tidak perlu merendahkan diri supaya orang lain nyaman. Cukup menunjukkan bahwa jalannya memang berkelok.',
          'Pertimbangkan juga tempatnya. Kalau kantormu suka memakai cerita kegagalan sebagai bahan penilaian, bagikan di lingkaran yang lebih aman. Kejujuran tidak mewajibkanmu berdiri tanpa perlindungan.') },
      { id: 'tutup', title: 'Kalau tidak ingin bercerita', body:
        p('Itu juga boleh. Membaca kekacauan orang lain tanpa menyumbang milikmu sudah bisa membuat bahu turun. Kamu bisa menyimpan daftarmu dan membukanya lagi pada hari ketika papan tugas terasa seperti cermin yang kejam.',
          'Satu langkah untuk dibawa: pada kabar “sudah beres” berikutnya, tambahkan lima sampai sepuluh kata tentang jalannya. Lihat apa yang terjadi. Mungkin ada yang membalas, “Wah, aku kemarin juga begitu.”',
          'Kalau ketika memutar mundur harimu kamu justru menemukan rasa putus asa yang sering kembali, berhentilah di situ dan perlakukan sebagai temuan terpenting. Bawa kepada orang yang kamu percaya, atau kepada psikolog maupun konselor. Kamu tidak perlu merapikan ceritanya dulu.') },
    ],
  },
];
