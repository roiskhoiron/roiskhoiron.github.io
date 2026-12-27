import { p, ul, ol, b, pre, quote, table, vs, checks, story, stack, anatomy, cycle, fig, node, ask, arr, row, receipt } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w25-19-kenapa-harus-aku-yang-mengetiknya',
    title: 'Kenapa Harus Aku yang Mengetik Angka Ini?',
    excerpt: 'Pertanyaan yang diajukan setelah bugnya hilang sering lebih berharga daripada yang diajukan saat mencarinya. Contohnya denda di perpustakaan.',
    tags: ['Akar masalah', 'Debugging'],
    lead: 'Seorang dosen ditagih denda perpustakaan untuk buku yang belum terlambat. Kamu tahu perbaikannya dalam dua menit. Ia hanya butuh satu angka, dan angka itu harus kamu ketik sendiri.',
    sections: [
      { id: 'cepat', title: 'Perbaikan yang sudah di ujung jari', body:
        p('Aplikasi perpustakaan kampus menghitung denda setelah empat belas hari. Itu benar untuk mahasiswa. Dosen boleh meminjam tiga puluh hari, dan aturan itu tertulis di papan dekat meja sirkulasi sejak lama. Aplikasinya tidak tahu.',
          'Pilihannya tampak jelas. Mengganti 14 dengan 30 akan membetulkan denda dosen sekaligus melonggarkan batas seluruh mahasiswa. Jadi kamu membuat pengecualian:') +
        pre("const batas = anggota.peran === 'dosen' ? 30 : 14;") +
        p('Denda dosen itu hilang. Layar menunjukkan nol. Di sinilah kebanyakan dari kita berhenti bertanya, dan wajar saja, karena pertanyaan yang membawamu ke sini sudah terjawab.') },
      { id: 'tangga', title: 'Naik satu anak tangga lagi', body:
        p('Coba tulis rangkaiannya di kertas, lengkap dengan jawabannya.') +
        ol('Mengapa dosen didenda? Karena aplikasi menganggapnya terlambat pada hari kelima belas.',
          'Mengapa hari kelima belas? Karena batas pinjam di kode adalah empat belas hari untuk semua orang.',
          'Mengapa sekarang ada angka 30? Karena aku mengetiknya.',
          b('Mengapa harus aku yang mengetiknya?')) +
        p('Pertanyaan keempat terasa agak konyol, dan jawabannya membuka masalah yang sebenarnya. Petugas perpustakaan tahu batas pinjam setiap jenis anggota. Aplikasinya tidak punya tempat untuk menerima pengetahuan itu. Tidak ada tabel, tidak ada layar pengaturan, tidak ada kolom. Jadi setiap kali aturannya berubah, seorang programmer harus menerjemahkannya menjadi angka.',
          'Angka 30 hanyalah cara kamu menjawab, sekali ini, pertanyaan yang seharusnya bisa dijawab oleh perpustakaan sendiri.') },
      { id: 'jenis', title: 'Dua jenis pertanyaan mengapa', body:
        p('Tiga pertanyaan pertama menelusuri kejadian. Mereka menghubungkan denda di layar dengan satu baris kode. Pertanyaan keempat berbelok. Ia menanyakan keberadaan baris itu sendiri.') +
        vs('Bertanya tentang kejadian, lalu tentang perbaikan', 'Selama mencari', 'Setelah ketemu',
          ['Mengapa hasilnya begini?', 'Mengapa aku harus menulis baris ini?'],
          ['Berhenti di baris yang salah', 'Berhenti di hal yang belum ada'],
          ['Menghilangkan satu kasus', 'Mencegah kasus sejenis'],
          ['Jawabannya ada di kode', 'Jawabannya sering ada pada orang']) +
        p('Yang di kiri selalu diperlukan. Kalau dilewati, kamu merancang ulang sesuatu yang belum kamu pahami. Yang di kanan mudah terlupa karena datang ketika tekanannya sudah hilang.') },
      { id: 'bukti', title: 'Apa yang terjadi kalau berhenti di anak tangga ketiga', body:
        p('Bayangkan beberapa bulan berikutnya dengan pengecualian tadi. Mahasiswa pascasarjana ternyata boleh meminjam 21 hari. Mahasiswa yang sedang skripsi mendapat perpanjangan. Selama bulan Ramadan jam layanan berubah dan batasnya dilonggarkan. Setiap perubahan datang sebagai laporan bug, padahal kodenya bekerja persis seperti yang ditulis.') +
        story('Riwayat satu baris', 'Setiap langkah masuk akal sendiri-sendiri. Setelah dijajarkan, terlihat bahwa kalian sedang mengetik ulang papan pengumuman.',
          { at: 'Pertama', title: 'Dosen: 30', text: 'Satu pengecualian, satu tiket.' },
          { at: 'Bulan ke-2', title: 'Pascasarjana: 21', text: 'Pengecualian kedua di baris yang sama.' },
          { at: 'Bulan ke-4', title: 'Skripsi: 28', text: 'Perlu data status skripsi, disisipkan di dua tempat.', mood: 'down' },
          { at: 'Bulan ke-5', title: 'Ramadan', text: 'Seseorang lupa mengembalikan angkanya setelah Lebaran.', tag: 'bug baru', mood: 'down' }) },
      { id: 'benar', title: 'Bentuk yang menjawab pertanyaan keempat', body:
        p('Setelah pertanyaannya jelas, solusinya biasanya sederhana. Sebuah tabel berisi jenis anggota dan batas pinjamnya, satu layar kecil untuk petugas, dan kode yang membaca dari sana. Pertanyaan “dosen berapa hari?” berpindah dari pesan kepada programmer menjadi isian yang bisa dibaca siapa pun.',
          'Ini memakan waktu lebih lama, mungkin beberapa hari dibandingkan beberapa menit. Karena itu keputusan akhirnya tetap milikmu dan tim. Pengecualian boleh dirilis sore ini supaya dosen itu berhenti ditagih, lalu tabelnya menyusul dengan tiket yang jelas. Yang berubah: kamu tahu sedang memilih, dan bisa menyebutkan apa yang belum beres.') },
      { id: 'cukup', title: 'Kapan jawabannya cukup pendek', body:
        p('Kadang pertanyaan keempat dijawab dengan “karena rekan salah ketik”. Batasnya memang 14 untuk semua orang, dan seseorang menulis 41. Betulkan, selesai. Tidak ada pengetahuan yang hilang di sana.',
          'Jadi pertanyaan ini murah. Pada bug biasa ia menghabiskan sepuluh detik, dan kamu kembali bekerja. Pada bug yang akan kembali, sepuluh detik itu adalah selisih antara menutup satu kasus dan melihat dari mana kasus berikutnya akan datang.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w25-20-if-untuk-satu-pelanggan',
    title: 'Jarimu Sudah Mengetik “if” untuk Satu Pelanggan',
    excerpt: 'Satu pengecualian khusus bisa menyelesaikan keluhan dalam semenit. Yang perlu dilakukan di antara huruf i, huruf f, dan tombol simpan.',
    tags: ['Pemeliharaan kode', 'Akar masalah'],
    lead: 'Dua huruf dan satu kurung buka. Kursornya berkedip menunggu nama pelanggan yang akan kamu kecualikan dari aturan semua orang.',
    sections: [
      { id: 'momen', title: 'Semenit yang sangat menggoda', body:
        p('Pabrik roti memakai aplikasimu untuk mencetak surat jalan. Pagi ini agen di Cirebon marah, karena total di surat jalannya lebih tinggi daripada yang disepakati. Truknya sudah menunggu. Kamu menemukan bahwa aplikasi memakai harga daftar, sedangkan agen itu punya harga khusus sejak Januari.',
          'Kode untuk membereskannya sudah tersusun di kepalamu:') +
        pre("if (agen.nama === 'Agen Cirebon') {\n  harga = harga - 200;\n}") +
        p('Semenit lagi truknya jalan. Dan kamu tidak keliru kalau akhirnya memilihnya. Hanya saja, ada baiknya kamu tahu apa yang sedang kamu tulis.') },
      { id: 'terjadi', title: 'Yang sebenarnya masuk ke dalam kode', body:
        anatomy('Membaca satu if', 'Tiga potongan, tiga hal yang seharusnya tidak hanya diketahui oleh kode.',
          ['if (agen.nama === “Agen Cirebon”)', 'Identitas seseorang, ditulis dengan nama. Kalau namanya diganti menjadi “Agen Cirebon 1”, aturannya diam-diam mati.'],
          ['harga = harga', 'Kesepakatan dagang, yang diketahui oleh bagian penjualan dan tidak tercatat di aplikasi.'],
          ['− 200', 'Angka yang berlaku pada hari ini. Kapan berakhir? Tidak ada yang menulis.']) +
        p('Dengan kata lain, kamu sedang memindahkan sebuah perjanjian dari kepala orang penjualan ke tempat yang tidak bisa mereka lihat atau ubah. Saat harga khusus itu dinegosiasikan ulang, mereka tidak tahu harus memberi tahu siapa.') },
      { id: 'tanda', title: 'Tanda bahwa pengecualianmu menyimpan aturan', body:
        ul('Yang kamu bandingkan adalah nama atau nomor tertentu, padahal keputusannya tentang jenis.',
          'Kamu perlu bertanya kepada seseorang untuk mengetahui angkanya.',
          'Di atasnya sudah ada pengecualian lain yang bentuknya mirip.',
          'Kamu bisa membayangkan pelanggan berikutnya yang akan meminta hal yang sama.') +
        p('Kalau dua dari empat ini cocok, yang kurang di aplikasimu adalah sebuah tempat, misalnya tempat untuk menyimpan harga per agen. Pengecualian itu sedang menggantikan tempat yang belum ada.') },
      { id: 'sepuluh', title: 'Sepuluh menit sebelum menyimpannya', body:
        p('Truk tetap harus jalan, jadi pisahkan dulu dua kebutuhan: surat jalan pagi ini dan kode untuk seterusnya.') +
        ol(b('Bereskan suratnya.') + ' Kalau aplikasi mengizinkan total dikoreksi dengan catatan, lakukan. Kalau tidak, koreksi dengan tulisan tangan yang ditandatangani kedua pihak biasanya cukup untuk satu pengiriman.',
          b('Angkat tangan dari papan ketik.') + ' Hapus if itu. Kalau nanti dibutuhkan, kamu bisa mengetiknya lagi dalam semenit.',
          b('Ajukan satu pertanyaan kepada bagian penjualan.') + ' “Selain Cirebon, siapa lagi yang punya harga khusus?”',
          b('Hitung jawabannya.') + ' Satu orang dan tidak akan bertambah, atau tujuh orang dengan tiga cara menghitung?',
          b('Putuskan dan tulis alasannya.') + ' Dua kalimat di tiket.') +
        p('Pertanyaan ketiga hampir selalu mengejutkan. Di pabrik ini jawabannya: ada tujuh agen, dan enam di antaranya selama ini menerima surat jalan yang salah lalu memotong sendiri saat membayar. Tidak ada yang melapor, sebab uang yang berpindah akhirnya benar. Laporan piutangmu yang tidak pernah cocok kini punya penjelasan.') },
      { id: 'tetap', title: 'Kalau kamu tetap menulisnya', body:
        p('Ada pagi ketika pengecualian adalah pilihan yang benar. Tulislah supaya mudah ditemukan dan mudah dibuang:') +
        pre("// Harga khusus agen 118 (Cirebon), sepakat s.d. 31 Maret.\n// Ganti dengan tabel harga per agen: tiket 442.\nif (agen.id === 118) harga -= 200;") +
        p('Bandingkan dengan versi pertama. Identitasnya memakai nomor, sumber aturannya disebut, tanggal akhirnya terlihat, dan penggantinya punya alamat. Waktu mengetiknya bertambah setengah menit.') +
        quote('“Truk sudah jalan. Untuk sementara harga Cirebon kutulis langsung di kode, berlaku sampai 31 Maret. Enam agen lain ternyata juga perlu, jadi tabel harga per agen kukerjakan mulai Senin.”') },
      { id: 'batas', title: 'Pengecualian yang memang pengecualian', body:
        p('Tidak semua if perlu dicurigai. Perilaku yang berbeda untuk akun uji, untuk server percobaan, atau untuk versi aplikasi yang sudah tidak didukung memang pantas ditulis sebagai cabang. Yang membedakan: alasannya bersifat teknis, dan kamulah pemilik keputusannya.',
          'Yang perlu ditahan adalah cabang yang berisi keputusan orang lain. Kalau bagian penjualan bisa mengubah pikirannya besok tanpa kamu tahu, keputusan itu butuh tempat yang bisa mereka jangkau sendiri.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w25-21-perbaikan-adalah-jawaban-atas-apa',
    title: 'Setiap Perbaikan adalah Jawaban. Pertanyaannya Apa?',
    excerpt: 'Baris yang kamu tambahkan sering menjawab hal yang tidak pernah ditanyakan oleh aplikasi. Empat jenis jawaban, dan arti masing-masing.',
    tags: ['Akar masalah', 'Cara berpikir'],
    lead: 'Di dapur sebuah rumah makan ada tiga sakelar. Di atas yang tengah menempel selotip bertuliskan “JANGAN DIMATIKAN”. Seseorang pernah punya masalah, dan selotip itulah perbaikannya.',
    sections: [
      { id: 'selotip', title: 'Membaca selotip', body:
        p('Selotip itu bekerja. Sejak ditempel, tidak ada lagi yang mematikan lemari pendingin pada malam hari. Namun coba tanyakan kenapa selotip itu harus ada. Jawabannya: sakelar lemari pendingin berdampingan dengan sakelar lampu, dengan bentuk yang sama. Orang yang pulang paling akhir meraba dinding dalam gelap.',
          'Selotip menjawab pertanyaan “yang mana yang tidak boleh ditekan?”. Pertanyaan itu ada karena instalasinya tidak pernah membedakan keduanya. Selama instalasinya begitu, dapur ini bergantung pada selembar selotip, dan selotip bisa lepas.') },
      { id: 'prinsip', title: 'Prinsipnya', body:
        p('Setiap perbaikan membawa informasi baru ke dalam sistem. Sebelumnya aplikasi tidak tahu sesuatu, sekarang ia tahu, setidaknya untuk satu keadaan. Maka cara tercepat menemukan penyebab yang masih tinggal adalah bertanya: ' + b('informasi apa yang kubawa masuk lewat baris ini, dan kenapa aplikasi tidak memilikinya sejak awal?'),
          'Jawabannya biasanya jatuh ke salah satu dari empat kelompok.') +
        table(['Yang kamu bawa', 'Contoh perbaikan', 'Yang masih kurang'],
          ['Ketelitian', 'Tanda kurang menjadi lebih', 'Tidak ada, cukup'],
          ['Data', 'Batas berat untuk satu kurir', 'Kolom atau tabel untuk menyimpannya'],
          ['Pemeriksaan', 'Menolak jumlah pesanan nol', 'Penjagaan di semua pintu masuk'],
          ['Aturan', 'Siapa boleh membatalkan', 'Kesepakatan yang tertulis dan pemiliknya']) },
      { id: 'contoh', title: 'Contoh: paket yang ditolak kurir', body:
        p('Sebuah toko tanaman mengirim pot lewat beberapa kurir. Suatu hari kurir menolak paket karena terlalu berat. Kamu menambahkan aturan: untuk kurir itu, pesanan di atas 20 kilogram dibagi dua. Keluhannya hilang.',
          'Sekarang baca barismu. Informasi yang kamu bawa: kurir ini punya batas 20 kilogram. Kenapa aplikasi tidak tahu? Karena kurir disimpan hanya sebagai nama, tanpa batas berat, ukuran, atau wilayah layanan. Artinya kurir lain juga punya batas yang belum kalian ketahui, dan mereka akan memberitahukannya dengan cara yang sama: menolak paket.') +
        fig('Dari baris ke hal yang belum ada', 'Panah terakhir yang sering dilewati.',
          row(node('Keluhan', 'Paket ditolak'), arr(), node('Perbaikan', 'Bagi dua di atas 20 kg'), arr('bawa apa?'), node('Informasi', 'Batas berat kurir'), arr('kenapa tak ada?'), node('Yang tinggal', 'Kurir tanpa data batas', true))) },
      { id: 'kuat', title: 'Kenapa pertanyaan ini bekerja', body:
        p('Pertanyaan “apa akar masalahnya?” terlalu luas untuk dijawab orang yang lelah. Kamu bisa memulai dari mana saja dan berakhir di mana saja. Sebaliknya, baris perbaikanmu adalah benda yang nyata. Ia pendek, ada di layar, dan kamu baru saja menulisnya, jadi kamu masih ingat dari mana setiap bagiannya berasal.',
          'Kamu juga tidak perlu membela diri. Pertanyaannya menyangkut aplikasi, sehingga jawabannya jarang berupa nama orang. “Karena kurir tidak punya kolom batas berat” bisa langsung dikerjakan. “Karena rekan kurang teliti” hanya menghasilkan suasana yang tidak enak.') },
      { id: 'tim', title: 'Dipakai saat memeriksa kode orang lain', body:
        p('Pertanyaan yang sama berguna ketika kamu menerima perubahan dari rekan. Daripada menulis “ini tambalan”, tanyakan: “Angka 20 ini kita dapat dari mana? Kurir lain punya juga?” Rekanmu mungkin sudah tahu dan bisa menjelaskan pilihannya. Mungkin juga ia belum terpikir, dan kalian menemukannya bersama.') +
        quote('“Perubahannya sudah jelas. Satu pertanyaan: kalau besok ada kurir baru, siapa yang akan ingat untuk menambahkan batasnya di sini?”') },
      { id: 'retak', title: 'Di mana ia tidak membantu', body:
        p('Ada perbaikan yang justru menghapus baris. Kode ganda dibuang, langkah berlebih dihilangkan. Untuk itu pertanyaannya dibalik: kenapa baris yang kuhapus pernah dianggap perlu? Kalau tidak tahu, cari dulu, sebab mungkin ia menjaga sesuatu yang belum terlihat.',
          'Pertanyaan ini juga bisa menyeretmu membangun terlalu banyak. Toko tanaman dengan satu kurir tidak butuh tabel batas berat. Satu konstanta bernama sudah cukup. Mengetahui apa yang kurang tidak otomatis berarti harus segera dibangun. Kadang hasil terbaiknya adalah satu kalimat di tiket: “Kalau kita menambah kurir kedua, mulai dari sini.”') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w25-22-tidak-harus-lima-kali-bertanya',
    title: 'Mitos: Akar Masalah Selalu Ada di “Mengapa” Kelima',
    excerpt: 'Bertanya berulang kali memang berguna, tetapi jumlahnya tidak ajaib. Cara mengenali jawaban yang layak dijadikan tempat berhenti.',
    tags: ['Akar masalah', 'Cara berpikir'],
    lead: 'Di pertanyaan keempat, rapat itu sudah punya jawaban yang bagus. Karena formulirnya menyediakan lima kotak, seseorang mengisi kotak terakhir dengan “kurangnya kesadaran”.',
    sections: [
      { id: 'asal', title: 'Angka yang lahir sebagai kebiasaan', body:
        p('Teknik bertanya “mengapa” lima kali dikenal luas dari dunia manufaktur, terutama dari Toyota. Angka lima di sana berfungsi sebagai dorongan: jangan puas dengan jawaban pertama. Setelah menyebar ke mana-mana, dorongan itu berubah menjadi formulir dengan lima kotak, dan kotak punya cara halus untuk memaksa.',
          'Mitos ini terasa benar karena memberi kepastian. Bertanya tanpa batas melelahkan, sedangkan lima bisa dihitung. Kamu tahu kapan selesai, dan orang yang memeriksa laporanmu juga tahu.') },
      { id: 'dua-arah', title: 'Meleset ke dua arah', body:
        p('Jumlah yang dipatok membuatmu berhenti di tempat yang keliru, kadang terlalu cepat dan kadang terlalu jauh. Lihat contoh bus antarjemput karyawan yang berkali-kali meninggalkan penumpang di satu halte.') +
        table(['Mengapa', 'Jawaban', 'Bisa diubah?'],
          ['1. Penumpang tertinggal?', 'Bus lewat sebelum jam yang tertera', 'Belum jelas caranya'],
          ['2. Lewat lebih awal?', 'Rutenya lancar, dan sopir tidak menunggu', 'Bisa, tetapi bergantung pada ingatan'],
          ['3. Tidak menunggu?', 'Layar sopir hanya menampilkan halte berikutnya, tanpa jam berangkat', b('Ya, dan mencegah kasus lain')],
          ['4. Jamnya tidak ada?', 'Dulu bus hanya punya satu halte', 'Menjelaskan sejarah'],
          ['5. Tidak diperbarui?', 'Orang lupa kalau kebutuhan berubah', 'Tidak ada yang bisa dikerjakan']) +
        p('Jawaban paling berguna ada di baris ketiga. Baris keempat menarik sebagai cerita. Baris kelima benar untuk seluruh umat manusia, dan karena itu tidak membantu siapa pun di halte. Kalau laporan mengambil “akar” dari baris terakhir, tindak lanjutnya akan berbunyi “meningkatkan koordinasi”.') },
      { id: 'biaya', title: 'Yang hilang karena mengejar angka', body:
        receipt('Struk: lima kotak yang harus terisi', 'Contoh ongkos, ditulis dengan kata-kata.', 'laporan rapi, halte tetap sama',
          ['Kotak kelima yang dipaksakan', 'jawaban abstrak'],
          ['Penyebab kedua yang tidak muat di formulir', 'terlewat'],
          ['Orang yang namanya muncul di kotak ketiga', 'enggan bicara lagi'],
          ['Pertemuan berikutnya', 'dianggap formalitas']) +
        p('Penyebab kedua itu penting. Satu kejadian sering lahir dari dua hal yang bertemu: bus lebih awal, dan aplikasi penumpang tidak menunjukkan posisi bus. Rangkaian tunggal berisi lima anak tangga memaksamu memilih salah satu. Kalau di satu titik ada dua jawaban yang sama-sama benar, buat dua cabang.') },
      { id: 'ganti', title: 'Aturan berhenti yang lebih baik', body:
        p('Ganti hitungan dengan dua syarat. Berhentilah di jawaban yang memenuhi keduanya:') +
        ol(b('Kamu atau timmu bisa mengubahnya.') + ' Menampilkan jam berangkat bisa dikerjakan. Mengubah sifat pelupa tidak.',
          b('Mengubahnya mencegah kasus lain yang belum terjadi.') + ' Layar yang memuat jam menolong semua halte dan semua sopir, termasuk yang baru mulai bekerja besok.') +
        fig('Boleh berhenti di sini?', 'Kalau jawaban pertanyaan pertama tidak, kamu mungkin sudah terlalu jauh. Mundur satu langkah.',
          row(node('Jawaban terakhir', 'Tulis dengan satu kalimat'), arr(), ask('Bisa kita ubah?'), arr('ya'), ask('Mencegah kasus lain?'), arr('ya'), node('Berhenti', 'Kerjakan di sini', true))) +
        p('Kalau syarat pertama terpenuhi dan yang kedua belum, tanyakan sekali lagi. Kalau yang pertama tidak terpenuhi, kamu sudah melewati tempatnya. Tangga ini boleh dituruni.') },
      { id: 'jumlah', title: 'Berapa kali biasanya', body:
        p('Bug salah ketik selesai di pertanyaan pertama atau kedua. Bug yang menyangkut data yang tidak dimiliki aplikasi sering terbuka di pertanyaan ketiga atau keempat. Kejadian besar yang melibatkan beberapa tim bisa butuh lebih banyak, dengan beberapa cabang. Tidak ada angka yang perlu dibela.',
          'Yang lebih berpengaruh daripada jumlahnya adalah mutu jawabannya. Setiap jawaban sebaiknya sudah diperiksa, sebab satu anak tangga yang diisi dugaan membuat semua anak tangga sesudahnya berdiri di udara. Tiga jawaban yang terbukti mengalahkan lima jawaban yang terdengar masuk akal.') },
      { id: 'benar', title: 'Kapan lima kotak itu berguna', body:
        p('Untuk tim yang selalu berhenti di jawaban pertama, formulir berisi lima kotak bisa menjadi roda bantu yang baik. Ia memberi izin untuk bertanya lagi tanpa dianggap rewel. Beberapa kali latihan sudah cukup supaya orang merasakan bedanya jawaban dangkal dan jawaban yang bisa dikerjakan.',
          'Setelah itu, lepaskan rodanya. Kosongkan kotak yang tidak perlu dan tambahkan cabang yang tidak disediakan. Laporan dengan tiga anak tangga dan satu perubahan nyata di layar sopir akan lebih dihargai oleh orang yang menunggu di halte.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w25-23-menulis-tangga-mengapa',
    title: 'Menulis Tangga “Mengapa” Langsung di Tiket',
    excerpt: 'Empat langkah untuk mencatat rangkaian sebab, lengkap dengan buktinya, lalu menandai di anak tangga mana perbaikanmu bekerja.',
    tags: ['Akar masalah', 'Manajemen tiket'],
    lead: 'Peserta lomba lari sudah membayar, tetapi email konfirmasinya tidak pernah datang. Kita akan menuruni kejadian itu satu anak tangga demi satu, dan menuliskan setiap pijakannya.',
    sections: [
      { id: 'bentuk', title: 'Bentuk catatannya', body:
        p('Tangga ini ditulis di badan tiket, dari atas ke bawah. Anak tangga paling atas adalah yang dilihat pengguna. Semakin ke bawah, semakin dekat ke hal yang belum ada. Setiap anak tangga memuat dua bagian: jawaban dan bukti. Tanpa bukti, beri tanda “dugaan”.') +
        quote('Terlihat: [apa yang dialami pengguna]', '1. Karena [jawaban]. Bukti: [log, data, percobaan].', '2. Karena [jawaban]. Bukti: …', '3. Karena [jawaban]. Bukti: …', 'Perbaikan bekerja di anak tangga nomor […]. Yang masih terbuka: […]') },
      { id: 'atas', title: 'Langkah 1: tulis yang dilihat orangnya', body:
        p('Gunakan kata-kata pengguna, lengkap dengan akibatnya. “Peserta nomor 0412 sudah membayar pada 3 Mei dan tidak menerima email konfirmasi. Ia khawatir namanya tidak terdaftar.” Hindari menulis “email service error” di baris ini. Itu sudah jawaban, dan kamu belum memeriksanya.',
          'Baris atas yang baik juga bisa dipakai untuk menguji hasil akhirnya. Setelah semua beres, peserta seperti nomor 0412 harus menerima email, atau setidaknya tidak perlu khawatir.') },
      { id: 'turun', title: 'Langkah 2 dan 3: turun dengan bukti', body:
        p('Setiap jawaban menjadi pertanyaan untuk anak tangga berikutnya. Berikut hasil lengkap untuk kasus ini:') +
        stack('Tangga untuk email yang hilang', 'Dibaca dari atas ke bawah. Bagian “tanpa ini” menunjukkan apa yang terus terjadi kalau anak tangga itu dibiarkan.',
          { name: '1. Pengiriman ditolak', does: 'Bukti: log penyedia email menulis “alamat tidak sah” pukul 10.42.', without: 'peserta 0412 tidak menerima apa-apa' },
          { name: '2. Alamatnya diakhiri spasi', does: 'Bukti: kolom email di basis data punya satu karakter lebih panjang.', without: 'semua orang yang menempel alamat dari HP bisa terkena' },
          { name: '3. Formulir menyimpan apa adanya', does: 'Bukti: tidak ada pemangkasan maupun pemeriksaan sebelum disimpan.', without: 'nama dan nomor telepon punya masalah serupa' },
          { name: '4. Tidak ada yang diberi tahu', does: 'Bukti: 11 kegagalan lain di log sejak April, tidak ada tiketnya.', without: 'kegagalan jenis apa pun hanya diketahui dari keluhan' }) +
        p('Anak tangga keempat sebenarnya cabang. Pertanyaannya berganti dari “mengapa gagal” menjadi “mengapa kita baru tahu sekarang”. Pada hampir semua bug, cabang ini layak dibuka satu kali.') },
      { id: 'berhenti', title: 'Langkah 4: berhenti pada sesuatu yang belum ada', body:
        p('Kamu boleh berhenti ketika jawabannya berupa data, pemeriksaan, atau aturan yang belum ada. Di sini ada dua: pemeriksaan alamat saat disimpan, dan pemberitahuan ketika pengiriman gagal. Melanjutkan ke “karena waktu itu dikejar tenggat” mungkin benar, dan tidak menghasilkan pekerjaan untuk tiket ini.') },
      { id: 'tandai', title: 'Tandai tempat perbaikanmu', body:
        p('Inilah bagian yang membuat tangga berbeda dari sekadar penjelasan. Tulis di mana perbaikanmu bekerja, lalu akui yang di bawahnya.') +
        table(['Perbaikan', 'Bekerja di', 'Yang masih terbuka'],
          ['Kirim ulang ke 0412 dengan alamat bersih', 'Anak tangga 1', '2, 3, 4, dan sebelas orang lain'],
          ['Pangkas spasi untuk semua data lama', 'Anak tangga 2', '3 dan 4'],
          ['Pangkas dan periksa saat disimpan', 'Anak tangga 3', '4, serta data lama'],
          ['Peringatan bila ada email gagal', 'Anak tangga 4', 'Penyebab kegagalan lain, tetapi kini kelihatan']) +
        p('Untuk lomba yang tinggal dua minggu lagi, pilihan yang wajar mungkin: kirim ulang ke dua belas orang hari ini, pangkas saat disimpan besok, dan peringatan dibuatkan tiket. Tangganya tidak memaksamu mengerjakan semua. Ia menunjukkan apa yang kamu tinggalkan.') +
        checks('Sebelum tiketnya ditutup',
          'Baris atas memakai kata-kata pengguna.',
          'Setiap anak tangga punya bukti atau ditandai dugaan.',
          'Anak tangga terbawah menyebut sesuatu yang belum ada.',
          'Letak perbaikan sudah ditandai.',
          'Yang masih terbuka punya tiket atau alasan.') },
      { id: 'batas', title: 'Jaga supaya tetap ringan', body:
        p('Menulis tangga seperti ini butuh sekitar sepuluh menit setelah bugnya dipahami. Untuk salah ketik, satu baris sudah cukup dan tangga hanya akan terlihat berlebihan. Pakai untuk bug yang menyangkut uang, data, atau yang pernah datang sebelumnya.',
          'Kalau di satu anak tangga kamu tidak punya bukti dan tidak bisa mendapatkannya, tulis saja begitu. “Dugaan: alamat ditempel dari aplikasi catatan” adalah keterangan yang jujur. Orang berikutnya akan tahu persis di pijakan mana ia harus menguji sebelum turun lebih jauh.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w25-24-pengecualian-yang-masih-tinggal',
    title: 'Pengecualian Khusus yang Masih Tinggal di Kodemu',
    excerpt: 'Satu if untuk satu pelanggan, satu kota, atau satu HP. Kunjungi lagi baris itu dengan beberapa pertanyaan dan lihat apa yang ia jaga.',
    tags: ['Refleksi', 'Pemeliharaan kode'],
    lead: 'Di suatu berkas yang jarang dibuka, ada baris yang menyebut nama orang yang mungkin sudah lama tidak memakai aplikasimu. Baris itu masih dijalankan setiap hari.',
    sections: [
      { id: 'temukan', title: 'Pilih satu yang kamu ingat', body:
        p('Ingat satu perbaikan yang kamu selesaikan dengan pengecualian: untuk satu pelanggan, satu cabang salon, satu merek HP, satu hari tertentu. Kalau tidak ada yang terlintas, cari nama kota atau nama pelanggan terbesarmu di dalam kode. Nama diri di dalam kode jarang muncul tanpa cerita.',
          'Buka barisnya dan baca seolah kamu orang baru. Apakah kamu bisa menebak alasannya tanpa bertanya kepada siapa pun?') },
      { id: 'wawancara', title: 'Wawancarai barisnya', body:
        ol(b('Kamu melindungi siapa?') + ' Seorang pelanggan yang marah, laporan yang harus benar malam itu, atau dirimu dari pekerjaan yang lebih besar?',
          b('Orang itu masih ada?') + ' Masih berlangganan, masih memakai HP itu, masih punya kesepakatan itu?',
          b('Siapa saja yang tahu kamu ada?') + ' Kalau hanya satu orang, apa yang terjadi saat ia pindah kerja?',
          b('Kenapa kamu harus ditulis?') + ' Sebut hal yang tidak diketahui aplikasi, sehingga manusia harus memberitahukannya lewat kode.',
          b('Kalau kamu dihapus sore ini, siapa yang menelepon?')) +
        p('Pertanyaan keempat biasanya yang paling sepi. Pada hari baris itu ditulis, tidak ada waktu untuk mengajukannya. Hari ini ada, karena tidak ada yang sedang marah.') },
      { id: 'baca', title: 'Membaca hasil wawancaranya', body:
        table(['Yang kamu temukan', 'Langkah yang masuk akal'],
          ['Orangnya sudah tidak ada', 'Hapus, catat alasannya, amati beberapa hari'],
          ['Orangnya ada, kesepakatannya sudah berubah', 'Tanyakan aturan yang berlaku. Mungkin selama ini hasilnya salah'],
          ['Ada tiga pengecualian lain di dekatnya', 'Yang kurang adalah data. Rancang tempatnya'],
          ['Tidak ada yang tahu alasannya', 'Jangan hapus dulu. Catat setiap kali baris itu terpakai, lalu putuskan'],
          ['Masih benar dan memang tunggal', 'Biarkan, beri komentar yang layak']) +
        p('Baris keempat sering membuat orang kesal, lalu menghapus dengan berani. Tahan sebentar. Pengecualian yang tidak dikenali siapa pun kadang menjaga satu cabang salon yang sistem kasirnya memang berbeda, dan pemiliknya hanya datang setiap akhir bulan.') },
      { id: 'pola', title: 'Lihat kebiasaanmu sendiri', body:
        p('Satu pengecualian menceritakan satu hari yang sibuk. Beberapa pengecualian menceritakan kebiasaan. Coba perhatikan kapan kamu menulisnya. Menjelang pulang? Ketika pelanggannya paling besar? Ketika kodenya milik orang lain dan kamu enggan menyentuh bagian dalamnya?') +
        cycle('Lingkaran pengecualian', 'Setiap putaran terasa menghemat waktu. Lingkarannya terputus di langkah keempat.', 'if',
          ['Keluhan khusus', 'Satu orang mengalami hal yang tidak dialami lainnya.'],
          ['Pengecualian', 'Ditulis dalam beberapa menit, keluhannya reda.'],
          ['Terlupakan', 'Tidak ada catatan, sebab rasanya sepele.'],
          ['Kasus serupa', 'Datang dari orang lain. Di sini kamu bisa bertanya, atau menulis if yang berikutnya.']) +
        p('Mengetahui pemicunya lebih berguna daripada berjanji tidak akan mengulang. Kalau kamu selalu melakukannya menjelang pulang, mungkin yang kamu butuhkan adalah izin untuk menunda sampai pagi.') },
      { id: 'adil', title: 'Bersikap adil kepada penulisnya', body:
        p('Kalau baris itu milikmu, ingat keadaan saat menulisnya. Kamu mungkin menyelamatkan hubungan dengan pelanggan penting, dan itu pekerjaan yang baik. Kalau milik rekan, mulailah dengan pertanyaan. Ia menyimpan keterangan yang tidak ada di tempat lain, dan ia akan membagikannya lebih mudah kalau tidak merasa sedang diadili.') +
        quote('“Aku menemukan pengecualian untuk cabang Bogor. Waktu itu ceritanya bagaimana? Aku ingin tahu apakah masih perlu atau bisa jadi pengaturan biasa.”') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Tulis satu kalimat di atas baris itu, dengan bentuk: “Ada karena aplikasi belum tahu ___.” Hanya itu. Kalimatnya akan menuntutmu menemukan jawaban pertanyaan keempat, dan sekali ditulis, ia menunjukkan pekerjaan yang sebenarnya kepada siapa pun yang lewat.',
          'Kalau kamu menemukan bahwa titik-titiknya sama untuk beberapa pengecualian, kamu baru saja menemukan fitur yang diminta aplikasimu selama ini. Permintaannya selalu datang dengan nama pelanggan yang berbeda, sehingga tidak pernah terdengar sebagai satu permintaan.') },
    ],
  },
];
