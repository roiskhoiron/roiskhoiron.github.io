import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, stack, cycle, fig, node, arr, row, screens, range, receipt } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w35-13-sertifikat-layanan-dan-os-yang-berubah',
    title: 'Sertifikat, Layanan, dan OS: Tiga Jadwal yang Tak Kamu Atur',
    excerpt: 'Aplikasi yang diam tetap terikat pada masa berlaku, keputusan penyedia, dan pembaruan OS. Kenali watak ketiganya supaya tidak kaget bersamaan.',
    tags: ['Perawatan', 'Infrastruktur'],
    lead: 'Kode bisa kamu bekukan. Kalender, keputusan perusahaan lain, dan HP milik pemakai tidak bisa. Ketiganya berjalan terus dengan jadwal masing-masing.',
    sections: [
      { id: 'tiga', title: 'Satu aplikasi, tiga jam dinding', body:
        p('Bayangkan sebuah apotek dengan aplikasi pengingat minum obat. Pelanggan memindai resep, lalu menerima notifikasi sesuai jadwal. Pembuatnya sudah pindah ke proyek lain, dan aplikasinya berjalan sendiri dengan baik.',
          'Di balik ketenangan itu ada tiga jam yang berdetak. Sertifikat servernya punya tanggal habis. Layanan pengirim pesannya menyiapkan versi baru. HP para pelanggan naik versi OS satu per satu. Tidak satu pun dari ketiganya akan bertanya apakah kamu sedang senggang.') +
        table(['Yang berubah', 'Wataknya', 'Tanda sebelumnya', 'Cara menghadapinya'],
          ['Sertifikat', 'Tanggalnya pasti, matinya mendadak', 'Tertulis di sertifikatnya', 'Perbarui otomatis dan awasi tanggalnya'],
          ['Layanan luar', 'Diumumkan, sering terlewat', 'Surel dan catatan rilis', 'Satu alamat surel yang dibaca bersama'],
          ['OS di HP', 'Bertahap, berbeda tiap orang', 'Versi uji dan panduan pengembang', 'Coba di versi baru sebelum pemakai naik']) },
      { id: 'sertifikat', title: 'Sertifikat: kartu identitas bertanggal', body:
        p('Saat aplikasi menghubungi server lewat HTTPS, server menunjukkan sertifikat. Isinya kurang lebih menyatakan “aku memang pemilik nama ini”, dan pernyataan itu dijamin oleh pihak penerbit sampai tanggal tertentu.',
          'Begitu tanggalnya lewat, aplikasi yang sehat akan menolak tersambung. Penolakan itu bagian dari tugasnya, karena ia tidak lagi punya dasar untuk percaya. Yang membuatnya terasa kejam adalah peralihannya: pukul 23.59 semuanya normal, semenit kemudian semua orang tertolak.',
          'Masa berlaku sertifikat publik juga cenderung makin pendek. Aturan industrinya sudah menetapkan pemendekan bertahap sampai hitungan pekan. Memperbaruinya dengan tangan setahun sekali perlahan tidak lagi masuk akal, jadi pembaruan otomatis layak disiapkan sejak sekarang.') },
      { id: 'layanan', title: 'Layanan luar: perubahan lewat surel', body:
        p('Penyedia pesan, peta, atau pembayaran biasanya memberi tahu jauh hari. Masalahnya terletak pada siapa yang diberi tahu. Akun didaftarkan dengan surel seseorang yang kini pindah kerja, atau dengan alamat umum yang penuh promosi.') +
        chat('Pengumuman yang tidak sampai', 'Penyedia sudah melakukan bagiannya. Kabarnya berhenti di kotak masuk.',
          { who: 'Penyedia', text: 'Alamat API versi lama berhenti dilayani dalam 90 hari.' },
          { who: 'Penyedia', text: 'Pengingat: tersisa 30 hari.' },
          { who: 'Kotak masuk', text: '1.284 surel belum dibaca' }) +
        p('Perubahannya pun tidak selalu berupa penghentian. Bisa berupa batas jumlah permintaan yang diturunkan, kolom baru yang wajib diisi, atau harga yang naik sampai kuotamu habis di tengah bulan.') },
      { id: 'os', title: 'OS: perubahan yang datang orang per orang', body:
        p('Pembaruan OS paling sulit dibaca karena tidak terjadi serempak. Hari ini satu pelanggan apotek kehilangan notifikasinya, pekan berikutnya tiga orang. Laporannya terlihat seperti keluhan acak.',
          'Yang sering berubah adalah aturan izin dan pekerjaan di latar belakang. Contoh nyatanya, Android versi baru mewajibkan izin khusus untuk menampilkan notifikasi, dan Android juga dapat mencabut izin dari aplikasi yang lama tidak dibuka. Aplikasi pengingat obat yang jarang dibuka karena “sudah jalan sendiri” berada tepat di jalur aturan itu.',
          'Karena itu, saat menerima laporan aneh dari satu dua orang, tanyakan versi OS dan kapan terakhir diperbarui. Dua jawaban yang sama sudah cukup untuk mulai curiga.') +
        p('Tanyakan juga merek HP-nya, sebab sebagian produsen menambahkan aturan penghemat baterai sendiri.') },
      { id: 'tumpuk', title: 'Ketiganya bisa menumpuk', body:
        p('Kalau aplikasi lama tidak ditengok, perubahan-perubahan ini menumpuk tanpa terlihat. Kamu memperbaiki sertifikat dan mengira selesai, padahal izin notifikasi sudah mati berminggu-minggu di baliknya.') +
        stack('Lapisan sebuah pengingat obat', 'Notifikasi baru sampai kalau semua lapisan sehat pada saat yang sama.',
          { name: 'Izin di HP', does: 'Membolehkan notifikasi tampil', without: 'pesan tiba, layar tetap sepi' },
          { name: 'Layanan pesan', does: 'Mengantar pesan ke HP', without: 'server mengirim ke alamat kosong' },
          { name: 'Sertifikat', does: 'Membuat sambungan dipercaya', without: 'semua permintaan ditolak' },
          { name: 'Kode aplikasi', does: 'Menentukan kapan mengingatkan', without: 'tidak ada yang perlu dikirim' }) +
        p('Kode berada di dasar, dan ia satu-satunya lapisan yang sepenuhnya di tanganmu. Tiga lapisan di atasnya punya tuan masing-masing.') },
      { id: 'mulai', title: 'Mulai dari yang tanggalnya sudah tertulis', body:
        p('Kamu tidak perlu mengejar ketiganya sekaligus. Urutkan menurut kemudahan:') +
        ol('Sertifikat punya tanggal yang bisa dibaca dalam satu menit. Catat hari ini.',
          'Layanan luar punya halaman pengumuman dan alamat surel terdaftar. Pastikan surelnya sampai ke lebih dari satu orang.',
          'OS punya jadwal rilis besar tahunan dan versi uji. Siapkan satu HP yang selalu naik lebih dulu.') +
        p('Untuk aplikasi yang tidak terhubung ke jaringan, dua yang pertama bisa dicoret. Untuk aplikasi web, ganti OS dengan peramban, yang perubahannya lebih sering tetapi jarang sedrastis itu.',
          'Kamu tidak akan bisa menghentikan jam milik orang lain. Kamu bisa meletakkan ketiganya di dinding yang sama, tempat timmu melihatnya setiap hari.') +
        p('Satu orang tidak harus memegang ketiganya. Yang penting setiap jam punya penunggu yang namanya diketahui.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w35-14-datanya-kembali-alarmnya-tetap-diam',
    title: 'Datanya Sudah Kembali, Alarmnya Tetap Diam',
    excerpt: 'Perbaikan pertama berhasil dan semua orang lega. Justru di menit itulah kerusakan kedua paling mudah lolos. Kenali momennya, lalu uji sampai ujung.',
    tags: ['Penanganan insiden', 'Pengujian'],
    lead: 'Grafik bergerak lagi. Seseorang mengirim jempol, seseorang lain sudah memesan kopi. Tinggal satu hal kecil yang belum dicoba, dan kamu tergoda melewatkannya.',
    sections: [
      { id: 'momen', title: 'Menit setelah lega', body:
        p('Ambil contoh sistem pemantau oksigen di kolam budidaya lele. Semalaman data berhenti masuk. Pagi ini kamu menemukan penyebabnya, memperbaikinya, dan angka oksigen kembali mengalir ke layar.',
          'Tubuhmu ingin berhenti di sini. Kamu sudah tegang berjam-jam, pemilik kolam sudah berterima kasih, dan masalah yang dilaporkan memang sudah hilang. Untuk iseng, kamu mengangkat sensor uji dari air supaya angkanya jatuh melewati batas bahaya.',
          'Angkanya jatuh. HP di sakumu tidak bergetar.') +
        p('Hening itu terasa lebih panjang daripada seluruh malam sebelumnya, dan kamu mulai menghitung sudah berapa lama ia begitu.') },
      { id: 'terjadi', title: 'Yang sebenarnya terjadi', body:
        p('Ada dua kerusakan, dan yang pertama menutupi yang kedua. Selama data tidak masuk, alarm memang tidak punya alasan untuk berbunyi. Diamnya terlihat wajar. Baru ketika data kembali, diamnya menjadi aneh, dan hanya terlihat oleh orang yang sengaja memancingnya.',
          'Aplikasi yang lama tidak ditengok sering seperti ini. Berbulan-bulan tanpa pemeriksaan memberi waktu bagi beberapa hal untuk rusak sendiri-sendiri. Kerusakan yang ketahuan hanyalah yang paling berisik.') +
        fig('Dua putus di satu jalur', 'Memperbaiki yang kiri tidak menyentuh yang kanan.',
          row(node('Sensor'), arr('putus 1'), node('Layar', 'sudah pulih'), arr(), node('Aturan batas', 'mendeteksi'), arr('putus 2'), node('HP penjaga', 'izin notifikasi mati', true))) +
        p('Urutannya hampir selalu begini. Orang melaporkan apa yang mereka lihat, dan yang terlihat adalah bagian paling depan. Kamu membetulkan bagian depan, lalu laporannya ditutup. Bagian belakang tidak punya pelapor, karena tidak ada seorang pun yang bisa melihat sebuah alarm yang tidak berbunyi.') },
      { id: 'tanda', title: 'Tanda kamu sedang berhenti terlalu cepat', body:
        ul('Kamu menyebut gejalanya hilang, tetapi belum menyebut tujuan aplikasinya bekerja lagi.',
          'Bukti pemulihanmu berupa layar milik sendiri, belum HP orang yang bertugas malam ini.',
          'Kamu berkata “harusnya alarmnya ikut normal”. Kata “harusnya” berarti belum dicoba.',
          'Tidak ada yang bisa menyebut kapan alarm itu terakhir berbunyi.') +
        p('Tanda terakhir paling berat bobotnya. Alarm yang tidak punya tanggal bunyi terakhir belum pernah terbukti hidup.') +
        p('Coba juga dengarkan pertanyaan orang lain. Kalau penjaga kolam bertanya, “berarti malam ini aman?”, ia sedang meminta jawaban tentang alarm, sementara kamu baru bisa menjawab tentang data. Jangan mengangguk hanya karena pertanyaannya terdengar ringan. Katakan bagian mana yang sudah kamu lihat sendiri.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah perbaikan berhasil', body:
        story('Dari pulih ke terbukti', 'Kerjakan selagi semua orang masih berkumpul. Besok perhatiannya sudah pindah.',
          { at: 'Menit 0–1', title: 'Umumkan status sementara', text: '“Data sudah masuk. Alarm sedang kami uji, jangan ditinggal dulu.”' },
          { at: 'Menit 1–3', title: 'Pancing kejadian sungguhan', text: 'Angkat sensor uji atau kirim nilai uji lewat jalur yang sama.' },
          { at: 'Menit 3–5', title: 'Lihat di HP penerima', text: 'Tanya orangnya langsung: berbunyi atau tidak, dan apa tulisannya?', tag: 'di sini ketahuan', mood: 'down' },
          { at: 'Menit 5–8', title: 'Telusuri dari ujung', text: 'Izin, mode senyap, nomor penerima, lalu mundur ke server.' },
          { at: 'Menit 8–10', title: 'Tetapkan penjaga manual', text: 'Kalau belum pulih, seseorang mengecek kolam berkala sampai alarmnya terbukti.', mood: 'up' }) +
        p('Sebelum memancing alarm, beri tahu semua penerimanya. Alarm uji yang tidak diumumkan bisa membuat seseorang berlari ke kolam tengah malam, atau lebih buruk, membuatnya terbiasa mengabaikan bunyi itu.') +
        p('Kalau alarmnya berbunyi pada percobaan pertama, tetap catat jamnya dan siapa yang mendengar. Catatan itu menjadi titik awal untuk pemeriksaan berikutnya. Lakukan juga satu percobaan lagi pada jam HP penjaga biasanya dalam mode senyap. Alarm yang hanya berbunyi di siang hari belum menjaga kolam pada pukul tiga pagi, dan justru pada jam seperti itulah oksigen di kolam sering turun.') },
      { id: 'kabar', title: 'Kabar yang tidak menyesatkan', body:
        p('Kata “sudah beres” akan diterjemahkan pemilik kolam menjadi “malam ini aku boleh tidur”. Kalau alarmnya belum terbukti, terjemahan itu berbahaya. Tulis apa yang sudah pulih dan apa yang belum:') +
        quote('“Data oksigen sudah tampil lagi sejak 08.20. Alarm ke HP belum berbunyi saat kami uji, jadi malam ini tolong tetap cek kolam tiap dua jam. Aku kabari begitu alarmnya lolos uji.”') +
        p('Pesan ini memang kurang menyenangkan daripada jempol. Penerimanya jadi tahu persis di mana ia masih harus berjaga.') },
      { id: 'batas', title: 'Seberapa jauh menguji', body:
        p('Kamu tidak perlu menguji seluruh aplikasi setiap kali memperbaiki satu hal. Cukup satu alur, yaitu alur yang menjadi alasan aplikasi itu ada. Untuk kolam lele, alurnya adalah oksigen turun, lalu seseorang terbangun. Warna grafik boleh menunggu.',
          'Kalau yang rusak hanya hal sepele, misalnya teks yang salah tampil, kelegaanmu sah. Tutup laptopnya dan minum kopinya.',
          'Untuk aplikasi yang menjaga sesuatu, tunda kopi itu beberapa menit. Rasanya akan lebih enak setelah HP penjaga benar-benar bergetar.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w35-15-satu-perbaikan-belum-tentu-akhir',
    title: 'Satu Perbaikan Belum Tentu Akhir Cerita',
    excerpt: 'Gejala yang hilang hanya membuktikan satu mata rantai pulih. Pahami kenapa pemulihan harus diukur dari ujung alur, dan kapan boleh berhenti.',
    tags: ['Pengujian', 'Keandalan'],
    lead: 'Keran yang kembali mengalir membuktikan airnya ada. Untuk tahu apakah rumah itu bisa dipakai mandi, seseorang harus menunggu pemanasnya menyala.',
    sections: [
      { id: 'prinsip', title: 'Pulih diukur dari hasil akhir', body:
        p('Setiap aplikasi ada karena suatu hasil di dunia nyata. Pesanan katering dimasak dan sampai ke acara. Alarm membangunkan orang. Pembayaran tercatat. Di antara tombol pertama dan hasil itu ada rangkaian langkah, dan kerusakan yang dilaporkan hanya berada di salah satunya.',
          'Prinsipnya: ' + b('sebuah perbaikan selesai ketika hasil akhirnya terjadi lagi') + ', dan hilangnya gejala baru menunjukkan kemajuan di tengah jalan.') },
      { id: 'kenapa', title: 'Kenapa kerusakan suka berpasangan', body:
        p('Ada tiga penyebab umum, dan ketiganya lebih kuat pada aplikasi yang lama tidak disentuh:') +
        ul(b('Kerusakan pertama menutupi yang kedua.') + ' Kalau pesanan tidak masuk sama sekali, tidak ada yang bisa melihat bahwa cetakan untuk dapur juga salah.',
          b('Waktu tunggu menumpuk masalah.') + ' Dalam setahun tanpa pemeriksaan, beberapa hal kecil sempat berubah sendiri-sendiri.',
          b('Kerusakan atau perbaikannya meninggalkan bekas.') + ' Selama layanan mati, antrean menumpuk. Saat dihidupkan, ratusan pesan lama terkirim sekaligus.') +
        p('Poin ketiga sering mengejutkan. Pelanggan katering yang menerima “pesanan Anda sedang dimasak” untuk acara yang sudah lewat akan bingung, walaupun secara teknis sistemnya telah pulih.') +
        p('Karena itu, saat menemukan satu kerusakan pada aplikasi lama, anggap ia sebagai undangan untuk melihat sekelilingnya. Penyebab yang membuat satu bagian luput, misalnya tidak ada yang memeriksa selama setahun, juga berlaku untuk bagian di sebelahnya. Kamu belum tentu menemukan kerusakan kedua, tetapi peluangnya lebih besar daripada di hari biasa.') },
      { id: 'contoh', title: 'Menelusuri satu pesanan katering', body:
        p('Misalkan halaman pemesanan katering sempat menolak semua pelanggan, dan kamu sudah memperbaikinya. Sebelum menyebutnya selesai, ikuti satu pesanan uji sampai ujung:') +
        cycle('Satu putaran penuh', 'Setiap titik diperiksa di tempat hasilnya muncul, oleh orang yang memakainya.', 'Pesanan',
          ['Masuk', 'pelanggan mendapat nomor'], ['Dibayar', 'uang tercatat di laporan'], ['Dapur', 'lembar masak tercetak'], ['Antar', 'kurir melihat alamat'], ['Kabar', 'pelanggan menerima pesan']) +
        p('Mungkin lima titik itu hijau semua, dan kamu menghabiskan sepuluh menit untuk ketenangan. Mungkin juga kamu menemukan dapur tidak menerima apa-apa, karena printer dapurnya ikut berganti alamat. Lebih baik kamu yang menemukannya daripada pelanggan yang menunggu nasi kotak pukul sebelas siang.') +
        p('Kerjakan pemeriksaan itu di tempat hasilnya muncul. Untuk dapur, datanglah atau telepon orang yang berdiri di samping printernya. Status “terkirim ke dapur” di layar admin adalah pendapat sistem tentang dirinya sendiri. Lembar yang ada di tangan juru masak adalah buktinya.') },
      { id: 'lain', title: 'Di bengkel dan di klinik', body:
        p('Montir yang baik tidak menyerahkan mobil begitu mesinnya menyala. Ia membawanya berputar sebentar, mengerem, menikung, dan mendengarkan. Keluhan awalnya “mobil mogok”, tetapi yang dibutuhkan pemilik adalah sampai di rumah.',
          'Klinik melakukan hal serupa dengan jadwal kontrol. Demam yang turun adalah kabar baik, dan pasien tetap diminta datang lagi beberapa hari kemudian. Ada masalah yang baru terlihat setelah masalah pertama mereda.',
          'Keduanya memisahkan dua pertanyaan: apakah gejalanya hilang, dan apakah fungsinya kembali. Programmer sering hanya sempat menjawab yang pertama, sebab laporan yang masuk memang berisi gejala.') +
        p('Karena itu fungsinya harus kamu tanyakan sendiri, walaupun tidak ada yang memintanya.') },
      { id: 'tingkat', title: 'Tiga tingkat kata “selesai”', body:
        table(['Tingkat', 'Buktinya', 'Yang boleh kamu katakan'],
          ['Gejala hilang', 'Error tidak muncul lagi', '“Penyebabnya ketemu, sedang kami uji.”'],
          ['Alur utuh', 'Satu kasus uji sampai ke ujung', '“Sudah bisa dipakai lagi.”'],
          ['Akibatnya beres', 'Data yang tertinggal sudah diurus', '“Selesai. Pesanan semalam sudah kami hubungi satu per satu.”']) +
        p('Tingkat ketiga paling sering terlupakan. Sistem yang pulih tidak otomatis memulihkan orang yang terkena saat ia mati. Selalu tanyakan apa yang terjadi pada mereka yang datang selama gangguan.') +
        p('Tiga tingkat ini juga menolong saat kamu harus bergantian dengan rekan. “Tingkat dua, sisa menghubungi pelanggan semalam” jauh lebih jelas daripada “sudah hampir beres”, dan orang yang melanjutkan tahu persis harus mulai dari mana.') },
      { id: 'retak', title: 'Kapan prinsip ini berlebihan', body:
        p('Menelusuri sampai ujung butuh waktu, dan sebagian alur tidak bisa diuji tanpa akibat. Kamu tidak ingin memasak lima puluh porsi demi satu percobaan. Untuk itu siapkan penanda uji yang dikenali semua bagian, atau berhenti tepat sebelum langkah yang mahal dan tanyakan langsung kepada orangnya.',
          'Untuk aplikasi yang diuji otomatis dari ujung ke ujung setiap hari, ulangan manualnya bisa dipersingkat. Bukti segar sudah tersedia.',
          'Ada pula saat kamu harus berhenti di tingkat pertama karena masalah lain lebih gawat. Boleh, asal tingkat yang belum dicapai ditulis dan ada orang yang memegangnya. Yang merugikan adalah berhenti di sana sambil mengumumkan semuanya beres.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w35-16-matikan-saja-cek-sertifikatnya',
    title: 'Mitos: Matikan Saja Dulu Pemeriksaan Sertifikatnya',
    excerpt: 'Jalan pintas itu membuat data mengalir dalam semenit, lalu membuka pintu untuk server palsu. Pahami harganya dan pilihan yang sama cepatnya.',
    tags: ['Keamanan', 'Penanganan insiden'],
    lead: 'Satu baris kode, dan semua error merah hilang. Kasir bisa bekerja lagi, atasan senang. Sejak menit itu aplikasimu percaya kepada siapa saja yang menjawab.',
    sections: [
      { id: 'menggoda', title: 'Kenapa terasa masuk akal', body:
        p('Koperasi simpan pinjam membuka loket pukul delapan. Pukul delapan lewat lima, aplikasi teller menolak tersambung karena sertifikat servernya habis semalam. Antrean sudah sampai pintu.',
          'Kamu mencari pesan errornya, dan jawaban teratas di internet sering berbentuk satu baris untuk mengabaikan pemeriksaan sertifikat. Alasannya terdengar wajar. Servernya milik sendiri, alamatnya tidak berubah, hanya tanggalnya yang lewat. Apa bedanya kemarin dan hari ini?') +
        vs('Yang kamu kira dan yang terjadi', 'Dugaan', 'Kenyataan',
          ['Mengabaikan tanggal habis', 'Mengabaikan semua pemeriksaan identitas'], ['Berlaku untuk server kita', 'Berlaku untuk siapa pun yang menjawab'], ['Cuma sementara', 'Ikut terbawa di rilis berikutnya']) },
      { id: 'dilepas', title: 'Apa yang sebenarnya kamu lepaskan', body:
        p('Pemeriksaan sertifikat menjawab satu pertanyaan sebelum data dikirim: apakah yang di seberang benar pemilik nama ini? Tanpa jawaban itu, enkripsi masih berjalan, tetapi kamu bisa saja mengenkripsi percakapan dengan orang yang salah.',
          'Bayangkan teller memakai Wi-Fi yang jalurnya dikuasai orang lain. Orang itu menjawab “akulah server koperasi” dengan sertifikat buatan sendiri. Aplikasi yang sehat akan menolak. Aplikasi dengan pemeriksaan dimatikan akan menyerahkan nama pengguna, kata sandi, dan data simpanan, lalu meneruskannya ke server asli sehingga tidak ada yang curiga.') +
        fig('Orang di tengah jalan', 'Dari layar teller, semuanya tampak normal.',
          row(node('Aplikasi teller', 'percaya siapa saja'), arr('kata sandi'), node('Server palsu', 'membaca, lalu meneruskan', true), arr(), node('Server koperasi', 'menerima seperti biasa'))) +
        p('Yang membuatnya sulit disadari adalah tampilannya. Alamat tetap diawali HTTPS, data tetap teracak di jaringan, dan aplikasi terasa lebih lancar daripada sebelumnya. Tidak ada satu pun tanda di layar teller yang menunjukkan bahwa penjaga pintunya sudah pulang.') },
      { id: 'menetap', title: 'Kenapa “sementara” jarang sementara', body:
        p('Jalan pintas ini menghapus tanda bahayanya sendiri. Setelah baris itu dipasang, tidak ada lagi error yang mengingatkanmu untuk mencabutnya. Sertifikat yang kedaluwarsa pun tidak lagi mengganggu siapa-siapa, jadi pembaruannya ikut terlupakan.',
          'Di aplikasi HP, keadaannya lebih buruk. Kamu harus merilis versi yang tidak aman, lalu merilis lagi untuk membatalkannya, dan sebagian orang tidak akan pernah memperbarui. Untuk satu pagi yang macet, kamu meninggalkan pintu terbuka di sejumlah perangkat selama waktu yang tidak bisa kamu tentukan.') +
        p('Orang yang datang setelahmu akan mewarisinya tanpa tahu ceritanya. Ia melihat satu baris aneh, menduga ada alasan penting, lalu memilih tidak menyentuhnya. Begitulah pengecualian satu pagi berubah menjadi bagian resmi dari sistem.') },
      { id: 'cepat', title: 'Jalan yang benar hampir sama cepatnya', body:
        p('Yang rusak ada di server, jadi perbaiki di server. Tidak ada aplikasi yang perlu dirilis.') +
        ol('Pastikan masalahnya memang tanggal habis. Lihat pesan lengkapnya, karena “nama tidak cocok” atau “penerbit tidak dikenal” punya obat yang berbeda.',
          'Jalankan pembaruan sertifikat di server, lewat alat yang biasa dipakai atau panel penyedia.',
          'Muat ulang layanan webnya. Banyak yang lupa bagian ini: berkasnya sudah baru, tetapi server masih memegang yang lama di memori.',
          'Uji dari luar, dari jaringan yang berbeda, lalu baru umumkan pulih.') +
        range('Perkiraan waktu dua jalan', 'Contoh untuk satu server biasa dengan akses yang sudah siap.', 'menit', 120,
          { name: 'Perbarui sertifikat', from: 10, to: 40 },
          { name: 'Pasang jalan pintas', from: 5, to: 15, note: 'belum termasuk rilis' },
          { name: 'Rilis, lalu cabut lagi', from: 60, to: 120 }) +
        p('Sementara menunggu, buka jalur manual: nota tulis tangan, atau transaksi yang dicatat dan dimasukkan setelah pulih. Antrean yang lambat jauh lebih mudah dijelaskan daripada simpanan yang bocor.') +
        p('Kalau aksesnya ada di tangan orang yang belum bangun, telepon orangnya. Itulah hambatan yang sebenarnya pada banyak kejadian seperti ini, dan jalan pintas di kode hanya menyembunyikannya. Setelah pulih, tambahkan orang kedua yang memegang akses, lalu pasang pengingat tanggal habis. Dua pekerjaan kecil itu menghapus alasan untuk tergoda lagi.') },
      { id: 'benar', title: 'Kapan pengecualian bisa diterima', body:
        p('Ada tempat yang memang memakai sertifikat buatan sendiri, misalnya server uji di laptop. Bahkan di sana ada cara yang lebih baik, yaitu memasukkan penerbit buatanmu ke daftar yang dipercaya, khusus di lingkungan uji. Pemeriksaannya tetap hidup.',
          'Alat diagnosa juga boleh mengabaikan pemeriksaan untuk melihat isi jawaban, seperti ' + c('curl -k') + ', selama kamu tidak mengirim rahasia lewat sana dan perintahnya tidak menetap di skrip.',
          'Kalau kamu mewarisi proyek, cari jejaknya sekarang. Kata kunci seperti ' + c('rejectUnauthorized: false') + ' atau ' + c('verify=False') + ' sering tertinggal dari pagi yang panik beberapa tahun lalu.') +
        quote('“Kita perbarui sertifikatnya, sekitar setengah jam. Mematikan pemeriksaannya memang lebih cepat, tetapi setelah itu aplikasi tidak bisa lagi membedakan server kita dari server palsu.”') +
        p('Hapus dengan hati-hati setelah sertifikatnya sehat.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w35-17-cek-tanggal-habis-sertifikat',
    title: 'Cek Tanggal Habis Sertifikatmu Sekarang',
    excerpt: 'Satu perintah untuk membaca tanggalnya, satu tabel untuk mencatat semua server, dan satu pengingat yang datang cukup awal. Kerjakan bersama contohnya.',
    tags: ['Infrastruktur', 'Perawatan'],
    lead: 'Tanggal kematian sebagian besar gangguan ini tertulis jelas dan bisa dibaca siapa pun. Kamu hanya perlu bertanya kepada servernya, dan ia akan menjawab.',
    sections: [
      { id: 'perintah', title: 'Satu perintah', body:
        p('Buka terminal di Linux atau macOS, lalu ganti ' + c('contoh.id') + ' dengan alamat servermu. Di dua tempat, jangan sampai ada yang tertinggal.') +
        pre('echo | openssl s_client -connect contoh.id:443 \\\n  -servername contoh.id 2>/dev/null \\\n  | openssl x509 -noout -enddate') +
        p('Hasilnya satu baris seperti ini:') +
        pre('notAfter=Mar 14 23:59:59 2027 GMT') +
        p('Itulah tanggal habisnya. Perhatikan GMT di ujungnya: untuk Jakarta, tambahkan tujuh jam. Bagian ' + c('-servername') + ' juga penting, karena satu mesin sering melayani banyak nama dan bisa memberi sertifikat yang keliru bila tidak diberi tahu nama yang kamu maksud.') },
      { id: 'baca', title: 'Kalau tidak bisa memakai terminal', body:
        p('Buka alamatnya di peramban, klik ikon di sebelah kiri alamat, lalu cari rincian sertifikat. Letak persisnya berbeda-beda di setiap peramban, dan yang kamu cari adalah tanggal “berlaku sampai”.',
          'Cara ini cukup untuk situs yang punya halaman. Untuk alamat API yang hanya dipakai aplikasi, peramban tetap bisa membaca sertifikatnya walaupun halamannya kosong atau berisi pesan error.') +
        p('Selagi di sana, perhatikan juga nama yang tercantum. Sertifikat berlaku untuk nama tertentu, dan alamat baru yang kamu tambahkan belakangan belum tentu ikut tercakup. Kalau nama yang kamu buka tidak ada di daftarnya, masalahnya akan muncul walaupun tanggalnya masih jauh.') },
      { id: 'contoh', title: 'Contoh: aplikasi bimbingan belajar', body:
        p('Sebuah bimbel punya aplikasi untuk siswa. Kalau ditanya, timnya akan menjawab servernya satu. Kita telusuri alamat yang sungguh dihubungi aplikasi, dari berkas pengaturannya, dan hasilnya empat:') +
        table(['Alamat', 'Dipakai untuk', 'Habis', 'Pembaruan'],
          ['bimbel.contoh.id', 'Situs promosi', '14 Mar', 'Otomatis'],
          ['api.contoh.id', 'Login dan nilai', '14 Mar', 'Otomatis'],
          ['video.contoh.id', 'Rekaman kelas', '2 Feb', 'Manual, dibeli tahunan'],
          ['uji.contoh.id', 'Percobaan versi baru', 'Sudah lewat', 'Tidak ada yang tahu']) +
        p('Nilai tabel ini ada di dua baris terbawah. Server video diurus vendor lain dan pembaruannya manual. Server uji sudah lewat tanggal, dan itu menjelaskan kenapa tim diam-diam berhenti mencoba versi baru di sana.',
          'Aplikasi bimbel ini juga menghubungi layanan milik orang lain, seperti pembayaran. Sertifikat mereka diurus pemiliknya, jadi tidak perlu masuk tabelmu.') +
        p('Kolom pembaruan sengaja dibuat terpisah dari tanggal. Tanggal yang dekat pada baris otomatis biasanya hal yang wajar, karena pembaruannya memang berjalan beberapa pekan sebelum habis. Tanggal yang dekat pada baris manual berarti seseorang harus bergerak sekarang.') },
      { id: 'ingat', title: 'Pengingat yang datang cukup awal', body:
        p('Pasang dua pengingat untuk setiap baris manual: sebulan sebelum habis untuk memulai, dan dua pekan sebelum habis untuk memastikan selesai. Pengingat pada hari-H sama gunanya dengan alarm kebakaran yang berbunyi setelah rumah habis.') +
        story('Garis waktu server video', 'Tanggalnya contoh, mengikuti tabel di atas.',
          { at: '2 Jan', title: 'Pengingat pertama', text: 'Minta penawaran perpanjangan ke vendor. Pembelian butuh persetujuan.' },
          { at: '19 Jan', title: 'Pengingat kedua', text: 'Sertifikat baru harus sudah terpasang. Kalau belum, naikkan ke atasan.', tag: 'masih aman' },
          { at: '20 Jan', title: 'Periksa ulang', text: 'Jalankan lagi perintahnya dan lihat apakah tanggalnya benar-benar maju.', mood: 'up' },
          { at: '2 Feb', title: 'Hari yang biasa saja', text: 'Tidak ada siswa yang menyadari apa pun.', mood: 'up' }) +
        p('Undang dua orang ke pengingat itu, dan cantumkan langkahnya di dalam catatan acaranya. Orang yang menerima pengingat bertuliskan “sertifikat!!” setahun kemudian belum tentu ingat maksudnya.') },
      { id: 'otomatis', title: 'Naikkan satu tingkat', body:
        p('Setelah tabelnya ada, pindahkan sebanyak mungkin baris dari manual ke otomatis. Banyak penyedia hosting sudah menyediakannya, tinggal diaktifkan. Untuk server sendiri, ada alat gratis yang memperbarui sertifikat terjadwal.',
          'Lalu jadwalkan pemeriksaan dari luar. Perintah tadi bisa ditambah ' + c('-checkend 1209600') + ' pada bagian ' + c('openssl x509') + '. Angka itu adalah dua pekan dalam detik, dan perintahnya akan memberi kode gagal bila sertifikat habis dalam rentang tersebut. Hubungkan kegagalannya ke pesan tim.') +
        p('Untuk satu situs pribadi, langkah ini mungkin berlebihan. Tabel satu baris dan pengingat kalender sudah memadai.') +
        p('Jangan berhenti pada status “sudah otomatis”. Baca lagi tanggalnya setelah pembaruan pertama yang seharusnya terjadi. Kalau tanggalnya tidak maju, kemungkinan sertifikat baru sudah ada di mesin tetapi layanan webnya belum memuat ulang. Kesalahan ini umum, dan hanya terlihat jika kamu bertanya dari luar seperti yang dilakukan aplikasi.') },
      { id: 'daftar', title: 'Selesai kalau', body:
        checks('Pemeriksaan sertifikat',
          'Semua alamat diambil dari pengaturan aplikasi, tidak dari ingatan.',
          'Server uji dan server milik vendor ikut diperiksa.',
          'Setiap baris punya tanggal habis dan cara pembaruan.',
          'Baris manual punya dua pengingat dengan dua penerima.',
          'Setelah diperbarui, tanggalnya dibaca ulang dari luar.') +
        p('Untuk empat alamat, seluruh pekerjaan ini muat dalam setengah jam. Mulai dari alamat yang paling jarang disebut orang di timmu, sebab di sanalah tanggal yang terlupakan biasanya menunggu.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w35-18-apa-yang-pernah-kedaluwarsa-di-tanganmu',
    title: 'Apa yang Pernah Kedaluwarsa di Tanganmu?',
    excerpt: 'Domain, token, kartu pembayaran, akun percobaan: semuanya bertanggal. Baca ulang satu kejadian lama untuk menemukan pola lupa yang masih berjalan.',
    tags: ['Refleksi', 'Perawatan'],
    lead: 'Hampir tidak ada yang kedaluwarsa secara rahasia. Tanggalnya tertulis, surelnya terkirim, dan tetap saja kamu mengetahuinya dari pesan orang lain pada hari libur.',
    sections: [
      { id: 'kumpulkan', title: 'Kumpulkan kejadiannya', body:
        p('Ingat-ingat apa saja yang pernah habis masa berlakunya di dekatmu. Urusan rumah boleh ikut, karena cara lupanya sama:') +
        ul('SIM, pajak kendaraan, atau paspor yang baru dicek menjelang berangkat.',
          'Domain usaha teman yang mendadak menampilkan iklan.',
          'Token akses yang mati di tengah presentasi.',
          'Masa percobaan gratis yang diam-diam berubah menjadi tagihan.',
          'Kartu bank yang diganti, lalu tiga langganan berhenti menyusul.') +
        p('Pilih satu yang paling merepotkan, lalu jawab bagian berikutnya dengan kejadian itu di kepala.') +
        p('Kejadian kecil juga boleh, asal kamu masih ingat urutannya.') },
      { id: 'tanya', title: 'Empat pertanyaan', body:
        ol(b('Siapa yang pertama menyadarinya?') + ' Kamu, rekan, pelanggan, atau petugas di loket?',
          b('Apakah sebenarnya ada peringatan?') + ' Kalau ada, sampai ke mana dan kenapa tidak bergerak dari sana?',
          b('Apa yang membuat perbaikannya lama?') + ' Kata sandi yang hilang, orang yang cuti, atau pembayaran yang butuh tanda tangan?',
          b('Apa yang berubah sesudahnya?') + ' Sebuah pengingat, sebuah aturan, atau hanya niat?') +
        p('Tulis jawabannya dengan kata-kata biasa, tanpa mencari siapa yang salah. Untuk pertanyaan kedua, telusuri perjalanannya seperti melacak paket: dikirim kapan, tiba di mana, berhenti di tangan siapa. Umumnya kamu akan menemukan peringatan itu benar-benar ada, lengkap, dan terbaca oleh nol orang.') },
      { id: 'pola', title: 'Menemukan pola lupamu', body:
        table(['Yang terjadi', 'Pola di baliknya', 'Yang bisa dicoba'],
          ['Peringatan masuk ke surel yang tidak dibuka', 'Kabar sampai ke alamat, tidak sampai ke orang', 'Arahkan ke alamat bersama yang dibaca bergantian'],
          ['Kamu tahu, lalu menunda', 'Tanggalnya terasa masih jauh', 'Pengingat yang memuat langkah pertama di samping tanggalnya'],
          ['Tidak ada yang merasa memegang', 'Barang bersama tanpa nama', 'Tulis satu nama dan satu cadangan'],
          ['Hanya satu orang yang bisa memperbaiki', 'Akses menumpuk', 'Bagikan akses sebelum dibutuhkan'],
          ['Tidak ada yang tahu benda itu punya tanggal', 'Tidak pernah dicatat', 'Tambahkan ke daftar saat pertama kali membuatnya']) +
        p('Baris kedua cukup umum dan jarang diakui. Pengingat “perpanjang domain” mudah digeser ke besok, karena kamu harus memikirkan caranya dulu. Pengingat “buka tautan ini, bayar dengan kartu kantor” meminta jauh lebih sedikit tenaga.',
          'Kalau kejadianmu cocok dengan beberapa baris, pilih baris yang paling sering muncul di kejadian lain juga. Di sanalah satu perubahan akan menolong berkali-kali.') +
        p('Perhatikan juga hari kejadiannya. Tanggal habis tidak mengenal hari libur, sedangkan orang yang bisa memperbaikinya mengenal. Kalau kejadianmu jatuh pada akhir pekan, tambahkan satu aturan kecil: batas pengerjaan selalu ditaruh pada hari kerja, paling lambat dua pekan sebelum tanggal aslinya.') },
      { id: 'sesudah', title: 'Soal pertanyaan keempat', body:
        p('Jawaban yang paling sering muncul adalah “sesudah itu kami lebih hati-hati”. Hati-hati bertahan beberapa pekan. Yang bertahan setahun biasanya berupa benda: baris di daftar, janji di kalender, atau pembaruan otomatis yang diawasi.') +
        screens('Setahun setelah kejadian', 'Tiga hasil yang mungkin dari kejadian yang sama.',
          { name: 'Hanya niat', state: 'error', text: 'Habis lagi di tanggal yang sama' },
          { name: 'Pengingat di satu HP', state: 'loading', text: 'Muncul saat orangnya cuti' },
          { name: 'Pengingat bersama', state: 'ok', text: 'Diperpanjang tiga pekan lebih awal' }) +
        p('Coba periksa sekarang: apakah hal yang dulu habis itu sudah punya tanggal berikutnya yang tercatat? Kalau kamu harus mencari-cari, kejadian itu sedang bersiap mengulang dirinya.') +
        p('Kamu juga boleh menghapus tanggalnya sama sekali. Sebagian hal tidak perlu diperpanjang. Akun percobaan yang tidak dipakai atau domain untuk proyek yang sudah berhenti sebaiknya dilepas dengan sengaja, setelah dipastikan tidak ada yang bergantung padanya. Setiap benda yang dilepas adalah satu tanggal yang tidak perlu kamu ingat lagi.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Ambil benda dari kejadianmu, atau benda lain yang tiba-tiba membuatmu ragu. Cari tanggal habisnya hari ini. Lalu buat satu undangan kalender untuk dua orang, dengan isi seperti ini:') +
        quote('“[Nama benda] habis pada [tanggal]. Perpanjang di [tempat], login dengan akun [nama akun], bayar memakai [cara bayar]. Kalau sudah, buat undangan yang sama untuk tahun berikutnya.”') +
        p('Kalimat terakhir membuat undangan itu melahirkan penerusnya sendiri. Jangan menulis kata sandinya di sana, cukup sebut tempat penyimpanannya.') +
        receipt('Perbandingan harganya', 'Contoh kasar untuk satu domain yang terlewat.', 'sepuluh menit terasa murah',
          ['Membuat undangan', '10 menit'], ['Domain mati di hari libur', 'satu akhir pekan'], ['Menjelaskan ke pelanggan', 'beberapa hari']) +
        p('Kalau setelah semua ini kamu tidak menemukan satu pun kejadian, ada dua kemungkinan yang menyenangkan: kamu sudah punya kebiasaan yang baik, atau orang lain diam-diam mengurusnya untukmu. Cari tahu yang mana. Kalau yang kedua, sampaikan terima kasih, lalu tanyakan di mana daftarnya disimpan.') },
    ],
  },
];
