import { p, ul, ol, b, quote, table, story, chat, vs, checks, stack, fig, node, ask, arr, row } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w19-prolog-pulihkan-dulu',
    title: 'Pulihkan Dulu, Cari Tahu Kemudian',
    excerpt: 'Palang parkir di lima gedung menolak orang yang sudah membayar, dan semua programmer membuka kode. Prolog tentang memilih menolong sebelum memahami.',
    tags: ['Insiden', 'Rollback'],
    lead: 'Setiap naluri yang kamu pelajari sebagai programmer berkata: buka, baca, temukan. Sore ini masalahnya sedang berdiri di pintu keluar parkir dengan mesin menyala, dan naluri itu akan membuatnya menunggu.',
    sections: [
      { id: 'sore', title: 'Pukul 16.45, tiga layar menyala', body:
        p('Kamu memegang kendali atas sebuah gangguan. Aplikasi parkir buatan timmu dipakai di lima gedung. Pengunjung sudah membayar lewat HP, tetapi kode QR mereka ditolak di gerbang keluar. Petugas membuka palang dengan tangan, satu mobil demi satu mobil.',
          'Sepuluh menit yang lalu kamu berjanji tidak akan menyentuh kode. Lalu seorang rekan selesai mendaftar perubahan hari itu: versi baru naik pukul 15.40, isinya empat perubahan, dan penolakan pertama muncul sesudahnya.',
          '“Pasti halaman struk yang baru,” katanya sambil membuka berkasnya. Rekan lain mencurigai perubahan yang berbeda dan ikut membuka kode. Kamu bertahan dua menit. Empat perubahan dibagi tiga orang tentu lebih cepat, pikirmu. Laptopmu terbuka.',
          'Ruangan jadi hening dan tampak produktif. Di grup, layanan pelanggan bertanya, “Ada kabar?” Pesannya tenggelam. Tidak ada yang tahu apakah antreannya memendek atau memanjang.',
          'Tidak seorang pun melakukan kesalahan yang mencolok. Semuanya bekerja keras pada hal yang mereka kuasai. Prolog ini mengikuti empat puluh menit berikutnya, dan di dalamnya ada enam gagasan yang masing-masing punya tulisan sendiri.') +
        story('Peta empat puluh menit', 'Enam gagasan sepanjang satu pemulihan.',
          { at: '1', title: 'Semua membuka kode', text: 'Refleks yang membuat orang di luar terlupa.', mood: 'down' },
          { at: '2', title: '“Hampir ketemu”', text: 'Perasaan yang didengar sebagai perkiraan waktu.', mood: 'down' },
          { at: '3', title: 'Menit punya tagihan', text: 'Waktu mencari dihitung dalam mobil.', tag: 'titik balik' },
          { at: '4', title: 'Kembali ke versi lama', text: 'Menolong tanpa harus tahu sebabnya.', mood: 'up' },
          { at: '5', title: 'Mundur atau maju', text: 'Patokan untuk memilih jalan keluar.' },
          { at: '6', title: 'Berlatih saat tenang', text: 'Supaya perintahnya tidak perlu dicari.', mood: 'up' }) },
      { id: 'hampir', title: 'Kalimat yang diucapkan dua kali', body:
        p('Pukul 16.50 rekanmu mengangkat tangan tanpa menoleh. “Sebentar, hampir ketemu.” Kamu mengangguk, dan seluruh ruangan ikut merasa lega.',
          'Halaman struk ternyata tidak bersalah. Ia hanya menampilkan hasil pembayaran dan tidak pernah berbicara dengan gerbang. Pukul 16.57 kalimat yang sama terdengar lagi, dengan semangat yang sama, untuk berkas yang berbeda.',
          'Rekanmu tidak berbohong. Orang yang mencari bug memang hampir selalu merasa dekat, karena setiap petunjuk baru tampak seperti yang terakhir. Hanya saja, perasaan dekat tidak mengatakan apa-apa tentang jam. Selama ia didengar sebagai perkiraan, tidak ada yang merasa perlu memikirkan jalan lain.',
          'Jalan lain itu ada sejak awal. Pukul 15.39, satu menit sebelum versi baru naik, semua palang masih terangkat dengan baik.') },
      { id: 'tagihan', title: 'Dua angka di papan', body:
        p('Pukul 17.02 kamu menutup laptop dan meminta seseorang menghitung ulang. Pada 16.41 ada 27 kendaraan yang ditolak. Sekarang 48. Kamu menulis keduanya di papan: 21 kendaraan dalam 21 menit.',
          'Satu mobil setiap menit. Tujuh menit “hampir ketemu” tadi mendadak punya wujud, yaitu tujuh orang yang harus memanggil petugas dan menunjukkan layar HP-nya. Lalu kamu menelepon pengelola gedung.') +
        chat('Pukul 17.03', 'Tenggat yang sebenarnya datang dari orang yang menjalankan jalan darurat.',
          { who: 'Kamu', text: 'Pak, petugasnya masih kuat buka manual?', me: true },
          { who: 'Pengelola', text: 'Cuma dua orang. Satu di palang, satu mengatur jalan raya. Kantor di atas baru pulang.' },
          { who: 'Kamu', text: 'Sanggup sampai jam berapa?', me: true },
          { who: 'Pengelola', text: 'Setengah jam lagi saya tidak sanggup.' }) +
        p('Selama ini tim menganggap waktu mencari itu gratis, sebab yang terpakai hanya waktu kalian. Tagihannya ternyata dikirim ke pintu keluar.',
          'Kamu menghapus pertanyaan di papan, “apa penyebabnya?”, dan menulis yang baru: ' + b('“apa yang paling cepat membuat palang bekerja lagi?”') + ' Untuk menjawab pertanyaan kedua, kalian tidak perlu tahu jawaban yang pertama.') },
      { id: 'mundur', title: '“Justru karena belum ketemu”', body:
        p('“Kita kembali ke versi kemarin,” katamu pukul 17.05. Ada yang protes: penyebabnya belum ketemu. Kamu menjawab dengan kalimat yang akan terasa aneh kalau diucapkan dua puluh menit sebelumnya.') +
        quote('“Justru karena belum ketemu.”') +
        p('Sebelum bergerak, seorang rekan menanyakan satu hal yang tepat: apakah versi baru mengubah bentuk data? Kalau ada kolom yang dihapus atau berganti arti, versi lama bisa jatuh saat membacanya. Daftar perubahan diperiksa. Tidak ada. Aman.',
          'Di kepalamu, mundur itu menekan satu tombol. Kenyataannya, rekanmu harus mencari perintah di catatan tahun lalu, mencocokkan nama versi, dan memastikan paketnya belum terhapus. Pukul 17.13 versi lama berjalan lagi.',
          'Belum ada yang bersorak. Kamu menelepon petugas di gedung yang antreannya paling panjang dan meminta satu mobil mencoba sendiri tanpa dibukakan. Beberapa detik hening, lalu bunyi motor palang. “Naik, Mas.”',
          'Pukul 17.25 kelima gedung normal. Penyebabnya masih belum diketahui siapa pun, dan orang-orang sudah bisa pulang.') },
      { id: 'angka', title: 'Biangnya angka 15', body:
        p('Pukul 17.40, tanpa ada yang menunggu di telepon, penyebabnya ketemu dalam lima belas menit yang tenang. Ada pengaturan bernama masa keluar, yaitu berapa lama orang boleh berjalan dari tempat membayar ke gerbang. Isinya 15. Kode lama membacanya sebagai menit, kode baru membacanya sebagai detik.',
          'Lima belas detik untuk turun dari lift, menyalakan mobil, dan sampai di palang. “Ganti jadi 900, beres,” kata rekanmu, tangannya sudah di atas papan ketik.',
          'Kamu bertanya, “Versi mana yang sedang jalan sekarang?” Ia berhenti. Yang berjalan adalah kode lama, dan bagi kode lama 900 berarti lima belas jam. Perbaikan yang benar untuk versi baru akan menjadi kesalahan baru di versi yang sedang dipakai.') +
        fig('Pertanyaan yang memisahkan dua jalan', 'Pada 17.05 jawabannya “belum”. Pada 17.40 jawabannya sudah berubah.',
          row(ask('Penyebabnya sudah terbukti?'), arr('belum'), node('Mundur', 'Kalau versi lama sehat dan datanya masih terbaca', true)),
          row(ask('Perbaikannya kecil dan sempat diuji?'), arr('ya'), node('Perbaiki maju', 'Dengan pengaturan yang cocok'))) +
        p('Mundur juga punya harga. Halaman struk yang tidak bersalah ikut hilang dan harus dinaikkan lagi pekan berikutnya. Harga itu jauh lebih kecil daripada dua puluh menit yang lewat sebelum keputusannya diambil.') },
      { id: 'latih', title: 'Tujuh menit untuk mengingat', body:
        p('Dari keputusan sampai versi lama berjalan, hampir semua waktunya terpakai untuk mencari catatan. Pekerjaan itu bisa dilakukan pada hari tanpa antrean. Maka gagasan terakhir berisi latihan: kembalikan satu versi di server uji sambil melihat jam, dari petunjuk tertulis, oleh orang yang belum pernah mencobanya.',
          'Ada pula satu pertanyaan yang ditambahkan sebelum setiap rilis: kalau ini gagal, bagaimana cara kembalinya? Kalau jawabannya “tidak bisa”, rilisnya dipecah dulu.') +
        vs('Sore yang sama, dengan persiapan', 'Yang terjadi', 'Yang mungkin terjadi',
          ['Tiga orang membaca kode', 'Satu orang tetap menghadap ke luar'],
          ['“Hampir ketemu” dua kali', 'Alarm sepuluh menit, lalu putuskan'],
          ['Hitungan baru pukul 17.02', 'Papan diperbarui tiap sepuluh menit'],
          ['Perintah dicari di catatan lama', 'Perintah disalin dari satu halaman'],
          ['Pulih pukul 17.25', 'Pulih sebelum jalan raya macet']) },
      { id: 'batas', title: 'Ini tidak berlaku untuk semua gangguan', body:
        p('Memulihkan dulu masuk akal ketika ada orang yang tertahan dan ada keadaan sehat untuk dituju. Kalau layanan pihak lain yang mati, mundur versi tidak menolong. Kalau data telanjur rusak, menghentikan kerusakannya lebih mendesak daripada menghidupkan layanan. Kalau alatnya hanya dipakai olehmu sendiri, cari saja penyebabnya dengan santai sambil jalan.',
          'Memulihkan dulu juga tidak berarti penyebabnya boleh dilupakan. Versi yang rusak masih tersimpan, catatannya masih ada, dan suatu saat ia harus naik lagi dalam keadaan sembuh. Pencarian hanya dipindahkan ke waktu ketika tidak ada yang membunyikan klakson.') },
      { id: 'mulai', title: 'Dari mana kamu ingin masuk?', body:
        ul('Tanganmu membuka editor sebelum kamu duduk? Mulai dari refleks membuka kode.',
          'Sering berkata “sebentar lagi”? Baca tentang rasa hampir ketemu dan batas waktunya.',
          'Sulit meyakinkan orang bahwa ini mendesak? Pergi ke cara mengubah menit menjadi orang.',
          'Belum pernah mengembalikan versi? Baca perjalanan satu rollback dari awal sampai terbukti pulih.',
          'Timmu selalu berdebat soal jalan keluar? Ambil tiga pertanyaan mundur atau maju.',
          'Hari ini tidak ada gangguan? Bagus, langsung ke latihan.') +
        p('Kalau hanya satu kalimat yang kamu bawa dari sini, bawalah pertanyaan yang kamu tulis di papan itu. Mencari penyebab bisa menunggu sampai pintu keluar kosong.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w19-penutup-kartu-memulihkan-layanan',
    title: 'Satu Halaman untuk Memulihkan Layanan',
    excerpt: 'Rangkuman tentang batas waktu mencari, cara menghitung dampak, memilih antara mundur dan memperbaiki, serta latihan rollback, lengkap dengan daftar centang.',
    tags: ['Refleksi', 'Rollback'],
    lead: 'Simpan halaman ini di tempat yang mudah dibuka dari HP. Bagian atasnya untuk dibaca saat ada gangguan, bagian bawahnya untuk hari ketika semuanya baik-baik saja.',
    sections: [
      { id: 'inti', title: 'Tiga keputusan yang mengubah sore itu', body:
        ol(b('Membatasi waktu mencari.') + ' “Hampir ketemu” menggambarkan perasaan. Alarm sepuluh menit memberi semua orang alasan yang adil untuk berhenti dan memilih lagi.',
          b('Mundur ketika sebabnya belum terbukti.') + ' Versi yang tadi pagi sehat adalah satu-satunya keadaan yang sungguh kamu kenal. Periksa datanya, lalu kembali ke sana.',
          b('Menyiapkan jalannya sebelum dibutuhkan.') + ' Perintah yang pernah dicoba orang lain dari petunjuk tertulis akan bekerja lebih cepat daripada ingatan terbaik di tim.') },
      { id: 'saat', title: 'Dibaca saat ada gangguan', body:
        p('Bacakan dari atas. Berhenti di baris pertama yang jawabannya belum ada, dan cari jawaban itu dulu.') +
        table(['Tanyakan', 'Lalu'],
          ['Apa yang berubah beberapa jam terakhir?', 'Tulis bersama jamnya'],
          ['Berapa orang yang tertahan sekarang?', 'Tulis di papan, ulangi tiap sepuluh menit'],
          ['Jalan darurat sanggup sampai kapan?', 'Itu tenggat kalian'],
          ['Penyebabnya sudah terbukti?', 'Belum: siapkan mundur'],
          ['Versi lama bisa membaca data sekarang?', 'Tidak: matikan fiturnya atau perbaiki maju'],
          ['Sudah ada pengguna yang berhasil sendiri?', 'Baru setelah itu sebut pulih']) +
        p('Kalau jawabannya campur, pilih langkah yang paling mudah dibatalkan. Kamu akan tetap bisa berubah pikiran sepuluh menit kemudian.') },
      { id: 'susunan', title: 'Kenapa urutannya seperti ini', body:
        p('Keenam gagasan itu saling menopang. Baris paling bawah dikerjakan paling awal, jauh sebelum ada yang rusak.') +
        stack('Yang menyangga satu pemulihan', 'Dibaca dari bawah: latihan membuat keputusan jadi ringan, keputusan membuat orang cepat tertolong.',
          { name: 'Orang tertolong', does: 'satu pengguna berhasil dengan cara biasa', without: 'kamu hanya punya layar hijau' },
          { name: 'Pilihan jalan', does: 'mundur atau perbaiki maju, dengan patokan', without: 'yang menang adalah suara paling keras' },
          { name: 'Hitungan dampak', does: 'menit diterjemahkan menjadi orang', without: 'mencari terasa gratis' },
          { name: 'Batas waktu', does: 'pencarian punya ujung', without: '“sebentar” tidak pernah selesai' },
          { name: 'Latihan', does: 'perintahnya dikenal lebih dari satu orang', without: 'semua lapisan di atasnya menunggu satu nama' }) },
      { id: 'keliru', title: 'Yang sering salah ditangkap', body:
        vs('Dua cara membaca gagasan yang sama', 'Bukan ini maksudnya', 'Ini maksudnya',
          ['Penyebab tidak perlu dicari', 'Dicari setelah orang tertolong'],
          ['Selalu mundur', 'Mundur kalau gangguannya datang bersama rilis'],
          ['Yang memperbaiki maju itu ceroboh', 'Boleh, kalau terbukti dan sempat diuji'],
          ['Mundur berarti rilisnya jelek', 'Jalan pulangnya disiapkan dengan baik']) +
        p('Baris kedua layak diulang karena paling sering dilanggar oleh tim yang baru belajar rollback. Alat yang baru dikuasai terasa cocok untuk segala hal. Sebelum mundur, pastikan jam rilis dan jam gangguannya memang berdekatan.') },
      { id: 'tanya', title: 'Tiga pertanyaan untuk gangguan terakhirmu', body:
        p('Ingat satu kejadian nyata, sebesar apa pun. Jawab singkat saja.') +
        ul(b('Berapa lama jarak antara “kita bisa mundur” dan “ayo mundur”?') + ' Jarak yang panjang biasanya diisi oleh gengsi atau oleh ketakutan memperburuk keadaan. Yang pertama perlu dibicarakan, yang kedua perlu dilatih.',
          b('Siapa yang tahu jumlah orang yang tertahan?') + ' Kalau tidak ada, keputusanmu waktu itu diambil dengan mata setengah tertutup.',
          b('Apa bukti bahwa layanannya sudah pulih?') + ' Kalau buktinya “tidak ada yang protes lagi”, tambahkan satu percobaan nyata ke daftarmu.') +
        p('Kalau tidak ada kejadian yang bisa kamu ingat, pakai rilis terakhirmu dan bayangkan ia gagal sepuluh menit setelah naik. Jawaban yang muncul biasanya sama jujurnya, dan jauh lebih murah.') },
      { id: 'siap', title: 'Dibaca saat hari tenang', body:
        p('Centang yang sudah ada. Yang kosong tidak perlu dikerjakan sekaligus.') +
        checks('Kesiapan mundur',
          'Versi terakhir yang sehat ditandai setiap habis rilis.',
          'Perintah mundur tertulis dan bisa dibuka dari HP.',
          'Dua orang memiliki aksesnya.',
          'Orang yang belum pernah melakukannya sudah mencoba dari catatan.',
          'Lama mundur pernah diukur, lengkap dengan tanggalnya.',
          'Setiap rencana rilis menjawab “bagaimana cara kembalinya?”',
          'Ada nomor satu petugas yang bisa diminta mencoba.') +
        p('Kalau semuanya masih kosong, mulai dari baris kedua. Menulis perintah yang sudah kamu tahu hanya butuh beberapa menit, dan baris-baris lain menjadi lebih mudah setelahnya.') },
      { id: 'lanjut', title: 'Yang masih tertinggal', body:
        p('Selama kalian memulihkan, ada orang-orang yang menunggu tanpa tahu apa yang terjadi: pengunjung di dalam mobil, petugas di pos, rekan yang membalas pesan. Memulihkan dengan cepat tidak otomatis membuat mereka tahu. Memberi kabar adalah keterampilan tersendiri, dan bisa dimulai jauh sebelum kamu punya jawaban.',
          'Untuk hari ini, cukup satu hal. Buka catatan timmu dan cari cara mengembalikan versi. Kalau ketemu dalam satu menit, sematkan. Kalau tidak ketemu, kamu baru saja tahu apa yang harus ditulis.') },
    ],
  },
];
