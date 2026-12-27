import { p, ul, ol, b, c, quote, table, vs, checks, story, chat, quad, dots, receipt, fig, row, node, arr, cycle } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w32-07-tim-makin-lambat',
    title: '“Tim Ini Makin Lambat”: Dugaan Pertama Sering Keliru',
    excerpt: 'Saat tim terasa melambat, orang hampir selalu jadi tersangka pertama. Ada satu perbandingan sederhana yang bisa memindahkan pemeriksaan ke tempat yang tepat.',
    tags: ['Tim', 'Utang teknis'],
    lead: 'Kalimat itu biasanya keluar di akhir rapat, dengan nada lelah. “Dulu minta apa-apa besoknya jadi.” Ruangan hening, sebab semua orang merasakan hal yang sama dan tidak ada yang tahu sebabnya.',
    sections: [
      { id: 'tersangka', title: 'Tersangka pertama selalu manusia', body:
        p('Begitu kata “lambat” terucap, kepala kita mencari pelaku. Anggota baru yang belum lancar. Rapat yang terlalu banyak. Ponsel di atas meja. Atau diri sendiri, yang jangan-jangan mulai malas.',
          'Dugaan itu muncul karena manusia terlihat, sedangkan susunan kode tidak. Kamu bisa melihat rekanmu menatap layar selama dua jam. Kamu tidak bisa melihat bahwa ia sedang menelusuri delapan berkas untuk menambah satu pilihan di sebuah menu. Dari luar, keduanya tampak seperti orang yang bekerja pelan.') },
      { id: 'obat', title: 'Obat yang biasa dicoba', body:
        p('Resep berikutnya mudah ditebak: rapat dipangkas, daftar tugas dirinci, orang diminta lebih fokus. Semuanya masuk akal dan sebagian memang baik untuk tim mana pun. Coba lakukan dua minggu, lalu lihat hasilnya dengan jujur.') +
        vs('Dua minggu bekerja lebih keras', 'Yang berubah', 'Yang tetap',
          ['Orang pulang lebih malam', 'Tiket kecil tetap dua atau tiga hari'],
          ['Rapat berkurang separuh', 'Jumlah berkas yang dibuka per tiket sama'],
          ['Daftar tugas lebih rinci', 'Kejutan “ternyata di sini juga” masih datang']) +
        p('Kalau hasilnya seperti itu, kamu baru saja mendapat informasi penting dengan harga mahal. Usaha ditambah, kecepatan tidak bergerak. Berarti yang membatasi kecepatan ada di tempat lain.') },
      { id: 'pembanding', title: 'Orang yang sama, dua tempat', body:
        p('Ada pembanding yang jauh lebih murah daripada dua minggu lembur. Cari orang yang sama mengerjakan hal yang setara di dua tempat berbeda.',
          'Misalnya, rekan baru yang di proyek latihannya membuat halaman pencarian dalam satu sore. Di aplikasi tim, menambah satu pilihan pada halaman serupa menghabiskan empat hari. Kemampuannya tidak menguap dalam perjalanan ke kantor. Yang berbeda adalah tempat ia bekerja.',
          'Pembanding ini perlu dipakai hati-hati. Proyek latihan tidak punya pengguna sungguhan, data lama, atau pemeriksaan rekan. Ia memang seharusnya lebih cepat. Yang perlu kamu tanyakan adalah berapa bagian dari selisih itu yang membeli sesuatu yang berharga, seperti keamanan data pelanggan, dan berapa bagian yang habis percuma untuk mencari jalan.') },
      { id: 'jalan', title: 'Tiga penyebab yang mudah tertukar', body:
        p('Sebelum memutuskan, bedakan dulu tiga keadaan yang gejalanya mirip:') +
        table(['Keadaan', 'Cirinya', 'Yang menolong'],
          ['Pekerjaannya memang lebih besar', 'Tiketnya lebih rumit daripada tahun lalu', 'Sesuaikan harapan, pecah pekerjaannya'],
          ['Prosesnya bertambah', 'Lama menunggu persetujuan atau pengujian', 'Tinjau ulang langkah yang tidak lagi perlu'],
          ['Kodenya sulit dilewati', 'Tiket kecil menyentuh banyak berkas dan sering merusak hal lain', 'Rapikan tempat yang berulang muncul']) +
        p('Sering kali ketiganya bercampur. Tujuanmu menemukan yang paling besar lebih dulu, supaya tenaga perbaikan tidak salah alamat.') },
      { id: 'rapat', title: 'Yang bisa diucapkan di rapat itu', body:
        p('Membantah “kami tidak lambat” akan sia-sia, karena perasaan itu benar. Mengiyakan sambil berjanji bekerja lebih keras juga berbahaya, sebab kamu mengakui penyebab yang belum diperiksa. Ada jalan tengah:') +
        quote('“Aku juga merasakannya. Aku belum tahu sebabnya, dan aku tidak mau menebak. Beri aku waktu sampai Jumat depan. Aku ambil beberapa tiket kecil dan kulihat waktunya habis di mana.”') +
        p('Kalimat itu mengakui masalahnya, menahan tuduhan, dan menjanjikan sesuatu yang bisa ditepati. Orang yang bertanya pun biasanya lega, karena akhirnya ada yang mau melihat.') },
      { id: 'jumat', title: 'Yang kamu lakukan sampai Jumat', body:
        p('Janji untuk melihat harus diisi dengan pekerjaan yang ringan, sebab tiketmu yang lain tetap berjalan. Pilih tiga tiket kecil yang baru selesai. Untuk masing-masing, tulis perkiraan awal, lama sebenarnya, dan berkas apa saja yang berubah. Lalu tanyakan satu hal kepada pengerjanya: di mana kamu paling lama berhenti?',
          'Tiga tiket tidak membuktikan apa pun, dan kamu tidak perlu berpura-pura sebaliknya. Yang kamu cari adalah arah. Kalau ketiganya macet karena menunggu persetujuan, pembicaraan Jumat depan akan membahas persetujuan. Kalau ketiganya menyebut berkas yang sama, kamu punya alasan untuk mengumpulkan contoh lebih banyak.',
          'Bawa hasilnya apa adanya, termasuk kalau ternyata tidak ada pola. “Aku sudah melihat tiga tiket dan sebabnya berbeda-beda” tetap lebih berguna daripada kembali menebak bersama-sama.') },
      { id: 'adil', title: 'Kalau ternyata memang orangnya', body:
        p('Kemungkinan itu tetap ada. Seseorang bisa sedang sakit, kelelahan, salah ditempatkan, atau belum mendapat bimbingan. Memeriksa jalannya lebih dulu tidak menghapus kemungkinan ini. Ia membuat pembicaraan berikutnya lebih adil, karena kamu tidak menegur seseorang atas kemacetan yang dialami semua orang.',
          'Petunjuk kasarnya: kalau satu orang lambat di semua tempat sementara yang lain lancar, bicaralah dengan orang itu secara pribadi. Kalau semua orang lambat di tempat yang sama, periksa tempatnya.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w32-08-dua-minggu-lebih-rajin',
    title: 'Sudah Dua Minggu Lebih Rajin, Tiketnya Tetap Macet',
    excerpt: 'Rapat dipangkas, ponsel disimpan, semua pulang malam, dan papan tugas nyaris tidak bergerak. Begini membaca momen itu tanpa menambah tekanan.',
    tags: ['Tim', 'Kebiasaan kerja'],
    lead: 'Kamu membuka papan tugas di Jumat sore, siap merayakan. Kolom “Selesai” ternyata hampir sama dengan dua minggu lalu. Orang-orang di belakangmu sudah mulai menguap.',
    sections: [
      { id: 'papan', title: 'Momen di depan papan', body:
        p('Momen ini punya rasa yang khas: bingung bercampur sedikit malu. Semua anjuran sudah dijalankan. Orang-orang benar-benar berusaha. Kalau kerja keras tidak menghasilkan apa-apa, lalu apa lagi yang tersisa?',
          'Di titik ini ada godaan berbahaya, yaitu menaikkan dosis. Rapat dipangkas lagi, jam kerja ditambah lagi, laporan harian diminta lebih sering. Sebelum itu, berhentilah sebentar dan baca apa yang ditunjukkan papan tersebut.') },
      { id: 'arti', title: 'Yang sedang dikatakan papan itu', body:
        p('Kamu baru saja menjalankan percobaan, meskipun tidak berniat begitu. Satu hal dinaikkan, yakni usaha, dan hasilnya tidak ikut naik. Dalam percobaan mana pun, itu tanda bahwa kamu memutar kenop yang salah.',
          'Bayangkan dapur katering yang antrean piringnya menumpuk di satu wastafel. Juru masak boleh memotong bawang dua kali lebih cepat. Nasi kotak tetap keluar dengan kecepatan wastafel itu.') +
        fig('Usaha masuk, macet di tengah', 'Mempercepat kotak pertama hanya memperpanjang antrean di kotak kedua.',
          row(node('Orang bekerja', 'Lebih keras dari biasanya'), arr(), node('Satu tempat sempit', 'Semua tiket lewat sini', true), arr(), node('Selesai', 'Jumlahnya sama'))) },
      { id: 'tanda', title: 'Tanda awal yang bisa kamu lihat lebih cepat', body:
        p('Kamu tidak perlu menunggu dua minggu untuk tahu. Tanda-tanda ini biasanya muncul di hari ketiga atau keempat:') +
        ul('Beberapa tiket berhenti di status “dikerjakan” dan alasannya terdengar mirip.',
          'Dua orang mengubah berkas yang sama dan saling menunggu.',
          'Laporan pagi berisi kalimat “tinggal sedikit lagi” dari orang yang sama, tiga hari berturut-turut.',
          'Orang yang paling cakap paling sering dimintai tolong, dan pekerjaannya sendiri ikut tertunda.') +
        p('Tidak satu pun tanda itu berbicara tentang kemalasan. Semuanya berbicara tentang tempat.') },
      { id: 'sepuluh', title: 'Sepuluh menit di depan papan', body:
        story('Dari kecewa ke petunjuk', 'Kerjakan sendirian atau berdua. Jangan jadikan rapat.',
          { at: 'Menit 0–3', title: 'Ambil tiga tiket kecil', text: 'Pilih yang seharusnya sehari, tetapi memakan dua hari atau lebih.' },
          { at: 'Menit 3–7', title: 'Tanya satu hal', text: '“Bagian mana yang paling lama?” Tanyakan ke pengerjanya, tanpa “kenapa”.' },
          { at: 'Menit 7–9', title: 'Tulis nama tempatnya', text: 'Nama berkas, layar, atau orang yang ditunggu.', tag: 'intinya' },
          { at: 'Menit 10', title: 'Bandingkan', text: 'Kalau dua dari tiga menyebut tempat yang sama, kamu punya petunjuk pertama.', mood: 'up' }) +
        p('Pilihan kata di menit ketiga berpengaruh besar. “Kenapa lama?” meminta pembelaan. “Bagian mana yang paling lama?” meminta cerita, dan orang yang lelah pun masih mau bercerita.') },
      { id: 'cabut', title: 'Cabut obat yang tidak bekerja', body:
        p('Kalau usaha tambahan tidak menghasilkan, hentikan dengan terbuka. Membiarkannya berjalan karena sungkan akan menguras orang dan mengaburkan petunjuk yang baru kamu dapat.') +
        chat('Pesan Jumat sore', 'Mengakui percobaan gagal jauh lebih murah daripada meneruskannya.',
          { who: 'Kamu', text: 'Dua minggu terakhir kita semua kerja lebih keras dan tiket kecil tetap lama. Jadi masalahnya kelihatannya bukan di usaha kita. Mulai Senin jam kerja normal lagi.', me: true },
          { who: 'Kamu', text: 'Dari tiga tiket yang kulihat, dua macet di bagian yang sama. Senin aku mau telusuri bagian itu.', me: true },
          { who: 'Rekan', text: 'Bagian perhitungan jadwal ya? Pasti itu.' }) +
        p('Balasan semacam itu sering datang. Orang yang bekerja di sana setiap hari biasanya sudah tahu tempatnya. Mereka hanya belum pernah ditanya dengan cara yang tidak menuduh.') },
      { id: 'senin', title: 'Senin pagi, dengan tenaga yang kembali', body:
        p('Menghentikan lembur saja akan terasa seperti menyerah kalau tidak ada penggantinya. Siapkan satu langkah kecil untuk hari Senin: dua orang duduk bersama dan menelusuri satu tiket macet dari awal, sambil menulis setiap tempat yang harus dibuka. Batasi satu jam.',
          'Hasilnya berupa daftar pendek. Misalnya, untuk mengubah jam buka cabang ternyata perlu menyentuh jadwal, pengingat, tampilan peta, dan satu berkas pengaturan yang tidak ada hubungannya. Bacakan daftar itu di laporan pagi, tanpa usulan apa pun dulu.',
          'Reaksi yang muncul biasanya berupa tawa getir dari orang-orang yang sudah hafal. Itu pertanda baik. Untuk pertama kalinya dalam dua minggu, tim membicarakan benda yang sama dan tidak ada seorang pun yang sedang dituduh.') },
      { id: 'simpan', title: 'Yang tetap dipertahankan', body:
        p('Tidak semua dari dua minggu itu sia-sia. Rapat yang ternyata tidak dirindukan siapa pun boleh hilang selamanya. Daftar tugas yang lebih rinci mungkin membantu orang baru. Simpan yang membuat hari kerja lebih enak, lepaskan yang hanya menambah lelah.',
          'Ada pula keadaan ketika waktu dua minggu terlalu singkat untuk menilai, misalnya karena separuh tim baru kembali dari cuti panjang atau ada rilis besar di tengahnya. Kalau begitu, jangan buru-buru menyimpulkan apa pun. Pemeriksaan tiga tiket tadi tetap boleh dilakukan, karena harganya hanya sepuluh menit.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w32-09-periksa-jalan-sebelum-pelari',
    title: 'Periksa Jalannya Sebelum Menegur Pelarinya',
    excerpt: 'Kecepatan kerja adalah hasil pertemuan orang dan tempat. Saat orang yang sama cepat di satu proyek dan lambat di proyek lain, tempatlah yang perlu dilihat.',
    tags: ['Utang teknis', 'Kepemimpinan'],
    lead: 'Kurir yang sama mengantar dua puluh paket di perumahan tertata dan delapan paket di gang tanpa nomor rumah. Menyuruhnya mengebut di gang tidak akan menghasilkan dua puluh.',
    sections: [
      { id: 'prinsip', title: 'Kecepatan milik berdua', body:
        p('Kita terbiasa menempelkan kecepatan pada orang: si A cepat, si B lambat. Padahal kecepatan selalu lahir dari orang ' + b('dan') + ' tempat ia bekerja. Kurir tadi tidak berubah menjadi malas ketika masuk gang. Setiap paketnya menuntut lebih banyak berhenti, bertanya, dan berbalik arah.',
          'Pekerjaan perangkat lunak persis seperti itu. Mengetik perubahan biasanya cepat di mana pun. Yang membedakan satu proyek dengan proyek lain adalah banyaknya berhenti di antara ketikan.') },
      { id: 'berhenti', title: 'Tiga jenis berhenti', body:
        p('Kalau kamu duduk di samping seseorang yang “lambat” selama satu jam, yang terlihat umumnya campuran dari tiga hal ini:') +
        ol(b('Mencari.') + ' Berkas mana yang mengatur ini? Ada berapa tempat? Kenapa ada dua fungsi dengan nama hampir sama?',
          b('Memeriksa ulang.') + ' Kalau baris ini diubah, apa lagi yang ikut? Tidak ada tes, jadi harus dicoba dengan tangan.',
          b('Bertanya.') + ' Hanya satu orang yang tahu alasan aturan itu, dan ia sedang rapat.') +
        dots('Terasa di mana', 'Perbandingan dalam titik untuk satu perubahan kecil, sebagai gambaran.',
          ['Mengetik di proyek rapi', 3, 'Sebagian besar waktu terpakai untuk hal yang diminta.'],
          ['Berhenti di proyek rapi', 1, 'Tempatnya jelas, hasilnya cepat terlihat.'],
          ['Mengetik di proyek kusut', 1, 'Perubahannya sendiri kecil.'],
          ['Berhenti di proyek kusut', 5, 'Mencari, memeriksa, bertanya, lalu mencari lagi.']) +
        p('Menyuruh orang bekerja lebih cepat hanya memengaruhi baris mengetik. Bagian terbesarnya tidak tersentuh.') },
      { id: 'tekan', title: 'Kenapa menekan pelari malah memperburuk', body:
        p('Tekanan punya efek samping yang jarang diperhitungkan. Orang yang dikejar waktu di tempat sulit akan memilih jalan pintas: menyalin kode yang sudah bekerja, melewati pemeriksaan, atau menambal di permukaan. Hari itu ia terlihat cepat. Tempatnya menjadi sedikit lebih sulit untuk semua orang sesudahnya.') +
        cycle('Lingkaran yang memakan dirinya', 'Setiap putaran membuat putaran berikutnya lebih berat.', 'Tekanan',
          ['Dikejar', 'Tim diminta lebih cepat.'],
          ['Jalan pintas', 'Kode disalin, tes dilewati.'],
          ['Makin kusut', 'Perubahan berikutnya lebih lama.'],
          ['Terlihat lambat', 'Tekanan ditambah lagi.']) +
        p('Memutus lingkaran itu paling mudah di langkah ketiga, dengan membuat satu bagian jalan lebih mudah dilewati.') },
      { id: 'lain', title: 'Contoh dari loket puskesmas', body:
        p('Di loket pendaftaran, seorang petugas melayani jauh lebih sedikit pasien daripada rekannya di loket sebelah. Sebelum menegurnya, seseorang memperhatikan bahwa loketnya khusus pasien rujukan. Setiap pasien membawa surat yang datanya harus diketik ulang ke dua sistem berbeda.',
          'Tukar petugasnya, dan angkanya akan ikut tertukar. Percobaan pikiran ini berguna untuk hampir semua kasus: ' + b('kalau orang tercepat di tim dipindah ke sana, apakah ia tetap cepat?') + ' Bila jawabanmu “ia juga akan kesulitan”, kamu sudah tahu apa yang perlu diperbaiki.') },
      { id: 'pakai', title: 'Cara memeriksa jalannya', body:
        p('Kamu tidak butuh alat khusus. Ambil satu perubahan kecil dan hitung hal-hal yang dilewati:') +
        table(['Yang dihitung', 'Pertanyaannya'],
          ['Berkas yang dibuka', 'Berapa banyak yang hanya dibuka untuk mencari?'],
          ['Hal yang diperiksa dengan tangan', 'Berapa yang seharusnya bisa diperiksa mesin?'],
          ['Orang yang ditanya', 'Apakah jawabannya tertulis di suatu tempat?'],
          ['Perbaikan susulan', 'Apa yang rusak di luar bagian yang diubah?']) +
        p('Lakukan bersama pengerjanya, dan katakan terus terang bahwa yang sedang diperiksa adalah kodenya. Orang yang merasa diawasi akan menyembunyikan kesulitannya, dan kamu kehilangan data terbaik.') },
      { id: 'ubah-jalan', title: 'Memperbaiki jalan tanpa proyek besar', body:
        p('Kata “memperbaiki jalan” terdengar seperti menutup jalan raya selama tiga bulan. Biasanya tidak perlu sejauh itu. Setiap jenis berhenti punya perbaikan kecil yang bisa diselipkan di tengah pekerjaan biasa.',
          'Kalau orang banyak mencari, satu halaman peta sudah menolong: urusan ini diatur di berkas itu. Kalau orang banyak memeriksa dengan tangan, satu tes untuk kasus yang paling sering dipakai akan menghemat waktu di setiap tiket berikutnya. Kalau orang banyak bertanya kepada satu orang, tulis tiga pertanyaan yang paling sering ia terima beserta jawabannya.',
          'Di gang tanpa nomor rumah tadi, kurir tidak menunggu pelebaran jalan. Cukup ada yang menempelkan nomor di setiap pagar. Besoknya semua kurir lebih cepat, termasuk yang baru pertama kali datang.') },
      { id: 'batas', title: 'Di mana perumpamaan ini berhenti', body:
        p('Jalan yang buruk tidak menjelaskan segalanya. Keterampilan memang berbeda antar orang. Pendatang baru butuh waktu mengenal tempatnya, bahkan di proyek yang rapi. Seseorang juga bisa sedang memikul masalah pribadi yang tidak ada hubungannya dengan kode.',
          'Karena itu urutannya yang penting. Periksa jalan dulu, sebab pemeriksaannya murah dan perbaikannya menolong semua orang. Kalau jalannya ternyata mulus dan satu orang masih kesulitan, barulah bicara tentang kebutuhan orang itu, dengan nada menolong.',
          'Ada juga jalan yang sengaja dibuat pelan. Pemeriksaan ganda pada transfer dana memang memperlambat, dan memang harus begitu. Berhenti yang melindungi orang tidak perlu dihapus.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w32-10-tambah-orang-biar-cepat',
    title: 'Mitos: Kalau Lambat, Tambah Orang Saja',
    excerpt: 'Orang tambahan menolong saat pekerjaan bisa dibagi. Kalau semua tiket harus lewat berkas kusut yang sama, mereka hanya memperpanjang antreannya.',
    tags: ['Tim', 'Perencanaan'],
    lead: 'Tiga orang mengecat tembok lebih cepat daripada satu orang. Tiga orang memperbaiki satu keran yang sama akan saling menyikut. Sebelum membuka lowongan, cari tahu dulu kamu punya tembok atau keran.',
    sections: [
      { id: 'terasa', title: 'Hitungan yang terdengar masuk akal', body:
        p('Empat orang menyelesaikan delapan tiket sepekan, jadi enam orang menyelesaikan dua belas. Hitungan ini bersih, mudah dijelaskan ke atasan, dan sering benar di pekerjaan lain. Kasir kedua memang memendekkan antrean toko.',
          'Menambah orang juga terasa seperti tindakan nyata. Ada lowongan, ada wawancara, ada wajah baru. Merapikan kode sulit dipamerkan. Tidak heran pilihan pertama yang muncul adalah menambah orang.') },
      { id: 'antre', title: 'Apa yang terjadi di berkas yang sama', body:
        p('Pertimbangkan aplikasi kursus online yang seluruh aturan harganya ada di satu berkas panjang. Diskon, paket, voucher, dan harga khusus sekolah semuanya di sana. Hampir setiap tiket menyentuhnya.',
          'Dua orang baru datang. Sekarang empat orang mengubah berkas itu dalam pekan yang sama. Perubahan mereka bertabrakan saat digabungkan. Diskon yang benar di komputer satu orang menjadi salah setelah digabung dengan paket milik yang lain. Setiap orang menunggu orang lain selesai dulu.') +
        fig('Lebih banyak orang, satu pintu', 'Antreannya memanjang, pintunya tetap satu.',
          row(node('Tiket diskon'), node('Tiket paket'), node('Tiket voucher'), node('Tiket sekolah')),
          row(arr('semua lewat'), node('Berkas harga', 'Satu tempat, satu per satu', true))) },
      { id: 'ajar', title: 'Tagihan yang datang lebih dulu', body:
        p('Orang baru perlu belajar, dan di proyek kusut pelajarannya panjang: fungsi mana yang jangan disentuh, kenapa ada dua kolom harga, siapa yang tahu soal sekolah. Yang mengajarkan semua itu adalah anggota lama, yang justru paling sibuk.') +
        receipt('Pekan-pekan pertama dua orang baru', 'Rincian contoh. Baris paling bawah baru datang belakangan.', 'lebih lambat dulu, mungkin cepat nanti',
          ['Anggota lama menjelaskan aturan harga', 'beberapa hari'],
          ['Anggota lama memeriksa perubahan mereka', 'setiap hari'],
          ['Perubahan yang bertabrakan', 'beberapa jam per pekan'],
          ['Orang yang perlu dikabari bertambah', 'terus-menerus'],
          ['Tiket tambahan yang selesai', 'setelah mereka lancar']) +
        p('Fred Brooks menuliskan pengamatan ini dalam buku ' + b('The Mythical Man-Month') + ' pada 1975: menambah orang ke proyek perangkat lunak yang sudah terlambat membuatnya makin terlambat. Ia sendiri menyebutnya penyederhanaan, tetapi peringatannya masih berguna.') },
      { id: 'ganti', title: 'Pertanyaan yang diajukan lebih dulu', body:
        p('Gantilah “butuh berapa orang?” dengan ' + b('“di mana tiket kita mengantre?”') + '. Jawabannya menentukan apa yang masuk akal dilakukan.') +
        quad('Banyak pekerjaan atau sempit jalannya?', 'Kotak yang disorot adalah tempat orang tambahan paling cepat terasa gunanya.',
          ['Tiket saling berebut tempat', 'Tiket bisa dikerjakan terpisah'], ['Pekerjaan menumpuk', 'Pekerjaan biasa saja'],
          [['Rapikan dulu', 'Buka pintunya, baru tambah orang'], ['Tambah orang', 'Setiap orang punya bagiannya'], ['Rapikan pelan-pelan', 'Sambil mengerjakan tiket biasa'], ['Biarkan', 'Tim sudah cukup']], 1) +
        p('Memeriksanya mudah. Ambil lima tiket yang sedang berjalan dan tulis berkas utama yang disentuh masing-masing. Kalau empat dari lima menyebut berkas yang sama, orang keenam akan berdiri di belakang mereka.') },
      { id: 'benar', title: 'Kapan menambah orang memang tepat', body:
        p('Mitos ini punya sisi yang benar, dan cukup luas:') +
        ul('Pekerjaannya banyak dan terpisah, misalnya membuat aplikasi untuk platform baru sementara tim lama merawat yang sudah ada.',
          'Tim kekurangan keahlian tertentu, seperti keamanan atau desain, sehingga semua orang mengerjakannya sambil belajar.',
          'Satu orang memegang terlalu banyak pengetahuan. Orang kedua di sana mengurangi risiko, walaupun belum menambah kecepatan.',
          'Kamu menambah jauh sebelum tenggat, dengan waktu cukup untuk belajar.') +
        p('Pada alasan ketiga, sebutkan tujuannya dengan jujur sejak awal. Kalau atasan mengira orang baru akan mempercepat rilis bulan depan, ia akan kecewa pada hal yang sebenarnya berjalan baik.') },
      { id: 'atasan', title: 'Kalau orang tambahannya sudah diputuskan', body:
        p('Sering kali keputusan itu turun dari atas dan kamu tinggal menerimanya. Kamu masih bisa mengatur apa yang mereka kerjakan lebih dulu. Hindari melempar orang baru ke antrean yang paling ramai, meskipun di sanalah tiket paling banyak menunggu.',
          'Beri mereka bagian yang bisa dikerjakan tanpa berebut, seperti halaman bantuan, laporan yang berdiri sendiri, atau tes untuk aturan yang selama ini diperiksa dengan tangan. Pekerjaan terakhir itu punya manfaat ganda. Orang baru mempelajari aturan sambil menuliskannya, dan anggota lama mendapat pagar pengaman yang belum pernah mereka punya.',
          'Sampaikan juga harapan yang wajar kepada atasan: sebulan pertama kecepatannya mungkin turun sedikit. Mendengarnya di awal jauh lebih enak daripada menemukannya sendiri di laporan bulanan.') },
      { id: 'dua', title: 'Lakukan berurutan', body:
        p('Kalau kamu memang butuh orang dan jalannya sempit, kerjakan berurutan. Pecah berkas harga tadi menjadi beberapa bagian yang bisa diubah terpisah. Tulis aturan yang selama ini hanya ada di kepala. Baru kemudian undang orang baru.',
          'Persiapan itu tidak terbuang meski lowongannya batal. Empat orang yang ada pun akan berhenti saling menunggu, dan mungkin kamu menemukan bahwa empat ternyata cukup.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w32-11-catat-waktu-satu-tiket',
    title: 'Lima Baris Catatan untuk Tahu ke Mana Waktumu Pergi',
    excerpt: 'Catat satu tiket kecil dalam lima baris: mencari, menulis, memperbaiki yang rusak, menguji, menunggu. Angka terbesarnya menunjukkan apa yang perlu dibenahi.',
    tags: ['Kebiasaan kerja', 'Utang teknis'],
    lead: 'Ingatan kita tentang waktu buruk sekali. Yang membekas adalah bagian yang menyebalkan, sementara dua jam mencari berkas lenyap tanpa jejak. Selembar kertas sudah cukup untuk memperbaikinya.',
    sections: [
      { id: 'lembar', title: 'Siapkan lembarnya', body:
        p('Pilih satu tiket kecil yang akan kamu mulai, idealnya yang menurutmu selesai dalam sehari. Tulis lima baris ini di kertas atau catatan ponsel, lalu letakkan di samping layar:') +
        ol(b('Mencari') + ' tempat yang harus diubah',
          b('Menulis') + ' perubahannya',
          b('Memperbaiki') + ' hal lain yang ikut rusak',
          b('Menguji'),
          b('Menunggu') + ' orang lain') +
        p('Setiap kali berganti kegiatan, tambahkan satu garis untuk tiap lima belas menit. Tidak perlu aplikasi pencatat waktu. Garis kasar lebih mungkin kamu teruskan sampai selesai.') },
      { id: 'contoh', title: 'Contoh dari koperasi simpan pinjam', body:
        p('Tiketnya: tampilkan sisa cicilan di halaman pinjaman. Perkiraanmu setengah hari. Begini catatannya setelah selesai, dengan angka contoh:') +
        table(['Kegiatan', 'Waktu', 'Yang terjadi'],
          ['Mencari', '3 jam', 'Sisa cicilan dihitung di tiga berkas dengan cara sedikit berbeda'],
          ['Menulis', '45 menit', 'Satu baris tampilan dan satu pemanggilan fungsi'],
          ['Memperbaiki', '2 jam', 'Kuitansi ikut berubah karena memakai fungsi yang sama'],
          ['Menguji', '1 jam 15 menit', 'Dicoba dengan tangan di empat jenis pinjaman'],
          ['Menunggu', '1 jam', 'Bertanya soal pembulatan ke bagian kredit']) +
        p('Totalnya delapan jam. Pekerjaan yang diminta memakan empat puluh lima menit. Sekarang kamu bisa menjelaskan sisanya tanpa menebak.') },
      { id: 'baca', title: 'Cara membaca hasilnya', body:
        p('Cari angka terbesar, lalu cocokkan dengan artinya:') +
        table(['Yang terbesar', 'Kemungkinan artinya', 'Coba langkah ini'],
          ['Mencari', 'Satu hal tersebar di banyak tempat', 'Tulis peta kecil, kumpulkan ke satu tempat'],
          ['Menulis', 'Pekerjaannya memang sebesar itu', 'Tidak ada yang perlu dibenahi'],
          ['Memperbaiki', 'Bagian yang tampak terpisah ternyata terikat', 'Tambah tes di ikatannya, lalu pisahkan'],
          ['Menguji', 'Pemeriksaan masih dikerjakan tangan', 'Buat satu tes untuk kasus yang paling sering'],
          ['Menunggu', 'Pengetahuan atau izin ada di satu orang', 'Tulis jawabannya, sepakati aturannya']) +
        p('Pada contoh koperasi, mencari dan memperbaiki berjumlah lima jam, jauh di atas menulis. Petunjuknya mengarah ke susunan kode: rumus sisa cicilan seharusnya hanya punya satu rumah.',
          'Kalau yang terbesar adalah menunggu, jangan paksakan kesimpulan yang sama. Kode serapi apa pun tidak akan membuat bagian kredit membalas lebih cepat.') },
      { id: 'jebak', title: 'Yang membuat catatannya menyesatkan', body:
        ul(b('Mengisi di akhir hari.') + ' Kamu akan menulis yang kamu ingat, dan ingatan condong ke bagian yang bikin kesal.',
          b('Memilih tiket istimewa.') + ' Tiket yang sudah terkenal susah hanya membuktikan yang kamu tahu. Pilih yang biasa.',
          b('Menyamarkan mencari sebagai menulis.') + ' Membaca kode sambil sesekali mengetik tetap termasuk mencari, sampai kamu tahu persis apa yang akan diubah.',
          b('Lupa mencatat gangguan.') + ' Dipanggil rapat di tengah jalan? Beri tanda sendiri, jangan dimasukkan ke lima baris itu.') +
        p('Satu tiket juga belum cukup untuk menyimpulkan apa pun tentang seluruh proyek. Ulangi pada dua atau tiga tiket di bagian berbeda. Pola yang muncul berulang jauh lebih layak dipercaya.') },
      { id: 'milik', title: 'Catatan ini milikmu', body:
        p('Begitu catatan waktu dikumpulkan untuk menilai orang, isinya akan berubah menjadi angka yang aman. Baris mencari menyusut, baris menulis membesar, dan kamu kehilangan satu-satunya gambaran yang jujur.',
          'Jadi simpan untuk dirimu, atau bagikan dengan sukarela dalam bentuk yang sudah diringkas:') +
        quote('“Di tiket sisa cicilan, tiga jam habis untuk mencari tiga rumus yang berbeda. Kalau rumusnya kita satukan, tiket pinjaman berikutnya mestinya lebih ringan.”') },
      { id: 'tiga', title: 'Setelah tiket ketiga', body:
        p('Letakkan tiga lembar catatan berdampingan dan abaikan totalnya. Lihat baris mana yang selalu besar. Andaikan di koperasi tadi hasilnya begini: tiket sisa cicilan habis di mencari, tiket kuitansi habis di memperbaiki, tiket formulir anggota lancar tanpa hambatan. Dua yang pertama sama-sama melewati rumus pinjaman, yang ketiga tidak.',
          'Itu jauh lebih berguna daripada kesimpulan “kode kita berantakan”. Kamu bisa menyebut satu tempat, dua contoh, dan satu pembanding yang sehat. Ajukan perbaikan kecil yang sesuai, misalnya menyatukan rumus sisa cicilan, lalu catat tiket pinjaman berikutnya dengan lembar yang sama.',
          'Kalau baris mencari tidak menyusut setelah perbaikan itu, dugaanmu meleset dan kamu tahu lebih cepat. Lembar lima baris ini berguna dua kali: untuk menemukan tempatnya, dan untuk memeriksa apakah obatnya bekerja.') },
      { id: 'cek', title: 'Sebelum menyimpan kertasnya', body:
        checks('Tiket ini sudah tercatat dengan benar kalau',
          'Garisnya ditulis saat berganti kegiatan, tidak dikarang malam hari',
          'Kelima baris terisi, termasuk yang nol',
          'Angka terbesarnya sudah kulingkari',
          'Nama berkas yang paling lama kucari sudah kutulis',
          'Aku tahu tiket mana yang akan kucatat berikutnya') +
        p('Baris keempat sering paling berharga. Setelah tiga tiket, lihat apakah nama yang sama muncul lagi.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w32-12-waktu-dibilang-lambat',
    title: 'Waktu Kamu Dibilang Lambat, Siapa yang Kamu Curigai?',
    excerpt: 'Dibilang makin lambat padahal sudah bekerja lebih keras itu menyakitkan. Tengok lagi kejadiannya dengan tenang, dan lihat apa yang luput waktu itu.',
    tags: ['Refleksi', 'Tim'],
    lead: 'Ada komentar yang terdengar biasa bagi pengucapnya dan tinggal bertahun-tahun di kepala penerimanya. “Kok sekarang lama, ya?” termasuk salah satunya.',
    sections: [
      { id: 'ingat', title: 'Kembali ke kejadiannya', body:
        p('Ingat satu waktu ketika kamu, atau timmu, dibilang makin lambat. Tidak harus di rapat resmi. Bisa lewat candaan, pesan singkat, atau helaan napas di ujung telepon.',
          'Tulis kalimatnya. Lalu tulis reaksi pertamamu, yang asli, sebelum kamu sempat merapikannya. Marah, malu, atau langsung membela diri, semuanya boleh. Kalau kamu belum pernah mengalaminya, ingatlah saat kamu sendiri yang berpikir begitu tentang orang lain.') },
      { id: 'dugaan', title: 'Siapa yang kamu tunjuk lebih dulu?', body:
        p('Di momen seperti itu, dugaan muncul dalam hitungan detik. Arahnya banyak bercerita tentang kita:') +
        table(['Dugaan pertama', 'Yang mungkin sedang terjadi padamu', 'Yang mungkin terlewat'],
          ['“Aku memang kurang mampu”', 'Terbiasa memikul semuanya sendiri', 'Orang lain juga macet di tempat itu'],
          ['“Si anu yang bikin lama”', 'Lelah menunggu', 'Si anu pun menunggu hal yang sama'],
          ['“Mereka tidak paham kerjaan kita”', 'Merasa tidak dihargai', 'Mereka benar-benar merasakan lambatnya'],
          ['“Terlalu banyak rapat”', 'Butuh waktu tenang', 'Hari tanpa rapat pun hasilnya mirip']) +
        p('Kamu tidak perlu memutuskan dugaan mana yang salah. Cukup lihat bahwa keempatnya menunjuk orang. Tempat kerjanya, yakni kode, alat, dan urutan persetujuan, jarang mendapat giliran.') },
      { id: 'periksa', title: 'Ajukan pertanyaan yang dulu terlewat', body:
        p('Sekarang, dengan jarak waktu, coba jawab beberapa pertanyaan ini tentang periode tersebut:') +
        ul('Apakah pekerjaan yang sama akan secepat dulu kalau dikerjakan orang terbaik di tim?',
          'Bagian mana yang membuatmu paling sering berhenti dan mencari?',
          'Apakah ada langkah baru yang ditambahkan tahun itu, misalnya persetujuan atau pengujian?',
          'Apakah permintaannya sendiri sudah berubah menjadi lebih besar?') +
        p('Mungkin jawabannya memang mengarah ke dirimu. Barangkali saat itu kamu sedang kelelahan, atau mempelajari hal yang benar-benar baru. Mengakuinya sekarang jauh lebih ringan, dan kamu bisa memperlakukan dirimu dengan lebih adil daripada komentar yang dulu kamu terima.') },
      { id: 'jawab', title: 'Jawaban yang ingin kamu ucapkan', body:
        p('Tulis ulang percakapannya. Versi pertama adalah yang benar-benar terjadi. Versi kedua adalah yang kamu harap bisa kamu katakan.') +
        chat('Versi kedua, sebagai contoh', 'Mengakui perasaannya, lalu membawa satu fakta.',
          { who: 'Atasan', text: 'Kok sekarang lama, ya? Dulu cepat.' },
          { who: 'Kamu', text: 'Iya, aku juga merasakannya. Tiket jadwal dokter kemarin dua hari, dan sebagian besar habis mencari tempat yang harus diubah.', me: true },
          { who: 'Atasan', text: 'Mencari? Maksudnya bagaimana?' }) +
        p('Pertanyaan balik di baris terakhir adalah hasil yang kamu inginkan. Percakapan sudah bergeser dari menilai orang ke memahami pekerjaan. Kamu hanya butuh satu fakta yang spesifik untuk sampai ke sana.') },
      { id: 'balik', title: 'Kalau kamu yang mengucapkannya', body:
        p('Kebanyakan dari kita pernah berada di kedua sisi. Ingat satu orang yang pernah kamu anggap lambat. Apa yang kamu tahu tentang jalan yang ia lewati? Berapa kali kamu bertanya, dan berapa kali kamu menyimpulkan?',
          'Tidak perlu meminta maaf atas sebuah pikiran. Tetapi kalau kamu sempat mengatakannya, dan sekarang ragu, ada kalimat pendek yang bisa memperbaikinya: “Waktu itu aku bilang kamu lama. Sebenarnya bagian mana yang susah?” Orang akan mengingat pertanyaan itu sama lamanya dengan komentar yang dulu.') },
      { id: 'dulu', title: 'Apakah “dulu” memang secepat itu?', body:
        p('Satu hal lagi yang pantas diperiksa adalah kenangannya. Kata “dulu” sering merujuk ke masa ketika aplikasinya baru, penggunanya sedikit, dan tidak ada yang marah kalau sesuatu rusak sehari. Permintaan memang selesai besoknya, sebagian karena tidak ada yang perlu dijaga.',
          'Coba tulis dua kolom. Di kiri, apa yang dulu membuat semuanya cepat. Di kanan, apa yang hilang kalau kalian kembali bekerja seperti itu. Barangkali tidak ada pemeriksaan rekan, tidak ada cadangan data, dan hanya kamu yang tahu cara merilis. Sebagian kelambatan sekarang adalah harga dari hal-hal yang memang kalian inginkan.',
          'Sebagian lainnya tidak membeli apa pun. Memisahkan keduanya membuatmu bisa berkata jujur: yang ini kita pertahankan, yang itu boleh kita buang.') },
      { id: 'tutup', title: 'Satu kalimat pegangan', body:
        p('Tutup catatanmu dengan melengkapi kalimat ini: “Lain kali ada yang bilang kita lambat, aku akan melihat ' + b('[tempat]') + ' dulu sebelum mencurigai ' + b('[orang]') + '.” Isi kurungnya dengan nama yang nyata, dan simpan untuk dirimu sendiri.',
          'Kalimat seperti itu terasa sepele saat ditulis. Gunanya terasa di rapat berikutnya, ketika semua orang mendadak diam dan menunggu seseorang menunjuk sesuatu.',
          'Kalau tempat yang kamu tulis sudah pernah kamu keluhkan tiga kali, ceritakan ke satu rekan pekan ini. Dugaan yang dibagikan bisa diperiksa. Dugaan yang disimpan hanya menjadi beban.') },
    ],
  },
];
