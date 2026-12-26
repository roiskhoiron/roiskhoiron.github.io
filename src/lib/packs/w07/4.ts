import { p, ul, ol, b, quote, table, fig, node, arr, row, vs, checks, story, chat, screens, anatomy, dots, cycle, iceberg } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w07-19-potongan-pertama-yang-bisa-dicoba',
    title: 'Potongan Pertama: Kecil, Polos, dan Bisa Dicoba',
    excerpt: 'Proyek besar tidak harus dimulai dari bagian terbesarnya. Cari satu hal yang bisa dicoba orang besok pagi, lalu biarkan percobaan itu menunjukkan arah.',
    tags: ['Pemecahan tugas', 'Umpan balik'],
    lead: 'Kamu diminta membuat sistem perpustakaan sekolah yang lengkap. Pustakawannya datang besok pagi. Apa satu hal yang paling ingin ia lihat berjalan?',
    sections: [
      { id: 'pertanyaan', title: 'Pertanyaan yang mengecilkan proyek', body:
        p('Daftar kebutuhannya panjang: katalog buku, kartu anggota, peminjaman, denda, laporan akhir semester. Semuanya masuk akal, dan semuanya saling menyenggol. Kalau kamu memandangi daftar itu terlalu lama, titik mulai yang terasa aman adalah merancang semuanya dulu.',
          'Coba ganti pertanyaannya. Dari “apa saja yang harus dibuat?” menjadi ' + b('“kalau besok hanya satu hal yang jalan, mana yang paling dicari orang?”') + ' Pertanyaan pertama menghasilkan daftar. Pertanyaan kedua menghasilkan pilihan.',
          'Untuk perpustakaan, jawabannya mungkin sederhana sekali. Siswa datang ke meja dan bertanya, “Buku ini ada?” Pustakawan berdiri, berjalan ke rak, lalu kembali dengan tangan kosong. Hal yang paling dicari adalah satu keterangan: ada di rak, atau sedang dipinjam.',
          'Perhatikan bahwa jawaban itu tidak menyebut denda atau laporan. Keduanya tetap penting, hanya saja tidak ada orang yang berdiri di depan meja menunggu laporan akhir semester. Memilih yang paling dicari berarti menunda yang lain dengan sadar, dan kamu perlu tenang dengan penundaan itu.') },
      { id: 'tipis', title: 'Seberapa tipis potongan pertamanya', body:
        p('Potongan itu berisi satu kotak pencarian dan satu baris hasil. Ketik judul, muncul statusnya. Tidak ada login, tidak ada denda, tidak ada sampul buku. Datanya kamu salin sendiri dari buku catatan, misalnya untuk lima puluh judul yang paling sering ditanyakan.') +
        fig('Tipis, tetapi tersambung', 'Bagian yang disorot adalah satu-satunya hal yang dilihat pemakai. Sisanya boleh sangat sederhana.',
          row(node('Ketik judul', 'Satu kotak'), arr(), node('Cari di data', 'Diisi manual'), arr(), node('Ada atau dipinjam', 'Satu baris jawaban', true))) +
        p('Yang membuat potongan ini berharga adalah sambungannya. Ketikan pemakai benar-benar sampai ke data, dan jawabannya benar-benar berasal dari sana. Gambar rancangan yang cantik tidak punya sifat itu. Formulir pendaftaran anggota yang selesai rapi pun belum tentu punya, kalau setelah diisi tidak ada yang bisa dilakukan dengannya.',
          'Mengisi data dengan tangan sering terasa curang. Anggap saja itu perancah. Kamu sedang membeli waktu untuk mengetahui apakah jawaban yang ditampilkan memang jawaban yang dicari.',
          'Perancah itu punya tanggal bongkar. Begitu buku mulai dipinjam setiap hari, data yang kamu salin akan basi, dan saat itulah formulir peminjaman menjadi potongan yang masuk akal. Sampai waktunya tiba, lima puluh baris salinan sudah cukup untuk membuat percakapan.') },
      { id: 'menit-kedua', title: 'Yang terjadi pada menit kedua', body:
        p('Pustakawan mengetik satu judul. Muncul tulisan “dipinjam”. Ia mengangguk, lalu bertanya: “Yang ini kan kita punya empat. Yang dipinjam yang mana?”') +
        story('Dari satu layar ke rancangan yang lebih benar', 'Urutannya bisa berbeda di tempatmu. Yang tetap sama: pertanyaannya datang setelah ada yang disentuh.',
          { at: 'Menit 1', title: 'Judul diketik', text: 'Layarnya bekerja sesuai dugaanmu.' },
          { at: 'Menit 2', title: '“Kita punya empat”', text: 'Satu judul ternyata bisa punya banyak eksemplar.', tag: 'dugaan runtuh', mood: 'down' },
          { at: 'Siangnya', title: 'Data dipisah', text: 'Judul dan eksemplar menjadi dua hal berbeda.', mood: 'up' },
          { at: 'Sorenya', title: 'Dicoba lagi', text: 'Layar kini menulis: 1 dari 4 ada di rak.', mood: 'up' }) +
        p('Bedanya judul dan eksemplar akan memengaruhi peminjaman, denda, sampai laporan. Kamu menemukannya saat baru ada satu layar yang ikut berubah. Kalau temuan yang sama datang setelah seluruh modul berdiri, setiap bagian yang menganggap satu judul berarti satu buku harus dibuka lagi.',
          'Pustakawan itu tidak menyembunyikan apa pun sebelumnya. Baginya, sekolah punya beberapa buku dengan judul sama adalah hal yang terlalu jelas untuk disebut. Ia baru merasa perlu menyebutnya ketika layar menyatakan sesuatu yang tidak cocok dengan rak di belakangnya.') },
      { id: 'syarat', title: 'Tidak semua yang kecil layak jadi yang pertama', body:
        p('Halaman login juga kecil. Mengatur warna juga kecil. Keduanya jarang menjadi potongan pertama yang baik, karena tidak ada yang belajar banyak dari mencobanya. Saring calonmu dengan tabel ini.') +
        table(['Sifat', 'Contoh yang kuat', 'Contoh yang lemah'],
          ['Sering dicari', 'Status satu buku', 'Pengaturan bahasa'],
          ['Tersambung penuh', 'Ketikan sampai ke data', 'Layar dengan data palsu'],
          ['Pemakainya bisa menilai', 'Judul yang ia kenal', '“Buku Contoh 1”'],
          ['Mungkin membantah dugaan', 'Aturan eksemplar', 'Halaman login']) +
        p('Baris terakhir paling sering dilewatkan. Potongan pertama sebaiknya menyentuh bagian yang belum kamu yakini. Kalau hasilnya sudah bisa ditebak sebelum dicoba, percobaan itu hanya menjadi upacara.',
          'Kalau ada dua calon yang sama kuat, ambil yang lebih cepat jadi. Selisih nilainya sulit dihitung dari meja kerja, sedangkan percobaan yang datang lebih awal selalu bisa mengoreksi pilihanmu.') },
      { id: 'jujur', title: 'Katakan batasnya sejak awal', body:
        p('Ada risiko di sini: layar yang berjalan membuat orang mengira semuanya hampir selesai. Satu kalimat pengantar mencegahnya. “Ini baru untuk melihat status lima puluh judul. Peminjaman belum bisa dicatat di sini.” Dengan begitu pustakawan tahu apa yang sedang ia nilai.',
          'Potongan pertama juga punya batas sebagai cara kerja. Sistem yang memegang uang, data kesehatan, atau hal yang berbahaya bila salah tetap butuh pemikiran soal keamanan sebelum dipakai sungguhan. Mencoba di ruang tertutup dengan data contoh berbeda jauh dari menayangkannya untuk semua orang.',
          'Setelah itu, jangan buru-buru kembali ke daftar panjangmu. Pustakawan yang baru mencoba satu layar biasanya sudah menyebut keinginan berikutnya tanpa diminta. Tulis kalimatnya persis seperti ia mengucapkannya. Potongan kedua sedang memperkenalkan diri.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w07-20-satu-layar-yang-bikin-agak-malu',
    title: 'Saat Kamu Agak Malu Menunjukkan Satu Layar',
    excerpt: 'Yang jadi baru satu kotak pencarian, dan pemilik usahanya sudah menarik kursi. Begini membaca momen itu dan mengisi sepuluh menit pertamanya.',
    tags: ['Umpan balik', 'Komunikasi'],
    lead: 'Pemilik laundry menarik kursi ke sebelahmu. Di layar hanya ada satu kotak untuk nomor nota dan satu baris jawaban. Tanganmu gatal ingin berkata, “Maaf ya, masih jelek.”',
    sections: [
      { id: 'momen', title: 'Kursi sudah ditarik', body:
        p('Kamu tahu apa saja yang belum ada: antar jemput, hitungan kilo, cetak nota, laporan harian. Di kepalamu, layar ini terlihat seperti tugas latihan. Ia terlalu kosong untuk pekerjaan yang sudah dibicarakan sejak bulan lalu.',
          'Sementara itu, orang di sebelahmu sedang melihat hal yang berbeda. Ia melihat nomor nota yang ditulis pegawainya tadi pagi. Kalau diketik, apakah cuciannya benar-benar ketemu?',
          'Rasa malumu diukur dari daftar yang belum selesai. Rasa ingin tahunya diukur dari pertanyaan yang ia jawab setiap hari di meja depan. Momen ini akan berjalan baik kalau kamu memakai ukuran miliknya.',
          'Ingat juga bahwa ia tidak punya pembanding di kepalamu. Halaman rapi yang kamu bayangkan belum pernah ia lihat. Yang ia kenal adalah buku nota yang basah di pinggirnya, dan terhadap itulah layarmu dibandingkan.') },
      { id: 'tanda', title: 'Tanda bahwa kamu akan merusaknya', body:
        p('Biasanya percobaan pertama gagal karena pembuatnya terlalu sibuk menjaga diri. Kenali dorongan berikut sebelum kamu menurutinya:') +
        ul('Kamu ingin menjelaskan sepuluh fitur yang akan datang sebelum ia menyentuh papan ketik.',
          'Kamu ingin memegang tetikus sendiri, “biar cepat”.',
          'Kamu menyiapkan satu nomor nota yang pasti berhasil dan berharap ia tidak mencoba yang lain.',
          'Kamu sudah merangkai pembelaan untuk pertanyaan yang belum diajukan.') +
        p('Semua dorongan itu wajar. Akibatnya sama: ia menonton pertunjukan, dan kamu pulang tanpa kabar baru.',
          'Satu lagi yang lebih halus: meminta maaf berulang kali. Sekali kamu berkata “maaf masih jelek”, ia merasa bertugas menghiburmu. Sejak saat itu komentarnya akan dibungkus, dan kamu harus menebak isinya.') },
      { id: 'sepuluh', title: 'Sepuluh menit yang lebih berguna', body:
        story('Satu layar, sepuluh menit', 'Menitnya hanya ancar-ancar. Porsi terbesar sengaja diberikan untuk diam.',
          { at: 'Menit 0–1', title: 'Sebutkan batasnya', text: '“Yang jalan baru cek status cucian. Yang lain menyusul.”' },
          { at: 'Menit 1–2', title: 'Serahkan papan ketik', text: 'Geser kursimu sedikit ke belakang.' },
          { at: 'Menit 2–6', title: 'Diam dan perhatikan', text: 'Catat tempat ia berhenti, kembali, atau mengernyit.', tag: 'paling sulit' },
          { at: 'Menit 6–9', title: 'Tanya satu hal', text: '“Barusan kamu mencari apa?”', mood: 'up' },
          { at: 'Menit 9–10', title: 'Ulangi temuannya', text: 'Bacakan catatanmu supaya ia bisa membetulkan.', mood: 'up' }) +
        p('Menit kedua sampai keenam akan terasa sangat panjang. Tahan keinginan menolong. Kalau ia mengetik nomor telepon di kotak nomor nota, jangan buru-buru membetulkan. Barangkali pelanggan memang jarang membawa nota, dan nomor teleponlah yang mereka hafal.') },
      { id: 'kernyit', title: 'Ketika keningnya berkerut', body:
        p('Lalu ia mengetik satu nomor dan layar menulis “selesai”. Ia diam sebentar.') +
        chat('Kalimat yang kamu tunggu', 'Tidak ada yang meminta fitur. Ia hanya membandingkan layar dengan kejadian di tokonya.',
          { who: 'Pemilik', text: 'Selesai, tapi ini kan selimutnya masih dijemur. Yang selesai baru bajunya.' },
          { who: 'Kamu', text: 'Jadi satu nota bisa selesai sebagian?', me: true },
          { who: 'Pemilik', text: 'Sering. Pelanggan suka marah kalau sudah datang ternyata belum semua.' }) +
        p('Kamu baru mendapat keterangan yang mengubah bentuk data: status melekat pada barang, dan satu nota bisa berisi beberapa barang. Keterangan itu mungkin tidak pernah disebut dalam obrolan awal karena baginya terlalu biasa.',
          'Jawaban terbaikmu saat itu adalah mengambil pulpen. Jangan menjanjikan perbaikan di tempat, dan jangan menjelaskan mengapa rancanganmu masuk akal. Tanyakan satu contoh kejadian terakhir, tulis, lalu lanjutkan.') },
      { id: 'sepi', title: 'Kalau ia hanya berkata “bagus”', body:
        p('Ini kemungkinan yang lebih canggung. Ia mencoba sekali, tersenyum, dan berkata sudah bagus. Belum tentu begitu. Bisa jadi ia tidak enak hati, atau datanya terlalu asing untuk dinilai.',
          'Beri ia pekerjaan nyata yang kecil: “Coba cari cucian pelanggan yang terakhir datang tadi.” Tugas yang spesifik membuat orang berhenti menilai penampilan dan mulai memakai. Kalau tetap lancar, percayai saja hasilnya. Tidak semua percobaan harus menghasilkan kejutan.',
          'Bisa juga kamu tawarkan pilihan yang membuat orang lebih mudah jujur: “Kalau hanya boleh mengubah satu hal di layar ini, kamu mau mengubah apa?” Pertanyaan itu menganggap pasti ada yang kurang, jadi menjawabnya tidak terasa seperti mengkritik.') },
      { id: 'setelah', title: 'Sebelum ia berdiri', body:
        p('Tutup dengan dua hal: apa yang akan kamu ubah, dan kapan ia bisa mencoba lagi. “Status akan kupisah per barang. Kamis sore boleh kucoba lagi denganmu?” Kalimat itu membuat pertemuan berikutnya terasa biasa.',
          'Soal rasa malu tadi, ia memang tidak hilang pada percobaan pertama. Tetapi perhatikan apa yang ia bawa pulang. Ia tidak membicarakan tombol yang belum ada. Ia bercerita kepada pegawainya bahwa selimut yang masih dijemur nanti bisa kelihatan di layar.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w07-21-orang-ingat-saat-memegang-sesuatu',
    title: 'Orang Baru Ingat Aturannya Saat Memegang Sesuatu',
    excerpt: 'Rapat menghasilkan anggukan, layar menghasilkan bantahan. Kenali alasan benda yang bisa disentuh memancing pengetahuan yang tidak tertulis di mana pun.',
    tags: ['Umpan balik', 'Requirement'],
    lead: 'Dokumen rencananya sudah dibaca dan disetujui. Lalu layar pertama muncul, dan orang yang sama berkata, “Lho, dokter gigi kan tidak praktik begini.”',
    sections: [
      { id: 'dua-ingatan', title: 'Tahu, tetapi tidak terpikir', body:
        p('Petugas pendaftaran klinik tahu ratusan aturan kecil. Dokter gigi memakai jatah waktu lebih panjang. Pasien kontrol boleh menyelip. Hari Jumat jadwal siang dimulai lebih lambat. Kalau kamu bertanya, “Ada aturan khusus soal jadwal?”, ia mungkin menjawab, “Biasa saja.”',
          'Ia tidak sedang menyembunyikan sesuatu. Pengetahuan yang dipakai setiap hari menyatu dengan gerakan, seperti cara mengikat tali sepatu. Orang bisa melakukannya tanpa berpikir, dan justru karena itu sulit menyebutkannya ketika ditanya.',
          'Prinsipnya: ' + b('banyak pengetahuan kerja keluar sebagai reaksi, jarang sebagai jawaban.') + ' Untuk memancingnya, kamu perlu menaruh sesuatu yang bisa direaksikan.',
          'Inilah sebabnya menambah jumlah rapat sering tidak menolong. Rapat kedua memakai cara yang sama dengan rapat pertama, yaitu meminta orang menyebutkan apa yang ia tahu. Yang perlu diganti adalah pemancingnya.') },
      { id: 'kenapa', title: 'Apa yang dilakukan layar kecil', body:
        p('Membaca dokumen meminta orang membayangkan. Ia harus menerjemahkan kalimat “sistem menampilkan jadwal dokter” menjadi gambar di kepalanya, lalu memeriksa gambar itu. Gambarnya hampir pasti berbeda dari gambarmu, dan tidak ada yang tahu karena keduanya mengangguk pada kalimat yang sama.',
          'Layar menghapus langkah membayangkan. Tersisa satu tugas yang mudah: membandingkan apa yang terlihat dengan apa yang ia alami. Manusia sangat cepat mengenali yang janggal pada hal yang ia kenal.',
          'Ada keuntungan kedua. Bantahan terhadap layar terasa ringan karena sasarannya benda. Membantah penjelasanmu di rapat berarti membantah kamu, di depan orang banyak. Menunjuk satu baris dan berkata “ini salah” jauh lebih mudah dilakukan, bahkan oleh pegawai paling baru di ruangan itu.') +
        dots('Seberapa kuat memancing bantahan', 'Perbandingan kasar untuk dibayangkan, tanpa pengukuran.',
          ['Dokumen panjang', 1, 'Dibaca sekilas, disetujui karena terlihat lengkap.'],
          ['Rapat presentasi', 2, 'Yang bicara sedikit, sisanya ikut setuju.'],
          ['Gambar rancangan', 3, 'Sudah terlihat, isinya masih karangan.'],
          ['Layar dengan data dikenal', 5, 'Setiap baris bisa dibandingkan dengan kenyataan.']) },
      { id: 'data', title: 'Bahan bakarnya adalah data yang dikenal', body:
        p('Layar saja belum cukup. Tampilkan “Dokter A, 09.00–12.00” dan petugas akan mengangguk lagi. Tampilkan jadwal praktik yang memang berlaku di klinik itu, dan ia langsung menunjuk: “Yang ini sudah pindah hari.”',
          'Data contoh yang terlalu rapi menyembunyikan masalah. Nama karangan tidak pernah punya dua gelar yang membuat kolomnya kepanjangan. Jadwal karangan tidak pernah bentrok dengan jam istirahat. Kejanggalan hidup di data sungguhan.',
          'Di klinik, tentu saja, hati-hati dengan data pasien. Jadwal dokter cukup untuk percobaan ini dan umumnya memang ditempel di dinding. Kalau kamu butuh contoh kunjungan, samarkan nama dan keluhannya, dan minta izin orang yang berwenang.') },
      { id: 'lain', title: 'Prinsip yang sama di dapur', body:
        p('Orang yang merenovasi dapur sering menyetujui denah di kertas, lalu menyesal ketika lemari terpasang. Tukang yang berpengalaman menempelkan lakban di lantai sesuai ukuran meja, lalu meminta pemilik rumah berpura-pura memasak.') +
        vs('Denah dan lakban', 'Denah di kertas', 'Lakban di lantai',
          ['“Jaraknya 80 cm”', '“Pintu kulkas mentok”'], ['Dinilai dengan mata', 'Dinilai dengan badan'], ['Menghasilkan persetujuan', 'Menghasilkan gerakan']) +
        p('Lakban itu murah, jelek, dan bisa dicabut. Ia tetap lebih banyak bicara daripada denah berwarna karena pemilik rumah bisa melangkah di dalamnya. Layar kecilmu memegang peran yang sama.',
          'Penulis naskah panggung mengenal hal serupa. Dialog yang indah di kertas bisa tersandung ketika diucapkan pemain, dan sandungan itu baru terdengar saat pembacaan pertama.') },
      { id: 'batas', title: 'Di mana prinsip ini berhenti', body:
        p('Reaksi terhadap layar hanya menjangkau hal yang tampak di layar. Petugas tidak akan berkomentar tentang cadangan data, hak akses, atau apa yang terjadi bila dua orang menyimpan bersamaan. Hal seperti itu tetap harus kamu pikirkan dan tanyakan sendiri.',
          'Reaksi pertama juga mudah tersangkut di permukaan. Kalau komentarnya hanya soal warna dan ukuran huruf, mungkin layarnya terlalu mulus sehingga yang tersisa untuk dinilai hanya hiasan. Buat lebih polos, atau beri tugas yang spesifik.',
          'Lalu ada soal siapa yang memegang. Kepala klinik dan petugas pendaftaran akan mengingat hal berbeda dari layar yang sama. Satu orang memberi satu potong ingatan, jadi pinjam lebih dari satu pasang tangan.') },
      { id: 'pakai', title: 'Memakainya besok', body:
        p('Kalau ada rapat penjelasan yang sudah dijadwalkan, coba sisihkan sepertiga waktunya untuk sesuatu yang bisa disentuh. Satu layar sudah cukup. Kalau belum ada kode, kertas dengan data asli yang disamarkan pun boleh, asal orang bisa menunjuk dan mencoretnya.',
          'Dan ketika seseorang berkata, “Tapi biasanya…”, berhentilah menjelaskan. Kalimat yang menyusul kemungkinan belum pernah ditulis siapa pun di dokumen mana pun.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w07-22-menunggu-lengkap-dulu-baru-pantas',
    title: 'Mitos: Tunggu Lengkap Dulu, Baru Pantas Ditunjukkan',
    excerpt: 'Menunggu lengkap terasa sopan dan profesional. Sayangnya, makin lengkap yang kamu tunjukkan, makin mahal perubahannya dan makin sungkan orang bicara.',
    tags: ['Umpan balik', 'Kebiasaan kerja'],
    lead: '“Nanti saja kalau sudah rapi.” Kalimat ini terdengar seperti menghormati waktu orang lain. Sering kali ia justru menghabiskan waktu semua orang.',
    sections: [
      { id: 'terasa-benar', title: 'Mengapa mitos ini terasa benar', body:
        p('Dari kecil kita diajari mengumpulkan tugas yang sudah selesai. Coretan disimpan sendiri, yang diserahkan adalah salinan bersih. Kebiasaan itu terbawa ke pekerjaan: menunjukkan yang belum lengkap terasa seperti lupa mengerjakan PR.',
          'Ada juga pengalaman buruk yang menguatkannya. Mungkin kamu pernah menunjukkan rancangan awal, lalu orang sibuk mengomentari tombol yang belum lurus. Kamu pulang dengan daftar keluhan soal hal yang memang belum dikerjakan. Wajar kalau setelah itu kamu memilih menunggu.',
          'Mitos ini juga terdengar mirip dengan nasihat yang baik, yaitu menjaga mutu. Padahal mutu dan kelengkapan adalah dua hal berbeda. Satu daftar kamar bisa bermutu tinggi walaupun ia satu-satunya halaman yang ada. Empat halaman yang lengkap bisa saja semuanya dibangun di atas dugaan keliru.',
          'Jadi keinginan menunggu punya alasan. Yang perlu diperiksa adalah ongkosnya.') },
      { id: 'ongkos', title: 'Dua ongkos yang naik bersamaan', body:
        p('Ambil contoh aplikasi untuk pemilik kos. Rencananya ada data kamar, tagihan bulanan, pengingat, dan catatan kerusakan. Kamu menunggu keempatnya rapi, lalu mengundang pemiliknya. Ia melihat halaman tagihan dan berkata pelan, “Penghuni saya ada yang bayar per tiga bulan, sih.”') +
        table(['Yang ditunjukkan', 'Ongkos mengubahnya', 'Beranikah ia bicara?'],
          ['Satu daftar kamar', 'Beberapa jam', 'Ya, tampaknya masih awal'],
          ['Kamar dan tagihan', 'Sehari dua hari', 'Masih mau'],
          ['Empat bagian lengkap', 'Menyentuh hampir semuanya', 'Mulai sungkan'],
          ['Sudah dihias dan diberi logo', 'Sama besar, plus hiasannya', '“Nggak apa-apa, sudah bagus”']) +
        p('Perkiraan waktunya hanya contoh, tetapi arah kedua kolom itu masuk akal. Biaya perubahan naik karena lebih banyak bagian bergantung pada dugaan yang sama. Kejujuran turun karena orang melihat usahamu dan tidak tega.',
          'Kolom terakhir lebih berbahaya. Perubahan yang mahal setidaknya terlihat. Masukan yang batal diucapkan tidak meninggalkan jejak, sampai suatu hari aplikasinya tidak dibuka lagi.',
          'Pemilik kos tadi sebenarnya memberi hadiah besar dengan kalimat pelannya. Tagihan per tiga bulan mengubah cara menghitung tunggakan dan jadwal pengingat. Kalau ia mendengarnya di kepala sendiri lalu menelannya, kamu akan membereskan salah hitung itu setelah penghuninya protes.') },
      { id: 'pesan', title: 'Yang disampaikan layar polos', body:
        p('Tampilan mengirim pesan sebelum kamu bicara. Halaman mengilap berkata, “Ini sudah diputuskan.” Halaman polos berkata, “Ini masih bisa digeser.” Orang menyesuaikan komentarnya dengan pesan itu.') +
        screens('Dua undangan yang berbeda', 'Isinya bisa sama persis. Yang berubah adalah keberanian orang untuk membantah.',
          { name: 'Polos', state: 'loading', text: 'Kamar 3: belum bayar', button: 'Boleh dicoret' },
          { name: 'Mengilap', state: 'ok', text: 'Kamar 3: belum bayar', button: 'Terlihat final' }) +
        p('Polos yang dimaksud adalah hemat hiasan. Tulisannya tetap terbaca, tombolnya tetap bekerja, angkanya tetap benar. Layar yang macet saat disentuh tidak membuka percakapan, ia hanya membuat orang menunggu.') },
      { id: 'pengantar', title: 'Satu pengantar menyelesaikan rasa tidak enak', body:
        p('Pengalaman buruk tadi, ketika orang mengomentari hal yang belum dikerjakan, umumnya terjadi karena batasnya tidak disebut. Orang menilai semua yang terlihat karena tidak tahu mana yang sedang diminta untuk dinilai.') +
        anatomy('Pengantar tiga bagian', 'Panjangnya cukup untuk satu tarikan napas. Ganti isinya sesuai pekerjaanmu.',
          ['Yang jalan baru daftar kamar dan status bayarnya.', 'Batas: apa yang ada.'],
          ['Pengingat dan catatan kerusakan menyusul.', 'Batas: apa yang memang belum ada, jadi tidak perlu dilaporkan.'],
          ['Tolong cek, apakah cara menulis statusnya sesuai kebiasaan di sini?', 'Arah: hal yang kamu butuhkan pendapatnya.']) +
        p('Dengan pengantar itu, tombol yang belum lurus tidak lagi menarik perhatian. Orang tahu tugasnya, dan kamu tidak perlu meminta maaf di setiap kalimat.',
          'Perhatikan bagian ketiganya. Permintaan yang spesifik menghasilkan jawaban yang spesifik. “Gimana menurutmu?” hampir selalu dijawab “bagus”.') },
      { id: 'benar', title: 'Kapan mitosnya benar', body:
        p('Ada keadaan yang memang menuntut kelengkapan sebelum ditunjukkan:') +
        ul('Yang melihat adalah pembeli umum dan mereka akan langsung memakainya dengan uang sungguhan.',
          'Kesempatannya hanya sekali, misalnya presentasi di depan panitia pengadaan.',
          'Bagian yang belum ada menyangkut keamanan. Halaman yang membuka data penghuni tanpa login tidak boleh dititipkan ke siapa pun “untuk dicoba”.') +
        p('Pada ketiganya, tunjukkan dulu ke lingkaran kecil yang mengerti keadaannya. Kelengkapan untuk publik dan percakapan awal dengan satu pemakai bisa berjalan berdampingan.') },
      { id: 'ganti', title: 'Ganti kepercayaannya', body:
        p('Sebagai pengganti, pegang kalimat ini: ' + b('tunjukkan begitu ada satu hal yang bisa dinilai dengan adil.') + ' Ukurannya jelas. Kalau pemilik kos bisa membaca daftar kamarnya dan berkata benar atau salah, waktunya sudah tiba.',
          'Kalau kamu masih ragu, tanyakan pada diri sendiri apa yang sebenarnya sedang dijaga dengan menunggu: waktunya, atau perasaanmu. Keduanya boleh dijaga. Hanya saja, yang kedua cukup dibereskan dengan satu kalimat pengantar.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w07-23-memilih-potongan-pertama',
    title: 'Memilih Potongan Pertama dalam Lima Langkah',
    excerpt: 'Dari daftar keinginan sebuah bengkel motor sampai satu layar yang bisa dicoba. Ikuti langkahnya, lengkap dengan cara mencatat kalimat “tapi” pemakainya.',
    tags: ['Pemecahan tugas', 'Requirement'],
    lead: 'Sebuah bengkel motor minta dibuatkan aplikasi: antrean, riwayat servis, stok suku cadang, nota, dan pengingat ganti oli. Kamu punya satu hari sebelum pemiliknya mampir lagi. Mulai dari mana?',
    sections: [
      { id: 'tanya', title: 'Langkah 1: Tanyakan apa yang dicari', body:
        p('Hindari bertanya, “Fitur mana yang paling penting?” Semua fitur di daftar itu penting, karena itulah ia masuk daftar. Tanyakan perilaku: ' + b('“Satu hal apa yang paling sering kamu cari waktu bengkel ramai?”'),
          'Kata “cari” membawa orang ke kejadian. Pemilik bengkel mungkin menjawab, “Catatan servis motor yang datang. Orangnya lupa kapan terakhir ganti oli, saya juga lupa, bukunya entah di mana.”',
          'Kalau jawabannya masih umum, minta kejadian terakhir. “Terakhir kali bukunya dicari, itu motor siapa dan mau tahu apa?” Dari sini kamu dapat bentuk yang konkret: nomor polisi masuk, tanggal dan pekerjaan terakhir keluar.',
          'Tanyakan hal yang sama kepada montirnya kalau sempat. Pemilik mencari riwayat supaya bisa menjawab pelanggan, sedangkan montir mungkin mencari suku cadang apa yang dulu dipasang. Kalau jawabannya berbeda, pilih satu dulu dan sebutkan alasannya kepada keduanya.') },
      { id: 'potong', title: 'Langkah 2: Buat jawabannya saja', body:
        p('Tulis satu kalimat hasil, lalu coret semua yang tidak dibutuhkan kalimat itu.') +
        table(['Bagian', 'Potongan pertama', 'Alasannya'],
          ['Cari nomor polisi', 'Masuk', 'Pintu masuk ke jawaban'],
          ['Tanggal dan pekerjaan terakhir', 'Masuk', 'Inilah jawabannya'],
          ['Formulir tambah servis', 'Nanti', 'Data bisa diisi manual'],
          ['Stok, nota, antrean', 'Nanti', 'Tidak menjawab yang dicari'],
          ['Pengingat ganti oli', 'Nanti', 'Butuh riwayat yang sudah terpercaya']) +
        p('Kolom alasan layak ditulis. Saat pemilik bertanya “stoknya mana?”, kamu bisa menjawab dengan urutan yang masuk akal, dan ia tahu permintaannya tidak dilupakan.',
          'Kalau kamu ragu apakah sebuah bagian harus masuk, coba hapus di kepala dan bayangkan tugasnya tetap dijalankan. Tanpa halaman login, montir masih bisa mencari nomor polisi di laptopmu. Tanpa kotak pencarian, ia tidak bisa melakukan apa pun.') },
      { id: 'data', title: 'Langkah 3: Isi datanya dengan tangan', body:
        p('Pinjam buku servis bengkel itu dan salin sekitar dua puluh catatan terakhir langsung ke basis data. Membosankan, dan sangat mendidik. Sambil menyalin kamu akan menemukan nomor polisi yang ditulis dengan tiga cara, motor yang berganti pemilik, dan pekerjaan yang hanya ditulis “seperti biasa”.',
          'Catat keanehan itu. Formulir yang kamu buat nanti harus sanggup menampungnya, dan sekarang kamu sudah melihatnya sebelum membuat satu kotak isian pun.',
          'Dua puluh catatan juga cukup untuk memunculkan kasus yang tidak enak. Pastikan ada satu motor yang datang berkali-kali dan satu yang baru sekali, karena keduanya akan tampil berbeda di layar.',
          'Yang perlu dijaga: ambil seperlunya. Nomor polisi dan pekerjaan servis cukup untuk mencoba. Nama lengkap, alamat, dan nomor telepon pelanggan tidak ikut disalin kalau tidak tampil di layar. Minta izin pemilik bengkel sebelum membawa pulang salinannya.') },
      { id: 'coba', title: 'Langkah 4: Biarkan mereka mencoba', body:
        p('Beri satu tugas dari kejadian nyata, lalu berhenti bicara. “Anggap motor ini baru datang. Coba cari kapan terakhir ganti oli.”') +
        cycle('Putaran percobaan', 'Satu putaran bisa selesai sebelum teh di meja menjadi dingin.', 'Coba, dengar',
          ['Beri tugas.', 'Ambil dari kejadian sungguhan.'],
          ['Amati.', 'Lihat apa yang diketik lebih dulu.'],
          ['Catat “tapi”.', 'Tulis kalimatnya utuh.'],
          ['Pilih satu.', 'Ambil yang paling mengganggu.'],
          ['Ubah.', 'Lalu undang mencoba lagi.']) },
      { id: 'tapi', title: 'Langkah 5: Tangkap kalimat “tapi”', body:
        p('Kalimat yang diawali “tapi” biasanya mempertemukan layarmu dengan kenyataan. Tulis apa adanya, lalu terjemahkan belakangan.') +
        table(['Yang diucapkan', 'Kemungkinan artinya'],
          ['“Tapi motor ini sudah ganti pemilik.”', 'Riwayat melekat pada motor, pemilik bisa berubah'],
          ['“Tapi kilometernya nggak kelihatan.”', 'Jarak tempuh lebih menentukan daripada tanggal'],
          ['“Tapi kalau platnya baru?”', 'Nomor polisi bukan penanda yang abadi']) +
        p('Baris kedua mungkin langsung menjadi potongan berikutnya. Baris ketiga jarang terjadi, jadi cukup dicatat dulu dan ditanyakan seberapa sering kejadiannya. Tidak semua “tapi” harus dikerjakan hari itu juga.') },
      { id: 'periksa', title: 'Kalau macet di tengah', body:
        p('Pada beberapa proyek, pemakainya sulit ditemui atau yang dicari ternyata butuh data dari sistem lain. Pilih orang terdekat yang mengerjakan hal serupa, dan salin contoh dari sistem itu dengan tangan. Tujuannya memancing kalimat “tapi” secepat mungkin, walau datanya hanya sebagian.') +
        checks('Sebelum menyebutnya potongan pertama',
          'Aku tahu siapa yang mencari hal ini, dan kapan terakhir ia mencarinya.',
          'Hasilnya muat dalam satu kalimat.',
          'Layarnya membaca data tersimpan, tidak menempelkan jawaban langsung di kode.',
          'Contohnya dikenali pemakai, sudah berizin, dan tanpa data pribadi yang tidak perlu.',
          'Aku punya tugas nyata untuk dicobakan.',
          'Ada tempat khusus untuk mencatat kalimat “tapi”.') +
        p('Kalau semua sudah tercentang dan layarnya masih terlihat terlalu sederhana, biarkan. Pemilik bengkel sedang mencari tanggal ganti oli, dan layar itu menemukannya.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w07-24-komentar-yang-membelokkan-arah',
    title: 'Komentar Mana yang Pernah Membelokkan Proyekmu?',
    excerpt: 'Satu kalimat pendek dari pemakai bisa menghemat kerja panjang atau datang terlambat. Telusuri kapan kamu mendengarnya, dan apa yang membuatnya baru terucap.',
    tags: ['Refleksi', 'Umpan balik'],
    lead: '“Oh, yang ini sebenarnya jarang kami pakai.” Kalau kalimat semacam itu pernah membuatmu terdiam, simpan sebentar kejadiannya. Kita akan membongkarnya pelan-pelan.',
    sections: [
      { id: 'pilih', title: 'Ambil satu kalimat', body:
        p('Pilih satu komentar yang benar-benar mengubah pekerjaanmu. Tidak harus dari klien. Bisa dari guru yang memakai aplikasi nilai, kurir yang memakai daftar antar, atau saudara yang memakai lembar kerja buatanmu untuk arisan.',
          'Tulis kalimatnya sedekat mungkin dengan aslinya. “Yang kami butuhkan cuma angkanya” jauh lebih berguna untuk ditelusuri daripada “klien ingin tampilan lebih sederhana”. Ringkasanmu sudah mengandung tafsir, sedangkan kalimat aslinya masih mentah.',
          'Belum ingat satu pun? Itu juga jawaban. Bisa jadi rencanamu memang selalu tepat, atau percakapan semacam itu belum pernah punya tempat. Lanjutkan membaca dengan kemungkinan kedua di kepala.') },
      { id: 'kapan', title: 'Kapan kamu mendengarnya?', body:
        p('Letakkan kejadian itu pada salah satu baris berikut.') +
        table(['Tahapnya', 'Yang mungkin ditunjukkannya'],
          ['Sebelum ada apa pun', 'Pertanyaan awalmu menyentuh kejadian nyata'],
          ['Saat ada satu layar', 'Kamu memberi orang sesuatu untuk dibantah'],
          ['Menjelang rilis', 'Ada jeda panjang tanpa percobaan'],
          ['Setelah dipakai beberapa lama', 'Hanya kenyataan yang bisa mengungkapnya, atau tidak ada yang bertanya']) +
        p('Baris terakhir punya dua arti, jadi jangan langsung menyalahkan diri. Kurir yang baru sadar bahwa daftar antarnya sulit dibaca di bawah matahari memang harus berada di jalan dulu. Tetapi kalau yang terungkap adalah aturan yang sudah ada sejak hari pertama, percobaan yang lebih awal kemungkinan besar akan menemukannya.') },
      { id: 'pemicu', title: 'Apa yang membuatnya terucap?', body:
        p('Ingat keadaan tepat sebelum kalimat itu keluar. Apakah orangnya sedang membaca dokumen, menonton presentasi, atau memegang sesuatu? Siapa yang sedang berbicara? Apakah ada atasannya di ruangan?') +
        iceberg('Satu komentar pendek', 'Bagian bawah menentukan apakah komentar serupa akan muncul lagi.', '“Kok tidak ada untuk bayar dua kali?”',
          'Datanya ia kenal', 'Tangannya sedang mencoba', 'Tidak ada yang memotong', 'Ia merasa masih boleh mengubah') +
        p('Bandingkan dengan satu pertemuan yang berakhir tanpa komentar apa pun. Keadaan mana yang hilang di sana? Jawabanmu adalah resep yang bisa kamu ulang, jauh lebih berguna daripada berharap mendapat pemakai yang cerewet.') },
      { id: 'reaksi', title: 'Bagaimana kamu menerimanya?', body:
        p('Bagian ini lebih tidak nyaman. Pilih reaksi yang paling mendekati, lalu baca artinya.') +
        ul(b('Kamu langsung membela rancangan.') + ' Sangat manusiawi. Periksa apakah orang itu masih memberi komentar setelahnya. Kalau tidak, pembelaanmu menutup pintu lebih rapat daripada yang kamu kira.',
          b('Kamu langsung mengiyakan.') + ' Terasa ramah, tetapi satu komentar belum tentu mewakili semua pemakai. Apakah kamu sempat menanyakan seberapa sering itu terjadi?',
          b('Kamu mencatat dan bertanya balik.') + ' Kebiasaan yang bagus. Lihat lagi nasib catatannya: berubah menjadi tugas, atau tertinggal di buku?',
          b('Kamu kesal diam-diam.') + ' Cari sumbernya. Biasanya kesal itu sebesar pekerjaan yang harus dibongkar, dan itu petunjuk bahwa komentarnya datang terlalu jauh di belakang.') },
      { id: 'mundurkan', title: 'Mundurkan kalimat itu', body:
        p('Sekarang bayangkan komentar yang sama terdengar lebih awal. Apa benda terkecil yang bisa memancingnya? Untuk aplikasi nilai, mungkin satu tabel berisi satu kelas yang dikenal gurunya. Untuk daftar antar, mungkin selembar cetakan yang dibawa satu kurir selama satu rute.') +
        fig('Cari pemancing yang lebih awal', 'Isi kotak tengah dengan sesuatu yang bisa kamu siapkan dalam sehari.',
          row(node('Komentarnya', 'Kalimat asli'), arr(), node('Pemancingnya', 'Benda terkecil yang memunculkannya', true), arr(), node('Waktunya', 'Sebelum bagian lain dibangun'))) +
        p('Kalau pemancingnya bisa kamu sebutkan, kamu baru saja menemukan potongan pertama yang seharusnya. Terlambat untuk proyek lama, tepat waktu untuk yang sedang berjalan.',
          'Hati-hati dengan satu jebakan: melihat ke belakang selalu membuat semuanya tampak jelas. Jangan menilai dirimu bodoh karena tidak menduganya. Yang dicari hanya benda kecil yang bisa disiapkan waktu itu dengan pengetahuan waktu itu.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Lihat pekerjaan yang sekarang kamu pegang. Tulis satu dugaan tentang pemakainya yang belum pernah diperiksa siapa pun, lalu siapkan benda kecil yang bisa membantah dugaan itu. Kirim undangannya hari ini juga:') +
        quote('“Boleh pinjam sepuluh menit? Aku punya satu layar tentang [hal yang mereka kenal]. Aku ingin tahu bagian mana yang tidak sesuai dengan kejadian di tempatmu.”') +
        p('Perhatikan bahwa kalimat itu meminta ketidaksesuaian secara terang-terangan. Orang yang sungkan butuh izin untuk membantah, dan kamu bisa memberikannya sebelum mereka membuka layar.',
          'Simpan komentar yang datang di samping dugaanmu. Setelah beberapa kali, kamu akan melihat jenis dugaan yang paling sering meleset. Pengetahuan tentang diri sendiri itu ikut terbawa ke proyek mana pun.') },
    ],
  },
];
