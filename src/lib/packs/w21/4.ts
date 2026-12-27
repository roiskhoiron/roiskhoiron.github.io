import { p, ul, ol, b, quote, table, vs, checks, story, chat, fig, node, arr, row, hub, anatomy, quad } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w21-19-siapa-jadi-bagaimana-bisa',
    title: 'Dua Kata yang Membelokkan Rapat: “Bagaimana Bisa”',
    excerpt: 'Mengganti awal sebuah pertanyaan bisa mengeluarkan petunjuk yang tertahan berhari-hari. Pelajari cara menyusunnya, dan kesalahan yang membuatnya gagal.',
    tags: ['Pemecahan Masalah', 'Rapat'],
    lead: 'Kamu tidak selalu bisa mengganti budaya kantor. Kamu tidak bisa memilih siapa atasanmu. Tetapi kamu bisa mengganti dua kata di awal pertanyaan, dan itu bisa dilakukan di tengah rapat yang sudah telanjur dingin.',
    sections: [
      { id: 'kejadian', title: 'Token listrik yang terbeli dua kali', body:
        p('Sebuah aplikasi pembayaran menjual token listrik. Rabu malam, sejumlah pembeli mendapat dua token dan saldonya terpotong dua kali. Penyebab teknisnya sudah diketahui: ketika jawaban dari penyedia listrik lambat, aplikasi mengirim permintaan yang sama sekali lagi, dan penyedia menganggapnya pembelian baru.',
          'Di rapat, kalimat di layar berbunyi: “Pengiriman ulang ditambahkan tanpa pengecekan.” Semua orang tahu siapa yang menambahkannya. Orang itu sudah minta maaf. Pembicaraan berhenti di sana, dan notulen siap ditutup.',
          'Lalu seseorang menghapus kalimat itu dan menulis yang baru: ' + b('Bagaimana bisa satu kali tekan menjadi dua pembelian, tanpa satu pun dari kita tahu sampai pembeli menelepon?')) },
      { id: 'kerja', title: 'Apa yang dilakukan pertanyaan itu', body:
        anatomy('Pertanyaan yang dibongkar', 'Setiap bagian punya tugas. Kalau satu dihapus, daya dorongnya berkurang.',
          ['Bagaimana bisa', 'Meminta jalan ceritanya, dari awal sampai akhir.'],
          ['satu kali tekan menjadi dua pembelian,', 'Menyebut kejadian yang bisa dilihat, tanpa tuduhan dan tanpa istilah teknis.'],
          ['tanpa satu pun dari kita tahu', 'Memasukkan semua orang, termasuk penanya, ke dalam cerita.']) +
        p('Bagian ketiga yang paling menentukan. Kata “kita” di sana membuat orang yang memegang petunjuk kecil merasa petunjuknya cocok dengan pertanyaan. Orang yang mengurus kerja sama bisa berkata, “Sebenarnya di dokumen penyedia disebutkan, setiap permintaan perlu nomor unik supaya tidak dihitung dua kali.” Penguji bisa berkata, “Di tempat uji, penyedianya tiruan dan selalu menjawab cepat.”',
          'Dua kalimat itu sudah ada sejak Rabu malam. Tidak ada yang menyembunyikannya dengan sengaja. Pertanyaan sebelumnya hanya tidak punya tempat untuk menampungnya.') },
      { id: 'susun', title: 'Cara menyusunnya sendiri', body:
        ol(b('Mulai dari yang dialami pengguna.') + ' Saldo terpotong dua kali. Hindari memulai dari kode, karena begitu kode disebut, penulisnya ikut disebut.',
          b('Tambahkan keheranan yang jujur.') + ' “Bagaimana bisa” harus terdengar seperti orang yang penasaran. Dengan nada tinggi, dua kata yang sama berubah menjadi “kok bisa-bisanya”.',
          b('Sertakan dirimu.') + ' Pakai “kita”, dan maksudkan betul.',
          b('Tulis di tempat yang terlihat.') + ' Pertanyaan yang diucapkan akan hilang. Yang tertulis bisa ditunjuk ketika pembicaraan melenceng.') +
        p('Setelah pertanyaannya terpasang, setiap jawaban diperlakukan sebagai anak tangga. “Karena dikirim ulang.” Lalu bagaimana bisa pengiriman ulang dianggap pembelian baru? “Karena nomornya berbeda.” Bagaimana bisa itu tidak kelihatan waktu diuji? Teruskan sampai kamu menemukan hal yang bisa diubah, lalu mundur satu langkah dan cari cabang yang lain.') },
      { id: 'ganti', title: 'Uji dengan mengganti orangnya', body:
        p('Di tengah pembicaraan, biasanya ada yang masih kembali ke titik awal: kalau saja yang menulis lebih teliti, semua ini tidak akan terjadi. Kamu bisa menjawabnya dengan pertanyaan jujur: kalau yang mengerjakan orang lain, apakah token tetap bisa terbeli dua kali?',
          'Untuk kasus ini jawabannya ya. Tempat uji akan tetap menjawab cepat. Dokumen penyedia akan tetap berada di folder yang hanya dibuka bagian kerja sama. Ketika orang yang paling berpengalaman di ruangan berkata “aku juga bisa kena”, pencarian pelaku kehilangan alasannya.') +
        vs('Yang berpindah bersama pertanyaannya', 'Sebelum', 'Sesudah',
          ['Satu orang dipandangi', 'Papan tulis dipandangi'],
          ['Jawaban makin pendek', 'Jawaban makin rinci'],
          ['“Maaf”', '“Oh iya, waktu itu...”'],
          ['Satu kesimpulan', 'Beberapa celah untuk dipilih']) },
      { id: 'gagal', title: 'Saat dua kata ini tidak bekerja', body:
        p('Kata-kata saja tidak sakti. Kalau orang sudah yakin bahwa rapat ini untuk mencari pelaku, “bagaimana bisa” terdengar seperti versi yang lebih halus dari pertanyaan yang sama. Mereka menunggu jebakannya. Tolong mereka dengan menceritakan bagianmu lebih dulu, lalu bertanya.',
          'Ia juga gagal kalau jawabannya sudah kamu siapkan. “Bagaimana bisa kita tidak menguji penyedia yang lambat?” sebenarnya sebuah tuduhan dengan tanda tanya. Ciri pertanyaan yang tulus sederhana: kamu bisa terkejut oleh jawabannya.',
          'Dan ada waktu yang keliru. Ketika token masih terbeli dua kali malam itu juga, jangan membahas sejarahnya. Hentikan dulu pengirimannya, kembalikan uang orang, dan simpan “bagaimana bisa” untuk ruangan yang sudah tenang.') }
    ]
  },
  {
    no: 20, kind: 'Situasi', slug: 'w21-20-kesimpulan-yang-dihapus',
    title: 'Saat Seseorang Berdiri dan Menghapus Kesimpulan',
    excerpt: 'Kalimat “akan lebih teliti” sudah tertulis di layar dan rapat hampir usai. Begini rasanya membalik arah pembicaraan, dan langkah aman untuk melakukannya.',
    tags: ['Rapat', 'Insiden'],
    lead: 'Menghapus tulisan orang lain di depan umum terasa nekat. Tetapi ada cara melakukannya yang membuat semua orang, termasuk penulisnya, merasa ditolong.',
    sections: [
      { id: 'layar', title: 'Satu kalimat di layar', body:
        p('Program poin sebuah kedai kopi kacau sejak pembaruan kemarin. Setiap pembelian menambah poin pelanggan sepuluh kali lipat, dan antrean penukaran gelas gratis mengular sampai trotoar. Rapat berlangsung sejak seperempat jam lalu. Di layar tertulis: “Penyebab: kasir pusat salah mengisi pengali. Tindakan: lebih teliti.”',
          'Kamu membacanya dua kali. Kamu tahu kolom pengali itu hanya berlabel “nilai”. Kamu tahu bulan lalu orang lain hampir mengisinya dengan cara yang sama. Kursor berkedip di ujung kalimat, menunggu seseorang menekan simpan.') },
      { id: 'sedang', title: 'Yang sedang terjadi di ruangan', body:
        p('Kalimat yang sudah tertulis punya wibawa yang aneh. Sebelum ditulis, ia hanya pendapat. Setelah muncul di layar, ia terasa seperti keputusan, dan membantahnya terasa seperti membantah semua orang.',
          'Padahal kalau kamu bertanya satu per satu, sebagian besar mungkin tidak yakin. Mereka mengira yang lain sudah setuju. Jadi yang kamu hadapi sebetulnya hanya satu baris huruf, ditambah kebisuan orang-orang yang juga ragu.',
          'Itu sebabnya satu gerakan kecil bisa berpengaruh besar. Begitu ada yang menunjukkan bahwa kalimat itu masih boleh diubah, keraguan yang tadinya tersimpan punya jalan keluar.') },
      { id: 'tanda', title: 'Tanda bahwa ini saatnya', body:
        ul('Kesimpulan menyebut orang atau jabatan, dan tidak menyebut satu pun benda yang akan berubah.',
          'Ada yang mengernyit membaca layar, lalu menunduk.',
          'Kamu tahu satu keadaan yang tidak tercantum, seperti label kolom tadi.',
          'Orang yang disalahkan mengangguk paling cepat.') +
        p('Tanda terakhir gampang disalahartikan sebagai kedewasaan. Bisa jadi begitu. Bisa juga ia hanya ingin semuanya segera lewat.') },
      { id: 'lakukan', title: 'Sepuluh menit untuk membelokkan arah', body:
        story('Membalik rapat tanpa mempermalukan', 'Kamu tidak harus berdiri. Mengetik di catatan bersama pun bisa.',
          { at: 'Menit 0', title: 'Minta izin', text: '“Boleh kuulang pertanyaannya? Aku merasa ada yang belum kita lihat.”' },
          { at: 'Menit 1', title: 'Pindahkan, jangan buang', text: 'Geser kalimat lama ke bawah dengan judul “dugaan pertama”.', tag: 'penulisnya aman' },
          { at: 'Menit 2', title: 'Tulis pertanyaan baru', text: '“Bagaimana bisa angka 10 berarti sepuluh kali lipat, dan tidak ada yang memberi tahu?”', mood: 'up' },
          { at: 'Menit 3', title: 'Diam', text: 'Tahan keinginan untuk menjawab sendiri.' },
          { at: 'Menit 5', title: 'Tangkap suara pelan', text: 'Seseorang akan berkata “sebenarnya...”. Berhenti dan dengarkan.', tag: 'titik balik', mood: 'up' },
          { at: 'Menit 10', title: 'Tulis semua yang keluar', text: 'Label kolom, contoh isian, percobaan di satu kedai dulu.' }) +
        p('Kata “sebenarnya” layak kamu perhatikan. Orang memakainya ketika akan mengucapkan sesuatu yang sudah lama ia simpan. Kalau kamu mendengarnya dari sisi meja mana pun, hentikan pembicaraan lain dan beri ia giliran.') },
      { id: 'reaksi', title: 'Kalau ada yang keberatan', body:
        chat('Percakapan yang mungkin muncul', 'Jawabannya tetap pada kejadian, dan tidak menyentuh siapa yang benar.',
          { who: 'Peserta', text: 'Tapi memang dia yang salah isi, kan?' },
          { who: 'Kamu', text: 'Iya, dia yang mengisi. Aku penasaran kenapa kolomnya menerima.', me: true },
          { who: 'Peserta', text: 'Ya karena tidak ada batasnya.' },
          { who: 'Kamu', text: 'Nah, itu boleh kutulis?', me: true }) +
        p('Kamu tidak menyangkal fakta bahwa seseorang salah mengisi. Kamu hanya melanjutkan ceritanya satu langkah, dan orang yang keberatan justru menjadi penyumbang petunjuk pertama. Ucapkan terima kasih dan tulis kalimatnya persis seperti yang ia katakan.') },
      { id: 'tidak', title: 'Kapan lebih baik menunggu', body:
        p('Kalau pemimpin rapat sedang menulis untuk atasannya dan terlihat tertekan, mengubah layarnya di depan orang bisa terasa seperti serangan. Kirim pesan pribadi atau hampiri setelah rapat: “Boleh kita tambah satu bagian soal label kolomnya? Kurasa laporannya jadi lebih kuat.” Hasilnya sama, dan ia tidak kehilangan muka.',
          'Perhatikan juga dirimu sendiri. Kalau kamu berdiri karena ingin terlihat paling bijak, ruangan akan merasakannya. Kalau kamu berdiri karena benar-benar ingin tahu kenapa sepuluh berarti sepuluh kali lipat, ruangan akan ikut ingin tahu.') }
    ]
  },
  {
    no: 21, kind: 'Konsep', slug: 'w21-21-bentuk-pertanyaan-bentuk-jawaban',
    title: 'Bentuk Pertanyaan Menentukan Bentuk Jawaban',
    excerpt: 'Pertanyaan “siapa” memanggil sebuah nama, “bagaimana” memanggil urutan kejadian. Hanya salah satunya yang berisi hal-hal yang bisa kamu perbaiki.',
    tags: ['Komunikasi', 'Pemecahan Masalah'],
    lead: 'Pertanyaan bekerja seperti formulir. Kalau hanya ada satu kolom bertuliskan nama, orang akan mengisi nama. Keterangan lain yang mereka punya tidak akan tertulis, karena tidak ada kolomnya.',
    sections: [
      { id: 'kolom', title: 'Setiap kata tanya membawa kolomnya sendiri', body:
        p('Kata tanya memberi tahu pendengar kapan ia boleh berhenti. “Jam berapa?” selesai setelah satu angka. “Di mana?” selesai setelah satu tempat. “Siapa?” selesai setelah satu nama. Orang yang menjawab dengan sopan akan memberi persis yang diminta, lalu diam.',
          '“Bagaimana” tidak punya titik berhenti yang jelas. Untuk menjawabnya, orang harus menyusun kejadian: mula-mula begini, lalu begitu, padahal waktu itu ada ini. Karena susunannya panjang, orang lain di ruangan punya kesempatan menyela dan menambahkan.') +
        table(['Pertanyaan', 'Bentuk jawaban', 'Yang bisa dilakukan sesudahnya'],
          ['Siapa yang mengubah?', 'Sebuah nama', 'Menegur, atau melatih'],
          ['Kenapa kamu mengubahnya?', 'Pembelaan', 'Menilai alasannya'],
          ['Apa yang berubah?', 'Sebuah daftar', 'Mengembalikan perubahan'],
          ['Bagaimana bisa sampai ke pengguna?', 'Sebuah urutan', 'Menutup salah satu celahnya']) +
        p('Baris kedua layak dicatat. “Kenapa” terdengar terbuka, tetapi kalau diikuti kata “kamu”, ia hampir selalu dijawab dengan pembelaan.') },
      { id: 'perbaiki', title: 'Kenapa urutan lebih berguna daripada nama', body:
        p('Perbaikan butuh pegangan. Kamu bisa mengubah label, menambah alarm, mengganti urutan kerja. Kamu tidak bisa mengubah sebuah nama. Jadi jawaban berupa nama, sebenar apa pun, tidak memberimu tempat untuk memegang.',
          'Urutan memberi banyak pegangan sekaligus. Dari kalimat “catatannya ada, tetapi di baris terakhir; di tempat uji angkanya sudah diganti; daftar rilis tidak menyebut pengaturan”, kamu langsung melihat tiga hal yang bisa dikerjakan sore ini. Orangnya pun tetap ada di sana, sebagai pelaku dalam cerita yang bisa dipahami.') },
      { id: 'katering', title: 'Contoh dari pesta pernikahan', body:
        p('Sebuah katering mengirim hidangan berisi udang ke meja tamu yang alergi. Untung ketahuan sebelum dimakan. Pemilik katering bisa bertanya, “Siapa yang mengantar?” Jawabannya pramusaji nomor empat, dan pembicaraan selesai dengan peringatan.') +
        fig('Kalau pertanyaannya “bagaimana bisa”', 'Pramusaji berada di kotak terakhir. Tiga kotak sebelumnya masih akan ada pada pesta berikutnya.',
          row(node('Pemesanan', 'alergi ditulis di pesan singkat'), arr(), node('Dapur', 'lembar masak tidak memuatnya', true), arr(), node('Piring', 'tampilannya sama semua', true), arr(), node('Meja', 'diantar sesuai nomor'))) +
        p('Pemilik yang melihat gambar ini akan mengubah lembar masak atau memberi tanda pada piring khusus. Pramusaji baru yang bekerja besok otomatis ikut terlindungi, begitu juga tamunya. Peringatan kepada pramusaji nomor empat tidak akan pernah sampai sejauh itu.') },
      { id: 'patah', title: 'Di mana prinsip ini berhenti berlaku', body:
        p('Saat keadaan masih darurat, pertanyaan yang jawabannya pendek justru kamu butuhkan. “Siapa yang bisa mengembalikan versinya sekarang?” harus dijawab dengan nama, secepat mungkin. Bentuk pertanyaan mengikuti kebutuhanmu, dan kebutuhan pada menit itu adalah tindakan.',
          '“Bagaimana” juga bisa menghasilkan cerita yang tidak berujung. Setiap sebab punya sebab lain, dan kamu bisa berakhir membahas kenapa perusahaan didirikan. Berhentilah pada sebab yang bisa disentuh tim ini dalam waktu dekat. Kalau sebuah sebab berada di luar jangkauan, catat, sampaikan kepada yang berwenang, lalu kembali ke yang bisa kamu ubah.',
          'Terakhir, bentuk yang baik tidak menolong niat yang buruk. Pertanyaan “bagaimana bisa kamu melewatkan itu?” memakai kata yang benar dengan sasaran yang salah. Periksa subjek kalimatmu. Kalau subjeknya kejadian, kamu aman. Kalau subjeknya orang yang sedang duduk di depanmu, susun ulang.') },
      { id: 'latih', title: 'Latihan kecil di luar rapat', body:
        p('Kamu bisa berlatih pada hal sehari-hari. Pasangan lupa membeli gas. Anak tidak membawa buku. Teman datang terlambat ke stasiun. Tahan kalimat pertama yang muncul di kepala, lalu ubah subjeknya.') +
        ul('“Kamu kok lupa lagi?” menjadi “Gimana caranya supaya kita tahu gas hampir habis?”',
          '“Siapa yang terakhir pakai?” menjadi “Biasanya habis hari apa?”',
          '“Kenapa tidak bilang?” menjadi “Kapan pertama kali kelihatan bakal terlambat?”') +
        p('Dengarkan perbedaan jawabannya. Pertanyaan di sisi kiri dibalas dengan alasan. Pertanyaan di sisi kanan dibalas dengan keterangan, dan kadang dengan usul yang tidak kamu minta. Setelah beberapa kali, bentuk yang baru akan keluar lebih dulu, termasuk pada pagi yang tegang ketika kamu paling membutuhkannya.') }
    ]
  },
  {
    no: 22, kind: 'Mitos', slug: 'w21-22-mencari-satu-akar-masalah',
    title: 'Mitos: Setiap Gangguan Punya Satu Akar Masalah',
    excerpt: 'Istilah “akar masalah” membuat kita menggali satu lubang sampai dalam. Padahal gangguan sering lahir dari beberapa hal kecil yang kebetulan bertemu.',
    tags: ['Pemecahan Masalah', 'Insiden'],
    lead: 'Formulir laporan insiden sering menyediakan satu baris pendek bertuliskan “akar masalah”. Baris itu terlihat netral, padahal ia sudah memutuskan jawabannya: harus ada satu, dan harus muat.',
    sections: [
      { id: 'enak', title: 'Kenapa satu akar terasa memuaskan', body:
        p('Kita sudah terbiasa dengan gambaran tanaman. Cabut akarnya, gulmanya mati. Satu tindakan, satu hasil. Gambaran ini juga cocok dengan pengalaman memperbaiki barang sederhana: lampu mati, ganti lampunya, terang lagi.',
          'Satu akar juga memudahkan pelaporan. Direktur bertanya, kamu menjawab dengan satu kalimat. Metode bertanya “kenapa” berulang kali pun sering dipraktikkan sebagai garis lurus: setiap kenapa mendapat satu jawaban, sampai berhenti di dasar. Rapi, dan mudah digambar.') },
      { id: 'temu', title: 'Lima hal yang harus bertemu', body:
        p('Sebuah toko buku online mengirim surel “pesananmu dibatalkan” kepada ribuan pelanggan yang pesanannya baik-baik saja. Kalau dirunut, inilah yang ikut berperan.') +
        hub('Surel pembatalan yang salah kirim', 'Hilangkan salah satu, dan hari itu mungkin berjalan biasa.', 'Ribuan surel keliru', 'butuh semuanya sekaligus',
          ['Skrip percobaan', 'menunjuk ke daftar pelanggan asli'],
          ['Nama yang mirip', 'dua lingkungan hanya beda satu huruf'],
          ['Izin terlalu lebar', 'semua orang bisa mengirim massal'],
          ['Tanpa batas kirim', 'tidak ada rem setelah surel ke-100'],
          ['Tanpa tanda bahaya', 'lonjakan baru terlihat besoknya']) +
        p('Mana akarnya? Setiap orang akan menunjuk yang paling dekat dengan bidangnya. Orang keamanan menunjuk izin. Programmer menunjuk nama yang mirip. Semuanya benar, dan semuanya kurang. Pertengkaran tentang akar yang “sebenarnya” bisa menghabiskan satu jam tanpa menambah satu pun perlindungan.') },
      { id: 'harga', title: 'Yang hilang ketika kamu memilih terlalu cepat', body:
        p('Begitu satu akar ditetapkan, empat hal lainnya turun derajat menjadi latar belakang. Tidak ada yang menghapusnya dari sistem. Mereka tetap di sana, menunggu pasangan baru.',
          'Misalnya tim memutuskan akarnya adalah nama yang mirip, lalu mengganti nama lingkungannya. Beberapa bulan kemudian seseorang memakai lingkungan yang benar, tetapi salah memilih templat. Izin masih lebar, rem masih tidak ada, tanda bahaya masih tidak ada. Ribuan surel terkirim lagi. Penyebabnya berbeda, kejadiannya sama, dan tim merasa sedang sial.',
          'Memilih satu akar juga gampang tergelincir kembali ke orang. Kalau kamu terus menggali satu garis, di ujungnya hampir selalu ada seseorang yang mengetik sesuatu.') },
      { id: 'ganti', title: 'Cari semua celah, lalu pilih', body:
        p('Pisahkan dua pekerjaan yang sering tercampur: mengumpulkan dan memilih. Saat mengumpulkan, tanyakan “apa lagi yang harus terjadi supaya ini mungkin?” sampai ruangan kehabisan jawaban. Saat memilih, barulah timbang.') +
        quad('Memilih celah yang ditutup dulu', 'Contoh penempatan untuk surel tadi. Tim lain bisa menaruhnya berbeda.', ['Mahal ditutup', 'Murah ditutup'], ['Menahan banyak', 'Menahan sedikit'],
          [['Tata ulang izin', 'Rencanakan, jangan dilupakan'], ['Batas kirim', 'Menahan semua jenis salah kirim'], ['Gabung lingkungan', 'Tunda'], ['Ganti nama', 'Kerjakan sambil lalu']], 1) +
        p('Batas kirim menang karena ia tidak peduli apa pemicunya. Skrip salah, templat salah, atau orang salah klik, semuanya berhenti pada surel keseratus. Perlindungan yang tidak bergantung pada penyebab tertentu biasanya paling layak didahulukan.') },
      { id: 'benar', title: 'Kapan satu akar memang ada', body:
        p('Ada gangguan yang sungguh sederhana. Sertifikat kedaluwarsa, disk penuh, kabel tercabut. Untuk memulihkannya, kamu memang hanya perlu satu tindakan, dan tidak perlu memperumitnya.',
          'Tetapi begitu tujuanmu bergeser dari memulihkan ke mencegah, cabangnya muncul lagi. Kenapa tidak ada pengingat sebelum sertifikat habis? Kenapa hanya satu orang yang bisa memperpanjangnya? Penyebab yang tunggal masih bisa punya beberapa pintu yang tidak terkunci.',
          'Kalau kantormu mewajibkan kolom akar masalah, isi saja dengan jujur: “Beberapa kondisi terjadi bersamaan, lihat daftar.” Lalu lampirkan daftarnya. Belum tentu ada yang protes. Mungkin orang berikutnya malah meniru, dan formulirnya pelan-pelan mendapat baris yang lebih panjang.') }
    ]
  },
  {
    no: 23, kind: 'Praktik', slug: 'w21-23-kamus-pengganti-pertanyaan',
    title: 'Membuat Kamus Pengganti untuk Pertanyaan yang Menyudutkan',
    excerpt: 'Susun kartu kecil berisi pertanyaan yang sering menyudutkan dan padanannya. Lengkap dengan contoh pemakaian pada gangguan antrean sebuah puskesmas.',
    tags: ['Komunikasi', 'Rapat'],
    lead: 'Dalam keadaan tegang, orang memakai kalimat yang paling sering mereka latih. Karena itu penggantinya perlu disiapkan sekarang, ditulis besar, dan ditempel di tempat yang terlihat ketika kepala sedang panas.',
    sections: [
      { id: 'kumpul', title: 'Langkah 1: kumpulkan kalimat asli', body:
        p('Jangan mulai dari teori. Ingat tiga rapat terakhir dan tulis pertanyaan yang benar-benar diucapkan, dengan kata-kata aslinya. Tidak perlu mencatat siapa yang mengucapkannya. Kamu akan kaget betapa sedikit variasinya. Kebanyakan tim punya empat atau lima kalimat favorit.',
          'Misalnya tim yang mengurus aplikasi antrean sebuah puskesmas. Senin pagi, nomor antrean lansia masuk ke antrean umum. Kalimat yang terdengar di rapat: “Siapa yang mengubah ini?”, “Kenapa tidak dicek?”, “Kok bisa lupa?”, dan “Harusnya kan sudah tahu.”') },
      { id: 'maksud', title: 'Langkah 2: cari maksud baik di baliknya', body:
        p('Penanya jarang ingin menyakiti. Ada kebutuhan yang sah di belakang setiap kalimat, dan penggantinya harus memenuhi kebutuhan itu. Kalau tidak, orang akan kembali memakai kalimat lama karena yang baru terasa tidak menjawab.') +
        table(['Kalimat asli', 'Yang sebenarnya ingin diketahui', 'Pengganti'],
          ['Siapa yang mengubah ini?', 'Jalan perubahan ke server', 'Bagaimana perubahan ini sampai ke server?'],
          ['Kenapa tidak dicek?', 'Batas dari pemeriksaannya', 'Apa yang dicek, dan apa yang tidak terlihat dari situ?'],
          ['Kok bisa lupa?', 'Pengingat yang tidak ada', 'Apa yang bisa mengingatkan pada saat itu?'],
          ['Harusnya kan sudah tahu', 'Informasi yang tidak sampai', 'Di mana informasi itu ditulis, dan siapa yang membacanya?']) +
        p('Perhatikan bahwa semua pengganti punya subjek berupa benda atau kejadian. Itu cara tercepat untuk memeriksa buatanmu sendiri.') },
      { id: 'coba', title: 'Langkah 3: coba pada kejadian nyata', body:
        p('Sebelum ditempel, pakai kamusnya pada satu gangguan. Untuk antrean lansia, percakapannya bisa berjalan seperti ini.') +
        chat('Kamus dipakai di tengah rapat', 'Dua pertanyaan sudah menghasilkan dua hal yang bisa diperbaiki.',
          { who: 'Kepala', text: 'Kenapa tidak dicek? Eh, maksudku, apa saja yang dicek?' },
          { who: 'Penguji', text: 'Pendaftaran umum dan BPJS. Data ujinya tidak ada yang lansia.' },
          { who: 'Kepala', text: 'Yang bisa mengingatkan soal lansia, apa?' },
          { who: 'Loket', text: 'Kami punya daftar jenis pasien. Belum pernah diminta.' }) +
        p('Kepala puskesmas dalam contoh itu sempat salah ucap lalu membetulkan diri. Itu pemandangan yang bagus. Peserta melihat bahwa kebiasaan baru sedang dilatih oleh orang yang jabatannya paling tinggi, dan tidak ada yang perlu sempurna.') },
      { id: 'pasang', title: 'Langkah 4: pasang dan beri hak menunjuk', body:
        p('Tulis paling banyak lima pasang kalimat dalam satu lembar dengan huruf yang terbaca dari kursi terjauh. Untuk rapat lewat video, taruh di bagian atas catatan bersama. Lalu sepakati satu aturan: siapa pun boleh menunjuk kartu itu di tengah pembicaraan, tanpa penjelasan.') +
        quote('“Kartu ini milik ruangan. Kalau ada yang menunjuknya, yang bicara cukup mengulang pertanyaannya. Tidak ada yang sedang ditegur.”') +
        p('Aturan itu penting karena menunjuk selembar kertas jauh lebih mudah daripada menegur atasan. Pegawai paling baru pun sanggup melakukannya. Supaya terasa ringan, pemimpin sebaiknya meminta ditunjuk pada pertemuan pertama, bahkan sengaja memancingnya.') },
      { id: 'cek', title: 'Langkah 5: rawat isinya', body:
        checks('Kamus yang sehat',
          'Isinya kalimat yang benar-benar pernah diucapkan di timmu.',
          'Setiap pengganti bisa diucapkan dalam satu tarikan napas.',
          'Subjeknya kejadian, benda, atau informasi.',
          'Tidak lebih dari lima pasang.',
          'Pernah ditunjuk setidaknya sekali oleh orang selain pemimpin.',
          'Diperiksa lagi setiap beberapa bulan, dan pasangan yang sudah tidak perlu dicopot.') },
      { id: 'jebak', title: 'Jebakan yang perlu dihindari', body:
        p('Kamus bisa berubah menjadi polisi bahasa. Kalau setiap kalimat dikoreksi, orang akan sibuk memilih kata dan lupa pada antrean lansia. Pakai hanya untuk pertanyaan yang membuat seseorang menciut. Kalimat canggung lainnya biarkan lewat.',
          'Jebakan kedua adalah nada. “Bagaimana perubahan ini sampai ke server?” yang diucapkan sambil menatap satu orang dengan tangan terlipat masih berarti “siapa”. Kartu tidak bisa memperbaiki tatapan. Coba ucapkan pertanyaannya sambil melihat ke papan tulis. Mata peserta akan mengikuti arah matamu, dan orang yang tadinya merasa disorot punya ruang untuk mulai bercerita.') }
    ]
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w21-24-pertanyaan-pengubah-suasana',
    title: 'Pertanyaan Apa yang Pernah Mengubah Suasana Rapatmu?',
    excerpt: 'Ingat satu pertanyaan yang membuat orang berhenti berjaga dan mulai membantu. Telusuri kenapa ia bekerja, lalu siapkan satu pertanyaan milikmu sendiri.',
    tags: ['Refleksi', 'Komunikasi'],
    lead: 'Kadang satu kalimat pendek membuat bahu semua orang turun beberapa senti. Kalau kamu pernah mengalaminya, kalimat itu terlalu berharga untuk dibiarkan menjadi kebetulan.',
    sections: [
      { id: 'cari', title: 'Cari momen beloknya', body:
        p('Pikirkan pertemuan yang awalnya kaku lalu berubah. Rapat proyek, musyawarah keluarga soal merawat orang tua, atau diskusi panitia setelah acara berantakan. Di suatu titik, nadanya bergeser. Orang mulai mencondongkan badan ke depan dan kalimat yang dimulai dengan “kamu” berganti menjadi “kita”.',
          'Sekarang mundur satu menit sebelum titik itu. Siapa yang bicara? Apa bunyi kalimatnya? Tulis sedekat mungkin dengan aslinya. Kalau kamu hanya ingat maksudnya, tulis maksudnya dulu. Kata-katanya sering menyusul.',
          'Tidak menemukan satu pun juga jawaban yang sah. Lompati ke bagian tentang menulis pertanyaanmu sendiri.') },
      { id: 'bedah', title: 'Bedah pertanyaannya', body:
        p('Pertanyaan yang mengubah suasana biasanya melakukan salah satu dari empat hal ini. Cocokkan dengan punyamu.') +
        table(['Yang dilakukan', 'Contoh bunyinya', 'Kenapa melegakan'],
          ['Memindahkan sasaran', '“Apa yang membuat ini gampang terjadi?”', 'Perhatian pindah dari orang ke keadaan'],
          ['Mengakui ketidaktahuan', '“Aku belum paham, boleh diulang dari awal?”', 'Orang lain boleh ikut tidak paham'],
          ['Meminta keahlian', '“Dari sisi gudang, kelihatannya bagaimana?”', 'Yang ditanya berubah menjadi ahli'],
          ['Melihat ke depan', '“Apa yang perlu ada supaya besok lebih mudah?”', 'Ada sesuatu yang bisa dikerjakan bersama']) +
        p('Baris kedua sering diremehkan. Ketika orang yang disegani mengaku belum paham, tiba-tiba tidak ada lagi yang harus berpura-pura. Banyak penjelasan penting baru keluar setelah seseorang berani terlihat tidak tahu.') },
      { id: 'tanya', title: 'Empat pertanyaan untukmu', body:
        ol(b('Siapa yang mengucapkannya, dan apa posisinya?') + ' Kalau pemimpin, timmu punya contoh dari atas. Kalau orang baru, berarti ruangan itu cukup aman untuk didengar dari mana saja. Dua-duanya layak dijaga.',
          b('Apa yang terjadi tepat sesudahnya?') + ' Perhatikan apakah orang langsung menjawab atau hening dulu. Pertanyaan yang bagus kerap disusul jeda, karena orang sungguh sedang berpikir.',
          b('Kenapa tidak ada yang menanyakannya lebih awal?') + ' Mungkin semua orang mengira pertanyaannya terlalu sederhana. Simpan pengetahuan itu untuk lain waktu.',
          b('Pertanyaan apa yang justru sering membuat ruanganmu membeku?') + ' Dan pernahkah kalimat itu keluar dari mulutmu? Jawab tanpa menghukum diri sendiri.') },
      { id: 'tulis', title: 'Tulis satu pertanyaan milikmu', body:
        p('Bayangkan rapat berikutnya yang kamu perkirakan akan tegang. Apa yang ingin kamu dengar di sana, seandainya ada orang yang cukup tenang untuk mengucapkannya? Tulis pertanyaan itu. Kemungkinan besar orang lain juga menunggunya.') +
        vs('Mengasah pertanyaan', 'Rancangan pertama', 'Setelah diasah',
          ['“Bisa tidak kita berhenti saling menyalahkan?”', '“Boleh kita urutkan dulu dari hari Senin?”'],
          ['“Ada yang mau jujur?”', '“Bagian mana yang waktu itu membingungkan?”'],
          ['“Terus solusinya apa?”', '“Kalau hanya boleh mengubah satu hal, apa?”']) +
        p('Kolom kiri menyebut suasana, dan orang yang disebut tegang biasanya bertambah tegang. Kolom kanan memberi pekerjaan. Tangan dan pikiran punya sesuatu untuk dikerjakan, dan ketegangan surut sebagai akibatnya.') },
      { id: 'coba', title: 'Bawa ke satu pertemuan', body:
        p('Ucapkan pertanyaanmu satu kali saja, lalu amati. Tidak perlu mengumumkan bahwa kamu sedang mencoba sesuatu. Perhatikan siapa yang menjawab lebih dulu dan apakah jawabannya lebih panjang dari biasanya.',
          'Kalau tidak terjadi apa-apa, jangan buru-buru membuangnya. Mungkin waktunya terlalu dini, ketika orang masih perlu mengeluarkan rasa kesal. Dengarkan dulu kekesalannya sampai surut. Pertanyaan yang sama bisa bekerja sepuluh menit kemudian.',
          'Kalau berhasil, ceritakan kepada satu rekan kalimat mana yang kamu pakai. Ruangan yang bergantung pada satu penanya akan kembali kaku begitu orang itu cuti. Ruangan dengan tiga atau empat orang yang membawa pertanyaan semacam ini jauh lebih sulit membeku.') }
    ]
  }
];
