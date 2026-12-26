import { p, ul, ol, b, quote, table, vs, checks, story, chat, hub, anatomy, quad, receipt, dots, fig, row, node, arr } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w04-13-selesai-menurut-siapa',
    title: 'Selesai Menurut Siapa? Satu Fitur, Lima Garis Akhir',
    excerpt: 'Programmer, penguji, barista, pemilik, dan pelanggan memakai kata selesai yang sama untuk lima keadaan berbeda. Kenali garis akhir masing-masing.',
    tags: ['Kerja tim', 'Komunikasi'],
    lead: 'Dalam lomba lari, semua pelari melihat pita yang sama di ujung lintasan. Dalam pekerjaan membuat aplikasi, setiap orang memasang pitanya sendiri, lalu heran kenapa yang lain belum berhenti atau sudah pulang duluan.',
    sections: [
      { id: 'kedai', title: 'Tukar poin di kedai kopi', body:
        p('Sebuah kedai kopi menambahkan fitur tukar poin di aplikasinya. Sepuluh poin menjadi satu kopi gratis. Di rapat pagi kamu berkata, “Fitur tukar poin sudah selesai.” Semua orang mengangguk dan lanjut ke topik berikutnya.',
          'Siangnya, pemilik kedai mengunggah pengumuman. Sorenya, barista di cabang kedua menolak pelanggan karena tidak tahu cara memeriksa kode penukaran. Malamnya kamu membaca ulasan bintang satu, dan merasa ada yang tidak adil. Pagi tadi kan tidak ada yang keberatan.',
          'Kalau dirunut, setiap orang bertindak wajar. Pemilik mengumumkan sesuatu yang ia dengar sudah selesai. Barista menolak kode yang belum pernah diperlihatkan kepadanya. Pelanggan marah karena dijanjikan kopi. Tidak ada satu pun yang bisa kamu tunjuk sebagai penyebab, dan itu petunjuk bahwa masalahnya ada pada kata yang mereka pakai bersama.') },
      { id: 'lima', title: 'Tanyakan, dan kamu mendapat lima jawaban', body:
        p('Kalau kamu berkeliling dan bertanya kapan fitur tukar poin disebut selesai, jawabannya kira-kira begini:') +
        hub('Lima garis akhir', 'Semuanya masuk akal dari tempat orang itu berdiri.', 'Selesai', 'tukar poin',
          ['Programmer', 'Kodenya sudah digabung, tidak ada error'],
          ['Penguji', 'Poin kurang dan kode kedaluwarsa sudah dicoba'],
          ['Barista', 'Tahu harus menekan apa saat pelanggan datang'],
          ['Pemilik', 'Pelanggan lama datang lebih sering'],
          ['Pelanggan', '“Kopiku jadi, poinku tidak hilang percuma”']) +
        p('Jawaban pelanggan paling pendek dan paling sulit dipenuhi. Di dalamnya ada kode yang harus terbaca, barista yang harus paham, dan poin yang harus kembali kalau penukarannya gagal.',
          'Coba perhatikan juga siapa yang paling jarang ditanya. Programmer dan penguji hadir di rapat, pemilik juga. Barista sedang bekerja di balik mesin kopi, dan pelanggan tidak tahu ada rapat. Dua garis akhir yang paling dekat dengan kopi yang benar-benar jadi adalah dua yang tidak terwakili.') },
      { id: 'kenapa', title: 'Kenapa garisnya bisa sejauh itu', body:
        p('Setiap orang menaruh garis akhir di titik ketika ' + b('pekerjaannya sendiri') + ' tidak lagi diperlukan. Bagimu itu saat kode digabung, karena setelahnya tidak ada lagi yang harus kamu ketik. Bagi barista, saat itu pekerjaannya bahkan belum dimulai.',
          'Tidak ada yang egois di sini. Kamu melihat pekerjaan melalui bagian yang kamu sentuh, dan bagian orang lain tampak seperti urusan kecil yang akan beres sendiri. Kata selesai lalu menyembunyikan perbedaan itu dengan rapi, sebab ia terdengar lengkap tanpa keterangan apa pun.',
          'Papan tugas memperkuatnya. Kolom terakhir hanya berisi satu kata. Kamu memindahkan tiket ke sana dengan artimu, sedangkan pemilik membacanya dengan artinya.') },
      { id: 'terdengar', title: 'Yang diucapkan dan yang didengar', body:
        vs('Satu kalimat, telinga yang berbeda', 'Yang kamu maksud', 'Yang didengar',
          ['Kodenya sudah digabung', 'Pemilik: “boleh diumumkan”'],
          ['Di server uji sudah bisa', 'Barista: “berlaku mulai hari ini”'],
          ['Tidak ada error', 'Pelanggan: “poinku aman”']) +
        p('Kolom kanan itulah yang menggerakkan orang. Pemilik tidak mengunggah pengumuman karena kodemu. Ia mengunggahnya karena arti yang ia dengar. Kerugiannya datang dari tindakan yang diambil atas arti yang salah, dan pada saat itu kalimatmu sudah lama lewat.') },
      { id: 'urutkan', title: 'Pakai kelimanya, dengan nama masing-masing', body:
        p('Kamu tidak perlu memilih siapa yang paling benar. Garis-garis itu bisa berjajar sebagai tahap, asalkan setiap tahap punya nama.') +
        table(['Tahap', 'Siapa yang memastikan', 'Yang boleh dilakukan setelahnya'],
          ['Selesai dikodekan', 'Programmer', 'Penguji mulai mencoba'],
          ['Selesai diuji', 'Penguji', 'Dibuka untuk satu cabang'],
          ['Siap dilayani', 'Barista cabang itu', 'Dibuka untuk semua cabang'],
          ['Siap diumumkan', 'Pemilik', 'Unggah pengumuman'],
          ['Terbukti berguna', 'Pemilik, setelah beberapa minggu', 'Lanjutkan, ubah, atau hentikan']) +
        p('Kolom paling kanan yang membuat tabel ini berguna. Nama tahap mudah dilupakan, sedangkan izin untuk bertindak langsung terasa akibatnya. Kalau kamu hanya punya waktu untuk menyepakati satu hal, sepakati kapan sesuatu boleh diumumkan.') },
      { id: 'batas', title: 'Seberapa jauh kamu harus menunggu', body:
        p('Tidak semua garis harus dilewati sebelum tiketmu ditutup. Kalau tiket baru boleh ditutup setelah pelanggan datang lebih sering, tidak akan ada yang selesai sampai akhir tahun. Dampak perlu dilihat, dan tempatnya bisa di catatan terpisah dengan tanggal pemeriksaan.',
          'Untuk pekerjaan kecil, lima tahap jelas berlebihan. Mengganti foto menu cukup melewati satu orang yang memastikan fotonya benar. Tim berdua juga bisa menyelesaikannya dengan obrolan sebentar.',
          'Yang perlu dijaga adalah kebiasaan bertanya balik. Setiap kali kamu mendengar “sudah selesai”, termasuk dari mulutmu sendiri, tambahkan dua kata: menurut siapa? Pada fitur tukar poin, pertanyaan itu akan membawamu ke meja barista sebelum pelanggan pertama sampai di sana.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w04-14-semua-mengangguk-di-rapat',
    title: 'Semua Mengangguk Saat Kamu Bilang Selesai. Lalu?',
    excerpt: 'Rapat berjalan mulus dan tidak ada yang bertanya. Anggukan yang terlalu cepat adalah tanda awal bahwa setiap orang membawa pulang arti yang berbeda.',
    tags: ['Rapat', 'Komunikasi'],
    lead: 'Kamu melaporkan fiturmu selesai. Enam kepala mengangguk, tidak ada pertanyaan, rapat bubar lebih cepat dari jadwal. Kalau rasanya terlalu mulus, mungkin memang begitu.',
    sections: [
      { id: 'momen', title: 'Ruang rapat koperasi, Rabu pagi', body:
        p('Bayangkan koperasi simpan pinjam yang sedang membuat pengajuan pinjaman lewat HP. Kamu berkata, “Pengajuan pinjaman sudah selesai.” Ketua mengangguk. Bagian kredit mengangguk. Bendahara mencatat sesuatu.',
          'Rapat pindah ke pembahasan lain. Tidak ada yang berbohong dan tidak ada yang keberatan. Setiap orang membawa pulang rencana yang disusun dari satu kata itu.') +
        story('Yang terjadi setelah pintu ditutup', 'Contoh. Semua langkah ini masuk akal bagi orang yang melakukannya.',
          { at: '10.05', title: 'Ketua mengabari anggota', text: 'Pesan siaran: mulai besok pinjaman bisa diajukan dari HP.' },
          { at: '10.20', title: 'Bagian kredit menunggu', text: 'Mereka mengira akan ada pelatihan dulu sebelum dibuka.' },
          { at: '11.00', title: 'Bendahara menyiapkan dana', text: 'Ia menghitung pencairan dengan jadwal lama.' },
          { at: '13.30', title: 'Kamu membaca pesan siaran', text: 'Fiturnya masih di server uji, dan layar persetujuan belum dibuat.', mood: 'down' }) },
      { id: 'terjadi', title: 'Apa arti anggukan itu', body:
        p('Anggukan biasanya berarti “aku tidak punya masalah dengan kalimat itu”. Jarang sekali berarti “aku tahu persis keadaan yang kamu maksud”. Dari depan ruangan keduanya terlihat sama.',
          'Bertanya juga ada harganya. Orang yang berkata “maksudnya selesai bagaimana?” berisiko terdengar tidak mengikuti, apalagi di depan ketua. Jadi keraguan kecil disimpan sendiri, dan masing-masing berharap ada orang lain yang menanyakannya.',
          'Kecepatan rapat ikut memperparah. Laporan yang terdengar beres biasanya hanya diberi waktu setengah menit, lalu perhatian pindah ke masalah yang belum beres. Akibatnya, topik yang paling banyak menimbulkan tindakan justru paling sedikit dibicarakan.') },
      { id: 'tanda', title: 'Tanda awal yang bisa kamu tangkap', body:
        ul('Tidak ada yang bertanya tentang tanggal, padahal fitur itu menyentuh pekerjaan mereka.',
          'Seseorang langsung menyebut kegiatan lanjutan: pengumuman, pelatihan, undangan. Berarti ia sudah melompat ke garis akhirnya.',
          'Kamu sendiri menambahkan kata “pada dasarnya” atau “tinggal sedikit” dalam hati, tetapi tidak mengucapkannya.',
          'Orang yang paling terdampak tidak ada di ruangan.') +
        p('Tanda ketiga paling mudah diandalkan karena terjadi di kepalamu sendiri. Kalau ada keterangan yang kamu telan, ucapkan. Keterangan itulah yang dibutuhkan ruangan.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah rapat', body:
        p('Kamu tidak perlu mengumpulkan orang lagi. Berkelilinglah, atau kirim pesan pendek satu per satu, dengan pertanyaan yang sama: ' + b('“Setelah dengar fiturnya selesai, kamu mau melakukan apa?”') ,
          'Pertanyaan ini lebih tajam daripada menanyakan arti selesai. Orang kesulitan mendefinisikan kata, tetapi mudah menyebut rencananya. Dari rencana itu, artinya kelihatan.') +
        table(['Jawaban', 'Arti selesai baginya', 'Yang kamu katakan'],
          ['“Mau kukabari anggota.”', 'Boleh dipakai umum', '“Tahan dulu, belum dibuka.”'],
          ['“Menunggu diajari.”', 'Siap dilatihkan', '“Kamis kutunjukkan versi ujinya.”'],
          ['“Menyiapkan dana.”', 'Pengajuan mulai masuk', '“Belum minggu ini. Kukabari tanggalnya.”']) +
        p('Mulailah dari orang yang tindakannya paling sulit ditarik kembali. Di koperasi, itu ketua yang memegang daftar siaran anggota. Setelah pesan terkirim ke semua anggota, penjelasanmu selalu datang sebagai ralat.',
          'Setelah ketua, temui bendahara, lalu bagian kredit. Catat jawaban mereka apa adanya, sebab kalimat itu akan kamu perlukan ketika menyusun laporan berikutnya. Kalau dua orang menyebut rencana yang saling bertabrakan, pertemukan mereka sebentar. Kamu tidak harus menjadi penerjemah di antara keduanya.') },
      { id: 'terlambat', title: 'Kalau pengumumannya sudah keluar', body:
        p('Bantu dulu orang yang mengumumkan, sebab ia yang akan menerima pertanyaan. Berikan kalimat yang bisa langsung ia kirim:') +
        quote('“Pengajuan pinjaman lewat HP sedang dicoba bersama beberapa anggota. Untuk sementara, pengajuan tetap lewat kantor. Tanggal pembukaannya akan kami kabarkan di grup ini.”') +
        p('Setelah itu baru perbaiki sumbernya. Katakan kepada tim bahwa kalimatmu tadi pagi kurang lengkap, dan sebutkan versi lengkapnya. Kamu tidak perlu mengambil semua kesalahan. Cukup tunjukkan bahwa kata itu punya lebih dari satu arti di ruangan tersebut.') },
      { id: 'lain-kali', title: 'Kalimat untuk rapat berikutnya', body:
        p('Lain kali, sebutkan keadaannya bersama batasnya: “Pengajuan sudah bisa dicoba di server uji. Layar persetujuan belum ada. Jadi jangan diumumkan dulu.” Tiga kalimat pendek, sekitar sepuluh detik.',
          'Tidak setiap laporan butuh perlakuan ini. Kalau semua yang hadir mengerjakan kode yang sama setiap hari, “selesai” mungkin sudah punya arti yang mapan di antara kalian. Begitu ada satu orang dari luar lingkaran itu, sepuluh detik tambahan tadi layak dikeluarkan.',
          'Lalu perhatikan apa yang terjadi. Bila ada yang mengangkat alis dan berkata, “Oh, belum bisa dipakai?”, kamu baru saja menemukan pesan siaran yang tidak jadi terkirim.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w04-15-kata-sama-janji-berbeda',
    title: 'Kata yang Sama, Janji yang Berbeda',
    excerpt: 'Kata selesai bekerja seperti janji, dan setiap pendengar menagih janji yang ia dengar. Tambahkan beberapa kata agar tidak ada janji yang tidak kamu buat.',
    tags: ['Komunikasi', 'Kepercayaan'],
    lead: '“Rumahnya sudah selesai,” kata tukang. Kamu datang membawa kasur, lalu mendapati listriknya belum tersambung. Tukang itu tidak menipu. Temboknya memang sudah selesai.',
    sections: [
      { id: 'prinsip', title: 'Selesai adalah janji yang menyamar', body:
        p('Kalimat “sudah selesai” terdengar seperti laporan tentang masa lalu. Pendengarnya memakainya sebagai keterangan tentang masa depan: aku boleh pindahan, boleh mengumumkan, boleh berhenti memikirkannya.',
          'Karena itu kata ini bekerja sebagai janji. Isinya ditentukan oleh ' + b('apa yang akan dilakukan pendengar setelah mendengarnya') + ', dan kamu sering tidak tahu apa itu. Kamu mengucapkan satu kalimat, lalu tanpa sadar menandatangani beberapa perjanjian sekaligus.',
          'Bandingkan dengan kalimat “aku sudah mengetik kodenya”. Tidak ada yang akan mengumumkan apa pun setelah mendengarnya, karena kalimat itu jelas hanya bercerita tentang dirimu. Bedanya terletak pada berapa banyak orang yang merasa boleh bergerak.') },
      { id: 'kenapa', title: 'Kenapa kejujuran saja tidak menolong', body:
        p('Ambil contoh aplikasi rapor sekolah. Kamu berkata fitur cetak rapor selesai. Maksudmu, tombolnya sudah menghasilkan berkas PDF. Kepala sekolah mendengar bahwa rapor bisa dibagikan Sabtu. Wali kelas mendengar bahwa nilai yang ia masukkan sudah pasti tampil dengan benar.',
          'Kamu jujur. Kepala sekolah menyimpulkan dengan wajar. Wali kelas juga. Lalu Sabtu tiba, dan catatan sikap yang panjang terpotong di halaman kedua. Semua orang jujur, dan semua orang kecewa.',
          'Kejujuran menjaga supaya kamu tidak mengatakan hal yang salah. Ia tidak menjaga supaya orang lain memahami hal yang sama. Untuk yang kedua, kamu butuh keterangan.') +
        quad('Jujur dan jelas adalah dua hal', 'Kotak yang disorot paling sering terjadi di tim yang niatnya baik.',
          ['Tidak jelas', 'Jelas'], ['Jujur', 'Tidak jujur'],
          [['Mengecewakan', '“Cetak rapor sudah selesai”'], ['Bisa diandalkan', '“PDF jadi, catatan panjang belum dicoba”'], ['Menghindar', '“Aman, tinggal sedikit”'], ['Berbohong', '“Sudah kucoba semua” padahal belum']], 0) },
      { id: 'tambah', title: 'Tambahkan beberapa kata', body:
        p('Penawarnya murah. Setelah kata selesai, sebutkan keadaan yang sudah tercapai dan satu hal yang belum. Kalimatnya hanya bertambah beberapa kata, tetapi ruang untuk salah tafsir menyempit banyak.') +
        anatomy('Kalimat selesai yang sulit disalahartikan', 'Tiga potongan. Kalau terburu-buru, potongan kedua yang paling jangan dibuang.',
          ['Cetak rapor selesai dikodekan,', 'Keadaan yang sudah tercapai, dengan kata kerja yang spesifik.'],
          ['belum dicoba dengan catatan panjang.', 'Batasnya. Bagian ini mencegah orang melompat terlalu jauh.'],
          ['Hasil cobanya kukabari Kamis siang.', 'Kapan keadaannya berubah, supaya orang tidak menebak.']) +
        p('Kata kerja yang spesifik banyak membantu: dikodekan, diuji, dirilis, dilatihkan, diumumkan. Masing-masing bisa diikuti kata selesai, dan semuanya berarti keadaan yang berbeda.') },
      { id: 'domain-lain', title: 'Bidang lain sudah lama melakukannya', body:
        p('Dalam proyek bangunan, penyerahan sering dilakukan bertahap. Ada pemeriksaan bersama, ada catatan cacat yang harus diperbaiki, dan sesudahnya ada masa pemeliharaan. Orang bangunan tahu bahwa satu kata selesai terlalu berat untuk menanggung semua itu.',
          'Di dapur restoran, “siap” juga punya tempat yang jelas. Hidangan dinyatakan siap di meja penyajian, setelah dicek, dan dari titik itulah pelayan bergerak. Koki yang berteriak siap saat ayamnya baru diangkat dari wajan akan membuat pelayan berdiri menunggu dan makanan lain mendingin.',
          'Kesamaannya: kata itu diikat pada ' + b('tindakan orang berikutnya') + '. Selama orang berikutnya tahu ia boleh bergerak, istilahnya boleh apa saja.') },
      { id: 'retak', title: 'Batasnya', body:
        p('Keterangan juga bisa disalahgunakan. Kalau setiap laporanmu diikuti tujuh pengecualian, orang tidak bisa mengambil keputusan dan mulai menduga kamu sedang berlindung. Sebutkan batas yang bisa mengubah tindakan pendengarnya. Detail yang hanya menarik bagi programmer simpan di tiket.',
          'Menyebut batas juga tidak menggugurkan pekerjaannya. “Belum dicoba dengan catatan panjang” hanya layak diucapkan kalau ada rencana untuk mencobanya. Bila kalimat yang sama terdengar tiga minggu berturut-turut, ia sudah berubah menjadi alasan.',
          'Terakhir, dalam tim yang sangat kecil dan sudah lama bersama, sebagian keterangan memang tidak perlu diucapkan. Risikonya muncul ketika ada anggota baru. Ia akan mendengar kata yang sama dan mengisinya dengan arti dari tempat kerjanya yang lama.') },
      { id: 'coba', title: 'Uji pada pesan terakhirmu', body:
        p('Buka pesan terakhir ketika kamu menulis “sudah selesai”, “sudah beres”, atau “done”. Bayangkan tiga orang membacanya: rekan programmer, atasan, dan orang yang melayani pengguna. Tulis apa yang masing-masing boleh lakukan setelah membaca pesan itu.',
          'Kalau jawabannya berbeda, kamu sudah menemukan kata yang kurang. Kirim satu kalimat susulan. “Tambahan soal rapor: jangan dicetak massal dulu sebelum Kamis ya.” Kalimat susulan itu terasa kecil saat ditulis, dan terasa sangat murah pada hari Sabtu.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w04-16-semua-tahu-arti-selesai',
    title: 'Mitos: Semua Orang Juga Tahu Arti Selesai',
    excerpt: 'Kata yang paling jelas justru paling jarang diperiksa. Lihat kenapa “selesai” terasa tidak perlu dijelaskan dan apa yang terjadi ketika dibiarkan begitu.',
    tags: ['Asumsi', 'Kerja tim'],
    lead: '“Masa selesai saja harus dijelaskan?” Pertanyaan itu biasanya diucapkan sambil tertawa. Lalu dua orang di ruangan yang sama menjelaskannya dengan cara yang tidak sama, dan tawanya berhenti.',
    sections: [
      { id: 'terasa-benar', title: 'Kenapa terasa tidak perlu dibahas', body:
        p('Istilah asing membuat orang waspada. Ketika seseorang menyebut idempoten atau rekonsiliasi, kamu bertanya artinya tanpa malu. Kata selesai tidak memberi peringatan apa pun. Kamu memakainya sejak kecil untuk PR, makan, dan mandi.',
          'Dalam kehidupan sehari-hari, artinya juga hampir selalu bisa dilihat. Piringnya kosong, berarti makannya selesai. Perangkat lunak tidak punya piring. Fitur yang selesai dan fitur yang hampir selesai bisa tampil persis sama di layar, jadi orang mengandalkan kata tanpa ada yang bisa dicocokkan.',
          'Selain itu, rasa paham datang dari dalam. Kamu punya arti yang sangat jelas di kepalamu, dan kejelasan itu terasa seperti kesepakatan.',
          'Perbedaannya baru tampak ketika seseorang bertindak. Sebelum itu tidak ada gejala, sehingga keyakinan tersebut tidak pernah diuji dan terus terasa benar dari satu rapat ke rapat berikutnya.') },
      { id: 'hotel', title: 'Kamar yang sudah siap', body:
        p('Lihat contoh sistem pengelolaan kamar di sebuah penginapan. Petugas kebersihan menekan tombol “Selesai” setelah seprai diganti. Resepsionis membaca “Selesai” sebagai kamar yang boleh diberikan kepada tamu. Teknisi memakai tombol yang sama setelah memperbaiki AC, walaupun lantainya penuh debu bor.') +
        chat('Di meja resepsionis', 'Contoh percakapan. Tidak ada yang salah menekan tombol.',
          { who: 'Resepsionis', text: 'Kamar 12 selesai kan? Tamunya kuantar sekarang.' },
          { who: 'Kebersihan', text: 'Belum kumasuki. Yang selesai AC-nya.', me: true },
          { who: 'Resepsionis', text: 'Tapi di layar tulisannya Selesai…' }) +
        p('Satu tombol, tiga arti, satu tamu yang menunggu di lorong. Kalau kamu yang membuat aplikasinya, perhatikan bahwa kata yang tidak dibahas dalam tim bisa ikut masuk ke dalam produk. Dari sana, kebingungannya menular ke orang yang tidak pernah hadir di rapatmu.') },
      { id: 'biaya', title: 'Tagihan dari kata yang tidak dibahas', body:
        receipt('Struk: “semua juga tahu”', 'Contoh urutan akibat, tanpa angka.', 'lebih mahal daripada bertanya',
          ['Diumumkan sebelum diuji', 'ralat di depan umum'],
          ['Diuji sebelum datanya siap', 'pengujian diulang'],
          ['Dua orang mengira yang lain mengerjakan', 'pekerjaan bolong'],
          ['Mencari siapa yang salah paham', 'suasana tidak enak']) +
        p('Baris ketiga paling licin. Programmer menganggap pengujian di HP lama dilakukan penguji. Penguji menganggap hal itu sudah dicoba sebelum sampai kepadanya. Keduanya menyebut bagiannya selesai, dan tidak ada yang berbohong. Lubangnya persis berada di antara dua kata selesai.') },
      { id: 'uji', title: 'Uji keyakinannya, jangan diperdebatkan', body:
        p('Kalau rekanmu yakin semua orang sudah paham, kamu tidak perlu berdebat. Minta tiga orang menulis artinya tanpa saling melihat, untuk satu fitur yang sedang berjalan. Butuh waktu sebentar, dan hasilnya hanya punya dua kemungkinan.',
          'Kalau ketiganya mirip, rekanmu benar dan kamu bisa bekerja lebih tenang. Kalau berbeda, perbedaannya sekarang ada di atas kertas dan tidak menempel pada siapa pun. Ada satu kemungkinan ketiga yang menarik: seseorang diam lama sebelum menulis. Ia baru sadar bahwa ia sendiri belum tahu.') },
      { id: 'ganti', title: 'Keyakinan pengganti', body:
        p('Pegang ini sebagai gantinya: ' + b('semakin biasa sebuah kata, semakin perlu dipastikan sekali') + '. Sekali saja, dengan contoh, lalu dicatat di tempat yang terlihat. Kata lain yang patut dicurigai dengan cara yang sama:') +
        table(['Kata', 'Pertanyaan yang membukanya'],
          ['Aktif', 'Anggota yang tidak pernah masuk selama setahun, aktif atau tidak?'],
          ['Segera', 'Hari ini, minggu ini, atau setelah yang lain?'],
          ['Pelanggan', 'Yang mendaftar atau yang sudah membeli?'],
          ['Libur', 'Kantornya tutup atau layanannya berhenti?']) +
        p('Setiap pertanyaan memakai kasus di pinggiran. Orang mudah sepakat tentang contoh yang terang, dan perbedaannya baru muncul pada contoh yang meragukan. Untuk selesai, contoh pinggirannya bisa berbunyi: “Kodenya jalan, tetapi petunjuk untuk resepsionis belum ada. Selesai atau belum?”') },
      { id: 'benar', title: 'Saat mitos ini ada benarnya', body:
        p('Ada tim yang memang tidak perlu membahasnya lagi. Mereka sudah lama bekerja bersama, jenis pekerjaannya berulang, dan tiket mereka jarang kembali. Kesepakatannya hidup dalam kebiasaan. Memaksa mereka menulis definisi hanya menghasilkan dokumen yang tidak dibuka.',
          'Pekerjaan yang hasilnya langsung terlihat juga aman. “Lampu lorong sudah diganti” bisa dipastikan dengan melihat ke atas.',
          'Periksa ulang saat salah satu keadaan berubah: ada anggota baru, ada pihak luar, atau jenis pekerjaannya berbeda dari biasa. Tanda yang paling jujur tetap datang dari akibatnya. Kalau dalam sebulan terakhir ada yang berkata “kukira sudah selesai”, arti kata itu ternyata belum dimiliki bersama.') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w04-17-latihan-tiga-kertas',
    title: 'Latihan Kertas: “Fitur Ini Selesai Kalau…”',
    excerpt: 'Dua menit menulis tanpa diskusi, lalu dibaca keras-keras. Latihan kecil ini memunculkan syarat yang hanya diketahui satu orang sebelum jadi masalah.',
    tags: ['Rapat', 'Requirement'],
    lead: 'Tanyakan “ada yang mau menambahkan?” di rapat, dan kamu mendapat keheningan. Berikan secarik kertas dan satu kalimat yang belum selesai, dan orang yang paling pendiam pun akan menulis sesuatu.',
    sections: [
      { id: 'kenapa', title: 'Kenapa harus ditulis dulu', body:
        p('Dalam diskusi terbuka, orang yang berbicara pertama menentukan arah. Kalau ia berkata “yang penting pelacakannya akurat”, orang berikutnya akan menanggapi soal akurasi. Hal lain yang tadinya ada di kepala mereka ikut tersisih.',
          'Menulis diam-diam menahan pengaruh itu selama dua menit. Setiap orang mengeluarkan isi kepalanya sebelum mendengar isi kepala orang lain. Kamu mendapat bahan yang beragam, dan keberagaman itulah yang sedang dicari.') +
        fig('Alur latihannya', 'Sekitar sepuluh sampai lima belas menit untuk tiga sampai enam orang.',
          row(node('Tulis', 'diam, 2 menit'), arr(), node('Bacakan', 'tanpa sanggahan'), arr(), node('Lingkari', 'yang sendirian', true), arr(), node('Putuskan', 'hanya yang dilingkari'))) },
      { id: 'siapkan', title: 'Siapkan tiga hal', body:
        ol(b('Satu fitur yang nyata.') + ' Latihan ini kehilangan tenaga kalau dipakai untuk “fitur secara umum”. Pilih yang akan dikerjakan dalam waktu dekat.',
          b('Orang yang sudut pandangnya berbeda.') + ' Tiga programmer akan menulis tiga kalimat yang mirip. Ajak minimal satu orang yang memakai hasilnya atau menghadapi pengguna.',
          b('Kalimat pancingan.') + ' “Fitur ini selesai kalau…” Tulis di papan. Setiap orang melanjutkannya dengan satu sampai tiga syarat.') +
        p('Kalau rapatnya jarak jauh, minta semua orang mengetik di kolom pesan dan baru menekan kirim pada hitungan yang sama. Hasilnya cukup mirip dengan kertas.') },
      { id: 'jalankan', title: 'Contoh: lacak paket untuk kurir lokal', body:
        p('Sebuah jasa kurir ingin pelanggannya bisa melihat posisi paket. Empat orang menulis, lalu kertasnya dibacakan tanpa menyebut siapa pemiliknya. Selama dibacakan, tidak ada yang boleh menyanggah.') +
        table(['Kertas', 'Fitur ini selesai kalau…'],
          ['1', 'Status paket tampil benar. Halamannya cepat dibuka.'],
          ['2', 'Status paket tampil benar. Nomor resi yang salah memberi pesan jelas.'],
          ['3', 'Telepon “paketku di mana?” berkurang. Status paket tampil benar.'],
          ['4', 'Kurir tidak perlu menekan apa-apa lagi saat hujan.']) +
        p('“Status tampil benar” muncul tiga kali. Itu sudah disepakati, jadi tidak perlu dibicarakan lagi. Lingkari yang hanya muncul sekali: halaman cepat, resi salah, telepon berkurang, dan kurir saat hujan.',
          'Kertas keempat ditulis oleh orang yang dulu pernah mengantar paket. Ia tahu bahwa status hanya sebenar jari kurir yang memperbaruinya. Ketika hujan, HP disimpan di dalam jok dan status diperbarui sore hari sekaligus. Seluruh fitur berdiri di atas hal yang tidak ditulis oleh tiga kertas lainnya.') },
      { id: 'putuskan', title: 'Putuskan nasib setiap lingkaran', body:
        p('Untuk setiap syarat yang dilingkari, pilih satu dari tiga nasib. Jangan biarkan ada yang menggantung.') +
        dots('Menimbang empat lingkaran', 'Pengaruhnya terhadap fitur ini, menurut contoh tim kurir.',
          ['Kurir saat hujan', 5, 'Jadi syarat: pindai sekali di gudang dan sekali saat diterima.'],
          ['Resi salah', 4, 'Jadi syarat: pesan yang menjelaskan bentuk resinya.'],
          ['Telepon berkurang', 3, 'Dicatat sebagai dampak, dilihat sebulan setelah dibuka.'],
          ['Halaman cepat', 2, 'Dipertajam dulu: secepat apa, di HP seperti apa?']) +
        ul(b('Syarat fitur ini.') + ' Tulis di tiket dalam kalimat yang bisa dijawab ya atau tidak.',
          b('Bukan sekarang.') + ' Pindahkan ke tiket sendiri supaya tidak hilang.',
          b('Dampak.') + ' Beri tanggal dan orang yang akan memeriksanya.') },
      { id: 'templat', title: 'Panduan satu halaman', body:
        checks('Sebelum latihan ditutup',
          'Fiturnya spesifik dan akan segera dikerjakan',
          'Ada satu orang yang memakai hasilnya atau menghadapi pengguna',
          'Semua menulis dua menit tanpa berbicara',
          'Semua kertas dibacakan sebelum ada yang menanggapi',
          'Syarat yang muncul sekali sudah dilingkari',
          'Setiap lingkaran punya nasib: syarat, nanti, atau dampak',
          'Hasilnya sudah disalin ke tiket') +
        p('Butir terakhir sering terlewat karena rapat sudah terasa berhasil. Kertas yang difoto lalu tenggelam di grup tidak akan dibaca siapa pun ketika fiturnya mulai dikerjakan.') },
      { id: 'hati', title: 'Yang bisa membuatnya gagal', body:
        p('Hati-hati saat ada perbedaan jabatan yang besar. Orang akan menebak jawaban yang disukai atasan. Mengumpulkan kertas dan membacanya secara acak cukup membantu. Minta atasan menulis juga, tetapi tidak membaca kertasnya lebih dulu.',
          'Jangan pula memakai latihan ini untuk setiap tiket. Perbaikan kecil tidak memerlukannya, dan kertas yang keluar setiap hari akan cepat diisi asal-asalan. Simpan untuk fitur yang menyentuh lebih dari satu peran.',
          'Bila semua kertas ternyata sama, jangan buru-buru senang. Lihat siapa yang hadir. Kesamaan bisa berarti sepakat, bisa juga berarti orang yang akan menulis kertas keempat belum diundang.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w04-18-arti-selesai-yang-sebenarnya',
    title: 'Di Tempatmu, Apa yang Sebenarnya Membuat Fitur Selesai?',
    excerpt: 'Dokumen bilang satu hal, kebiasaan bilang hal lain. Jawab beberapa pertanyaan jujur untuk menemukan arti selesai yang sungguh dipakai timmu.',
    tags: ['Refleksi diri', 'Budaya tim'],
    lead: 'Lanjutkan kalimat ini tanpa berpikir terlalu lama: “Di tim kami, sebuah fitur disebut selesai kalau…” Sekarang periksa, apakah kamu menulis yang seharusnya terjadi atau yang memang terjadi?',
    sections: [
      { id: 'dua-arti', title: 'Yang tertulis dan yang dijalani', body:
        p('Banyak tim punya dua arti selesai. Yang pertama ada di dokumen, disusun dengan niat baik. Yang kedua tampak dari kebiasaan pada hari yang sibuk. Refleksi ini mencari yang kedua, karena arti itulah yang dirasakan pengguna.',
          'Sebagai pembanding, bayangkan tim yang membuat aplikasi pendaftaran acara komunitas. Dokumennya menyebut pengujian, tinjauan, dan panduan panitia. Kenyataannya, fitur dianggap selesai ketika ketua panitia berhenti bertanya.') +
        vs('Dua arti di satu tim', 'Di dokumen', 'Di hari sibuk',
          ['Diuji di beberapa perangkat', 'Dicoba di HP pembuatnya'],
          ['Panduan panitia tersedia', 'Dijelaskan lewat pesan suara'],
          ['Ditinjau oleh rekan', 'Disetujui tanpa dibuka']) +
        p('Kalau contoh itu terasa akrab, kamu tidak sendirian, dan kamu juga tidak perlu malu. Jarak antara keduanya adalah informasi.') },
      { id: 'jejak', title: 'Cari jawabannya dari jejak', body:
        p('Ingatan cenderung membela diri, jadi lihat bukti. Buka tiga tiket terakhir yang ditutup dan jawab:') +
        ol(b('Apa kejadian terakhir sebelum tiket itu ditutup?') + ' Kode digabung, seseorang mencoba, atau tenggatnya tiba?',
          b('Siapa yang memindahkannya?') + ' Selalu pembuatnya sendiri, atau kadang orang lain?',
          b('Siapa yang tahu bahwa tiket itu ditutup?') + ' Apakah orang yang menunggu hasilnya ikut diberi tahu?',
          b('Apa yang masih kamu kerjakan setelahnya?') + ' Pekerjaan yang muncul sesudah selesai adalah bagian yang belum masuk hitungan.',
          b('Kalau kamu cuti hari itu, apakah hasilnya akan sama?') + ' Jika tidak, sebagian arti selesai hanya ada di kepalamu.') },
      { id: 'membaca', title: 'Pemicu yang biasanya muncul', body:
        table(['Tiket ditutup ketika…', 'Yang mungkin sedang berlaku'],
          ['Kode digabung', 'Selesai diukur dari sisi pembuat. Pemakai belum punya suara.'],
          ['Tenggat tiba', 'Tanggal yang menentukan, sedangkan isinya menyesuaikan.'],
          ['Atasan berhenti bertanya', 'Ketenangan atasan dipakai sebagai ukuran.'],
          ['Penguji menyetujui', 'Lebih baik, tetapi semua beban ada di satu orang.'],
          ['Pemakai berkata bisa', 'Dekat dengan tujuan. Pastikan ia mewakili lebih dari dirinya.']) +
        p('Tidak ada baris yang selalu salah. Untuk acara yang mulai hari Sabtu, tenggat memang berkuasa, dan formulir sederhana yang jalan pada hari Jumat lebih baik daripada yang lengkap pada hari Minggu. Tanyakan saja apakah timmu memilih ukuran itu dengan sadar.',
          'Ukuran yang dipilih dengan sadar bisa diubah lagi setelah acaranya lewat, sedangkan ukuran yang terbentuk diam-diam akan terus dipakai pada pekerjaan yang keadaannya sama sekali berbeda.') },
      { id: 'pengumuman', title: 'Ingat satu pengumuman yang terlalu cepat', body:
        p('Pernahkah seseorang mengumumkan fitur yang menurutmu belum selesai? Kembali sebentar ke kejadian itu dan jawab tiga hal:') +
        ul('Kalimat apa yang ia dengar sebelumnya, dan siapa yang mengucapkannya?',
          'Kapan kamu tahu bahwa ia akan mengumumkannya? Kalau sebelum kejadian, apa yang membuatmu diam?',
          'Setelahnya, apa yang diubah? Cara melapor, atau hanya fiturnya?') +
        p('Pertanyaan kedua kadang tidak enak dijawab. Orang diam karena takut dianggap menghambat, karena merasa itu urusan orang lain, atau karena sudah pernah bicara dan tidak didengar. Ketiganya butuh penanganan yang berbeda. Yang terakhir soal kepercayaan, dan menambah aturan tidak akan memperbaikinya.',
          'Balik juga posisinya. Mungkin pernah ada orang yang mengumumkan sesuatu karena kalimatmu. Apa yang waktu itu kamu tahu dan tidak kamu sebutkan?') },
      { id: 'tulis', title: 'Tulis versi jujurnya', body:
        p('Sekarang tulis ulang kalimat pembuka dengan apa yang kamu temukan. Dua versi, berdampingan:') +
        quote('“Saat ini, fitur kami disebut selesai kalau pembuatnya sudah mencoba sekali dan tidak ada yang protes.”',
          '“Kami ingin fitur disebut selesai kalau satu panitia sudah berhasil memakainya tanpa bertanya.”') +
        p('Versi pertama mungkin terdengar buruk saat dibaca. Biarkan dulu. Ia menunjukkan titik berangkat yang sebenarnya, dan perbaikan dari titik yang benar lebih mudah daripada perbaikan dari dokumen yang tidak dijalani.',
          'Bandingkan jaraknya. Kalau kedua kalimat hampir sama, timmu sudah dalam keadaan baik dan cukup menjaganya. Kalau jauh, jangan mengejar semuanya. Pilih satu perbedaan yang paling sering merugikan orang.') },
      { id: 'langkah', title: 'Langkah kecil berikutnya', body:
        p('Tunjukkan kalimat pertamamu kepada satu rekan yang kamu percaya, lalu tanyakan, “Menurutmu ini benar?” Jangan mulai dari kalimat kedua. Orang mudah menyetujui cita-cita, sedangkan yang kamu perlukan adalah kecocokan tentang keadaan sekarang.',
          'Jika rekanmu punya kalimat yang berbeda, simpan keduanya. Kamu baru saja menemukan bahan percakapan yang konkret untuk seluruh tim. Percakapan itu akan lebih tenang daripada kebanyakan pembahasan proses, karena dimulai dari pengakuan bersama dan tidak dari aturan baru.') },
    ],
  },
];
