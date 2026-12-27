import { p, ul, ol, b, quote, table, vs, checks, story, chat, receipt, dots, cycle, anatomy } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 7, kind: 'Bab', slug: 'w37-07-masih-lama-kalimat-penunda',
    title: '“Masih Lama”, Kalimat Kecil yang Menghabiskan Waktu',
    excerpt: 'Tenggat dari luar jarang ditolak. Ia hanya kalah setiap pekan oleh urusan yang lebih bising, sampai tidak ada lagi waktu yang bisa dipakai untuk memilih.',
    tags: ['Tenggat', 'Prioritas'],
    lead: 'Tidak ada yang malas dan tidak ada yang menolak. Semua orang setuju pekerjaan itu perlu. Lalu bulan berganti, dan pekerjaan yang disetujui semua orang itu belum disentuh siapa pun.',
    sections: [
      { id: 'setuju', title: 'Kalimat yang benar pada hari diucapkan', body:
        p('Sebuah sekolah menengah memakai aplikasi untuk pendaftaran murid baru. Dinas mengumumkan format data baru yang wajib dipakai delapan pekan lagi. Kabar itu dibacakan di rapat, dan seseorang berkata, “Masih lama.” Semua mengangguk.',
          'Kalimat itu tidak keliru. Delapan pekan memang jauh, apalagi rapor harus dibagikan pekan depan. Dibandingkan dengan orang tua yang menunggu nilai anaknya, urusan format data terasa seperti urusan kantor lain.',
          'Bahayanya, “masih lama” terdengar seperti penilaian, padahal ia bekerja sebagai keputusan. Rapat berpindah ke topik berikutnya. Tidak ada yang menulis kapan urusan ini dibuka lagi, dan tidak ada yang merasa baru saja menunda sesuatu.') },
      { id: 'bising', title: 'Lomba yang selalu dimenangkan suara keras', body:
        p('Setiap hari kerja adalah persaingan memperebutkan perhatian. Sebagian pekerjaan punya pembela: orang tua murid yang mengeluh, kepala sekolah yang bertanya, tamu yang menunggu di depan meja. Tenggat dari luar tidak punya siapa-siapa. Ia hanya punya tanggal, dan tanggal tidak mengetuk pintu.') +
        dots('Seberapa keras suaranya di hari biasa', 'Gambaran untuk membandingkan tarikan, tanpa pengukuran.',
          ['Orang tua murid menelepon', 5, 'Ada manusia yang menunggu jawaban.'],
          ['Permintaan kepala sekolah', 4, 'Akan ditanyakan lagi besok.'],
          ['Perbaikan kecil di layar', 3, 'Mudah dan memberi rasa selesai.'],
          ['Format wajib delapan pekan lagi', 1, 'Tidak ada yang bertanya hari ini.']) +
        p('Karena itu, mengandalkan semangat atau ingatan tidak akan menolong. Selama urutan kerja ditentukan oleh siapa yang paling keras meminta, pekerjaan yang diam selalu berada di bawah. Menariknya, posisinya tidak naik perlahan. Ia tetap di bawah sampai tiba-tiba melompat ke puncak, pada saat pilihannya sudah hampir habis.') +
        p('Ada akibat lain yang jarang disadari. Karena pekerjaan diam tidak pernah menang, orang yang mengusulkannya lama-lama berhenti mengusulkan. Ia sudah tiga kali menyebut format data di rapat dan tiga kali melihat topiknya digeser. Pada pekan keempat ia memilih diam, lalu tim kehilangan satu-satunya suara yang mengingatkan.') },
      { id: 'mengecil', title: 'Taksiran satu hari yang belum pernah dibuka', body:
        p('“Masih lama” hampir selalu ditemani pasangannya: “paling sehari”. Taksiran itu muncul dari judul pengumuman, sebelum ada yang membaca isinya. Mengganti format data terdengar seperti mengganti nama kolom.',
          'Gabungan keduanya menghasilkan hitungan yang menenangkan. Kalau butuh sehari dan tersedia delapan pekan, memulainya pada pekan ketujuh pun aman. Hitungan ini runtuh begitu salah satu angkanya salah, dan angka “sehari” itu belum pernah diuji.',
          'Pada contoh sekolah tadi, format baru meminta nomor induk kependudukan setiap calon murid. Aplikasi belum pernah menyimpannya. Artinya ada formulir yang berubah, data yang harus diminta ulang ke orang tua, dan perlindungan data pribadi yang perlu dipikirkan. Tidak ada satu pun yang terlihat dari judul.') },
      { id: 'jawab', title: 'Pengganti yang sama pendeknya', body:
        p('Kamu tidak perlu berdebat dengan orang yang berkata “masih lama”. Ia mungkin benar. Yang perlu ditambahkan hanyalah satu keputusan kecil, saat itu juga:') +
        table(['Yang terucap', 'Tambahkan'],
          ['“Masih lama.”', '“Siapa yang membaca lengkapnya, paling lambat Jumat?”'],
          ['“Paling sehari.”', '“Boleh kubuka satu jam dulu untuk memastikan?”'],
          ['“Habis rapor saja.”', '“Oke. Tanggal berapa? Kutulis di kalender.”']) +
        p('Ketiganya tidak menolak penundaan. Mereka mengubah penundaan yang samar menjadi penundaan yang punya tanggal. Kalau pada tanggal itu tim memutuskan menunda lagi, setidaknya itu keputusan kedua yang disadari.',
          'Satu jam untuk membaca adalah investasi paling murah di seluruh proses ini. Pekerjaannya belum selesai, tetapi ukurannya sudah bisa dipercaya.') +
        p('Kalau kamu yang memimpin rapat, kebiasaan ini bisa dibuat lebih ringan lagi. Sediakan satu baris tetap di akhir catatan rapat berjudul “tanggal dari luar”. Bacakan baris itu setiap kali, meskipun tidak ada perubahan. Lima belas detik dibacakan sudah cukup memberi tenggat yang diam sebuah suara.') },
      { id: 'benar', title: 'Kadang memang masih lama', body:
        p('Memulai terlalu cepat juga punya biaya. Aturan yang baru diumumkan bisa berubah, panduannya bisa belum lengkap, dan alat pendukungnya bisa belum siap. Tim yang langsung mengerjakan semuanya pada hari pertama sering mengerjakan ulang.',
          'Jadi, pisahkan dua hal: ' + b('memahami') + ' dan ' + b('mengerjakan') + '. Memahami sebaiknya dilakukan segera, karena murah dan membuka kejutan. Mengerjakan boleh menunggu sampai waktunya tepat, asalkan waktunya sudah ditentukan.',
          'Lain kali kalimat itu muncul di rapat, dengarkan apa yang menyusul setelahnya. Kalau yang menyusul adalah tanggal dan nama, tenang saja. Kalau yang menyusul adalah topik berikutnya, angkat tanganmu sebentar.') },
    ],
  },
  {
    no: 8, kind: 'Situasi', slug: 'w37-08-kolom-tenggat-yang-kosong',
    title: 'Kolom Tenggat yang Kosong di Layar Rapat',
    excerpt: 'Tiket yang sama muncul setiap Senin dan setiap Senin dilewati. Ketika akhirnya kamu mencari batas waktunya, kolomnya kosong. Apa yang harus dilakukan?',
    tags: ['Tenggat', 'Rapat'],
    lead: 'Judulnya kamu hafal karena sudah tiga kali lewat di layar. Hari ini kamu membukanya, mencari tanggal, dan menemukan tanda strip.',
    sections: [
      { id: 'lewat', title: 'Tiga detik setiap Senin', body:
        p('Rapat mingguan koperasi simpan pinjam tempatmu bekerja berjalan seperti biasa. Daftar tunggu ditampilkan, seseorang menggulir, dan setiap tiket mendapat beberapa detik.') +
        chat('Senin ketiga', 'Tidak ada yang mengusulkan menunda. Tiketnya hanya lewat.',
          { who: 'Pemandu rapat', text: 'Sesuaikan format laporan bulanan. Ini masih, ya?' },
          { who: 'Rekan', text: 'Masih. Belum ada yang pegang.' },
          { who: 'Pemandu rapat', text: 'Oke, lanjut. Berikutnya tombol cetak kuitansi.' }) +
        p('Percakapan itu terdengar tertib. Tiketnya dibahas, statusnya dikonfirmasi, rapat maju. Kalau dibaca lagi, sebenarnya baru saja terjadi penundaan tujuh hari, tanpa satu orang pun mengusulkannya.') +
        p('Pemandu rapat juga tidak bersalah. Tugasnya menjaga agar rapat selesai tepat waktu, dan tiket tanpa keterangan memang paling mudah digulir. Kalau setiap tiket dibuka sampai jelas, rapatnya tidak akan pernah berakhir. Jadi perbaikannya harus terjadi di dalam tiket, sebelum tiket itu tampil di layar.') },
      { id: 'hilang', title: 'Informasi yang tertinggal di tempat lain', body:
        p('Tiket itu dibuat oleh orang yang tahu tenggatnya. Ia baru saja membaca surat pemberitahuannya, sehingga menulis tanggal terasa berlebihan. Beberapa hari kemudian tanggal itu hanya hidup di surat yang tertimbun dan di ingatan yang mulai kabur.',
          'Orang lain yang melihat layar tidak punya cara untuk membedakan tiket ini dari tiket “ganti warna tombol”. Keduanya satu baris, keduanya tanpa pemilik, keduanya berstatus belum. Padahal salah satunya punya batas yang ditentukan pihak luar dan tidak bisa ditawar di rapat Senin.',
          'Jadi jangan terburu-buru menyimpulkan tim ini abai. Mereka mengurutkan pekerjaan dari informasi yang tampil di layar, dan layarnya tidak menampilkan hal terpenting.') },
      { id: 'tanda', title: 'Tanda bahwa tiket semacam ini ada di daftarmu', body:
        ul('Judulnya dimulai dengan “urus”, “sesuaikan”, atau “cek”, tanpa menyebut akibat.',
          'Pembuatnya sudah tidak ingat asal permintaannya ketika ditanya.',
          'Usianya lebih dari sebulan dan belum ada satu komentar pun.',
          'Ada kata nama lembaga, toko aplikasi, atau penyedia di dalamnya, tetapi tidak ada tautan.') +
        p('Tanda keempat paling kuat. Nama pihak luar di dalam judul hampir selalu berarti ada jadwal pihak luar di belakangnya.') },
      { id: 'sepuluh', title: 'Sepuluh menit setelah kamu menyadarinya', body:
        story('Mengisi strip dengan tanggal', 'Dikerjakan segera setelah rapat, sebelum urusan lain mengambil alih.',
          { at: 'Menit 0–3', title: 'Temukan sumbernya', text: 'Cari surat atau pengumuman aslinya. Tanya pembuat tiket kalau perlu.' },
          { at: 'Menit 3–4', title: 'Salin tanggalnya', text: 'Persis seperti tertulis, termasuk jam dan zona waktu bila ada.', tag: 'jangan dari ingatan' },
          { at: 'Menit 4–6', title: 'Tulis akibatnya', text: 'Satu kalimat: apa yang berhenti kalau tanggal ini lewat.' },
          { at: 'Menit 6–8', title: 'Hitung hari kerja', text: 'Lihat kalender sungguhan, kurangi libur dan janji lain.', mood: 'down' },
          { at: 'Menit 8–10', title: 'Minta lima menit', text: 'Ajukan ke pemandu rapat atau atasan hari ini juga.', mood: 'up' }) +
        p('Bagian menghitung hari sering membuat orang terdiam. Lima pekan terdengar lapang sampai kamu mencoret libur bersama, penutupan buku, dan dua hari pelatihan yang sudah dijadwalkan.') +
        p('Kalau sumbernya tidak ketemu dalam tiga menit, jangan habiskan sepuluh menitmu untuk berburu. Tulis di tiket bahwa batas waktunya belum diketahui dan siapa yang sedang mencarinya. Kalimat “batas belum diketahui, sedang dicari” jauh lebih berisik daripada sebuah strip, dan itulah yang kamu inginkan.') },
      { id: 'ucap', title: 'Membawanya kembali tanpa drama', body:
        p('Kamu tidak perlu meminta maaf atas nama semua orang, dan tidak perlu menakut-nakuti. Berikan informasi yang tadi hilang dari layar:') +
        quote('“Tiket format laporan yang tadi kita lewati ternyata punya batas dari pengawas, [tanggal]. Kalau lewat, laporan bulan itu ditolak. Hari kerja yang tersisa [jumlah]. Aku usul satu orang membacanya hari ini, lalu besok kita putuskan mulainya kapan.”') +
        p('Usulannya kecil: satu orang, satu hari, untuk membaca. Permintaan sekecil itu jauh lebih mudah disetujui daripada “tolong prioritaskan”, yang memaksa orang memilih apa yang harus digeser tanpa mengetahui ukurannya.',
          'Kalau tanggalnya ternyata sudah tidak mungkin dikejar, sampaikan malam itu juga. Pihak luar kadang memberi kelonggaran kepada yang bertanya lebih dulu. Kelonggaran yang sama lebih jarang diberikan setelah tenggatnya lewat.') },
      { id: 'wajar', title: 'Tiket kosong yang boleh tetap kosong', body:
        p('Jangan memasang tanggal ke seluruh daftar tunggu. Ide perbaikan, keinginan yang belum matang, dan catatan “kapan-kapan” memang tidak punya batas. Memberi mereka tanggal karangan akan membuat semua tanggal di layar kehilangan arti, lalu orang belajar mengabaikan warna merah.',
          'Cukup bedakan dua kelompok. Yang batasnya berasal dari luar wajib punya tanggal, dan diberi tanda yang terlihat dari jauh. Yang batasnya buatan sendiri boleh longgar. Pada rapat berikutnya, kelompok pertama dibuka lebih dahulu, walaupun kabarnya hanya “masih sesuai rencana”.') },
    ],
  },
  {
    no: 9, kind: 'Konsep', slug: 'w37-09-penundaan-yang-tidak-diputuskan',
    title: 'Penundaan Paling Mahal Tidak Pernah Diputuskan',
    excerpt: 'Pekerjaan penting jarang ditunda lewat rapat. Ia tergeser sedikit demi sedikit. Mengubah pergeseran itu menjadi keputusan sudah memperbaiki banyak hal.',
    tags: ['Keputusan', 'Prioritas'],
    lead: 'Coba cari notulen yang berbunyi “kami sepakat membiarkannya sampai terlambat”. Tidak akan ketemu, padahal akibatnya ada di mana-mana.',
    sections: [
      { id: 'dua', title: 'Dua jenis menunda', body:
        p('Ada penundaan yang diputuskan. Seseorang berkata, “Kita kerjakan tanggal dua belas, setelah stok opname.” Alasannya ada, tanggalnya ada, orang yang bertanggung jawab ada. Kalau ternyata salah, tim bisa menunjuk keputusan itu dan memperbaikinya.',
          'Ada pula penundaan yang terjadi sendiri. Hari ini kalah oleh keluhan pelanggan, besok kalah oleh rapat, lusa kalah oleh perbaikan mendadak. Setiap kekalahan kecil itu masuk akal. Gabungannya adalah sebulan yang hilang, dan tidak ada satu titik pun yang bisa ditunjuk sebagai kesalahannya.') +
        vs('Hasilnya sama-sama belum dikerjakan', 'Tergeser', 'Diputuskan',
          ['Tidak ada tanggal baru', 'Ada tanggal untuk melihat lagi'], ['Alasan disusun belakangan', 'Alasan tertulis saat itu'], ['Akibat baru terasa di akhir', 'Akibat dibicarakan di awal'], ['Tidak bisa diperiksa', 'Bisa dibatalkan kalau keliru']) },
      { id: 'mengapa', title: 'Mengapa yang tergeser lebih berbahaya', body:
        p('Penundaan sadar masih menyimpan perhatian. Orang tahu ada sesuatu yang menunggu, sehingga perubahan keadaan akan memicu pertanyaan: masih aman, tidak? Penundaan yang terjadi sendiri tidak menyisakan perhatian semacam itu.',
          'Ia juga menghilangkan kesempatan orang lain untuk keberatan. Kalau kamu berkata, “Pembaruan sertifikat kita tunda ke akhir bulan,” rekan dari bagian lain bisa menjawab bahwa akhir bulan ada libur panjang. Kalau penundaan itu tidak pernah diucapkan, tidak ada yang bisa mengoreksinya.',
          'Terakhir, ia berulang. Sebab yang menggesernya pekan lalu masih ada pekan ini. Keluhan akan datang lagi, rapat akan ada lagi. Tanpa perubahan apa pun, dugaan terbaik untuk pekan depan adalah hasil yang sama.') +
        cycle('Lingkaran tergeser', 'Setiap putaran terasa wajar. Jalan keluarnya ada di langkah ketiga.', 'sepekan',
          ['Terlihat.', 'Pekerjaan muncul di daftar.'],
          ['Kalah.', 'Ada yang lebih bising hari itu.'],
          ['Diam.', 'Tidak ada yang menyebutnya sebagai penundaan.'],
          ['Kembali.', 'Pekan berikutnya muncul lagi, dengan waktu lebih sedikit.']) },
      { id: 'gigi', title: 'Gigi yang tidak sakit', body:
        p('Pemeriksaan gigi bekerja dengan cara yang sama. Hampir tidak ada orang yang memutuskan membiarkan giginya berlubang. Jadwalnya hanya selalu bertabrakan dengan sesuatu, dan karena tidak sakit, tidak ada yang mendesak. Rasa sakit akhirnya datang sebagai pengingat yang sangat efektif dan sangat terlambat.',
          'Klinik yang baik memahami ini. Sebelum pasien pulang, petugas menawarkan tanggal kunjungan berikutnya. Pasien boleh memindahkannya, tetapi memindahkan menuntut tindakan: menelepon, memilih hari lain. Pergeseran yang tadinya gratis sekarang butuh satu keputusan kecil.',
          'Itulah rahasianya. Kamu tidak perlu memaksa orang mengerjakan sekarang. Cukup buat pergeseran menjadi terlihat.') +
        p('Hal serupa berlaku pada perpanjangan surat izin mengemudi, servis motor, atau uji kelayakan alat pemadam di gedung kantor. Semuanya jarang ditolak dan sering terlambat. Benda yang paling patuh jadwal biasanya punya stiker tanggal di badannya, tepat di tempat orang lewat. Stiker itu mengubah kelalaian yang tidak terlihat menjadi sesuatu yang bisa ditunjuk.') },
      { id: 'pakai', title: 'Tiga kata yang mengubahnya', body:
        p('Untuk membuat penundaan menjadi keputusan, tim cukup mengucapkan tiga keterangan: ' + b('sampai kapan') + ', ' + b('kata siapa') + ', dan ' + b('akibatnya apa') + '. Contohnya: “Ditunda sampai Senin tanggal sembilan, diputuskan oleh kepala operasional, dengan risiko waktu uji tinggal empat hari.”',
          'Mengucapkannya sering terasa kikuk, dan rasa kikuk itu berguna. Ketika seseorang harus berkata lantang bahwa waktu ujinya tinggal empat hari, ia kadang berubah pikiran di tengah kalimat. Penundaan yang tidak nyaman diucapkan biasanya memang tidak layak dilakukan.',
          'Tempat menulisnya tidak penting, asalkan sama setiap kali. Komentar di tiketnya sendiri paling praktis, karena orang yang membukanya tiga pekan lagi langsung menemukan ceritanya.') +
        p('Perhatikan juga siapa yang berhak menunda. Kalau akibatnya mengenai pelanggan, programmer yang sedang sibuk sebaiknya tidak memutuskan sendirian, begitu pula sebaliknya. Orang yang menanggung akibat perlu ikut mendengar tanggal barunya, meski hanya lewat satu pesan.') },
      { id: 'batas', title: 'Jangan ubah semuanya jadi sidang', body:
        p('Kalau setiap tugas yang meleset sehari harus disertai tiga keterangan tadi, tim akan lelah dan mulai mengisi asal-asalan. Prinsip ini layak dipakai untuk pekerjaan dengan akibat nyata: tenggat dari pihak luar, keamanan, uang, dan janji kepada orang yang menunggu.',
          'Ada pula penundaan yang sehat tanpa upacara. Ide yang setelah dua bulan tidak lagi dibicarakan siapa pun mungkin memang tidak dibutuhkan. Biarkan ia mati dengan tenang, atau hapus dari daftar.',
          'Untuk melihat apakah prinsip ini berguna bagimu, buka daftar kerjamu dan cari satu hal yang umurnya paling tua namun masih terasa penting. Tanyakan kapan kamu memutuskan menundanya. Kalau kamu tidak bisa mengingat satu momen pun, keputusan itu belum pernah dibuat. Buatlah sekarang, ke arah mana pun.') },
    ],
  },
  {
    no: 10, kind: 'Mitos', slug: 'w37-10-tujuh-pekan-tidak-sebanyak-itu',
    title: 'Mitos: Tujuh Pekan Itu Waktu yang Banyak',
    excerpt: 'Angka di kalender terlihat lapang karena belum dikurangi apa-apa. Setelah libur, janji lama, dan waktu menunggu dicoret, sisanya sering mengejutkan.',
    tags: ['Estimasi', 'Tenggat'],
    lead: 'Tujuh pekan sama dengan empat puluh sembilan hari. Coba hitung berapa di antaranya yang benar-benar bisa kamu pakai duduk dan mengerjakan satu hal.',
    sections: [
      { id: 'terasa', title: 'Kenapa angkanya terasa besar', body:
        p('Ketika mendengar “tujuh pekan”, kamu membayangkan tujuh kotak kosong yang berjajar. Gambaran itu wajar, karena masa depan selalu tampak lebih kosong daripada masa kini. Pekan ini penuh sesak, sedangkan bulan depan belum ada isinya.',
          'Sayangnya bulan depan akan terisi dengan cara yang sama seperti bulan ini. Rapatnya belum dijadwalkan, orang yang akan sakit belum tahu dirinya akan sakit, dan gangguan yang akan datang belum memberi kabar. Kosongnya kalender berarti belum dicatat, dan itu berbeda jauh dari tersedia.') +
        p('Ada penyebab lain: satuan yang dipakai. “Tujuh pekan” terdengar seperti jarak, sesuatu yang membentang di depan. “Tiga puluh lima hari kerja” sudah terasa lebih sempit. “Sembilan hari kosong” langsung membuat orang mencari kalender. Ketiganya bisa menggambarkan keadaan yang sama, dan yang paling sering diucapkan di rapat adalah yang paling menenangkan.') },
      { id: 'kurang', title: 'Hitungan yang jujur', body:
        p('Misalkan kamu merawat aplikasi pemesanan tiket travel antarkota. Penyedia peta mengumumkan bahwa cara lama memanggil layanannya akan ditutup tujuh pekan lagi. Kamu satu-satunya programmer yang memahami bagian itu.') +
        receipt('Struk tujuh pekan', 'Contoh untuk satu orang. Angkamu pasti berbeda, cara menghitungnya sama.', '9 hari kerja',
          ['Hari kalender', '49'],
          ['Akhir pekan', 'kurang 14'],
          ['Libur dan cuti', 'kurang 3'],
          ['Janji yang sudah dibuat', 'kurang 12'],
          ['Menunggu pemeriksaan toko dan kirim ulang', 'kurang 5'],
          ['Pengujian di HP sungguhan', 'kurang 3'],
          ['Rapat dan gangguan harian', 'kurang 3']) +
        p('Sembilan hari, dan itu pun terpencar. Dua hari di pekan pertama, sehari di pekan ketiga, sisanya di celah-celah. Pekerjaan yang butuh sembilan hari berurutan akan terasa jauh lebih lama kalau setiap kali kamu harus mengingat ulang sampai di mana.',
          'Baris pemeriksaan toko dan pengujian sering diprotes, karena “kan bisa sambil mengerjakan yang lain”. Benar, kamu bisa mengerjakan hal lain pada hari-hari itu. Kamu tidak bisa memakainya untuk membangun bagian yang sedang diuji.') },
      { id: 'biaya', title: 'Yang terjadi kalau mitosnya dipercaya', body:
        p('Kamu menjanjikan fitur lain untuk mengisi pekan-pekan yang tampak kosong tadi. Janji itu lalu memakan sembilan hari yang tersisa. Ketika akhirnya kamu mulai, ruangnya sudah terjual.',
          'Biaya keduanya lebih halus. Selama tim percaya waktunya banyak, tidak ada yang mengusulkan pemangkasan. Padahal usulan seperti “rute alternatifnya kita hilangkan dulu” paling mudah diterima di awal, ketika semua orang masih tenang. Di pekan keenam, usulan yang sama terdengar seperti kegagalan.') },
      { id: 'ganti', title: 'Kebiasaan yang menggantikannya', body:
        p('Berhentilah menyebut pekan. Sebutlah hari kerja yang benar-benar kosong, dengan cara berikut:') +
        ol('Buka kalender dan coret semua yang sudah pasti: libur, cuti, rapat rutin, janji rilis.',
          'Tandai hari untuk menunggu dan menguji, dihitung dari belakang.',
          'Hitung hari utuh yang tersisa. Potongan satu atau dua jam jangan ikut dihitung.',
          'Sisihkan sebagian untuk gangguan. Lihat pekan-pekan terakhirmu, berapa hari yang biasanya hilang tanpa rencana.') +
        p('Langkah ini butuh sekitar sepuluh menit. Hasilnya satu angka yang bisa dibandingkan langsung dengan taksiran pekerjaanmu. Kalau taksirannya delapan hari dan sisanya sembilan, kamu tahu tidak ada ruang untuk kejutan, jauh sebelum kejutannya datang.') +
        quote('“Tenggatnya tujuh pekan lagi, tapi hari kosongku cuma sembilan dan terpencar. Kalau pekerjaannya lebih dari seminggu, ada janji lain yang harus digeser. Boleh kita pilih yang mana?”') +
        p('Hitungan ini sebaiknya dilakukan per orang, terutama untuk pekerjaan yang hanya dipahami satu orang. Tim beranggotakan lima tidak otomatis punya lima kali lipat waktu kalau empat di antaranya harus belajar dulu. Kalau kamu ingin menambah tangan, masukkan waktu mengajari mereka sebagai baris di struk.') },
      { id: 'benar', title: 'Kapan tujuh pekan memang banyak', body:
        p('Mitos ini berubah menjadi kebenaran kalau beberapa syarat terpenuhi. Pekerjaannya sudah pernah dilakukan sehingga ukurannya diketahui. Ada orang yang jadwalnya sungguh dikosongkan untuk itu. Tidak ada pihak luar yang harus memeriksa atau menyetujui hasilnya.',
          'Pekerjaan sekecil mengganti satu alamat di pengaturan juga tidak perlu diaudit sampai ke hari kerja. Kerjakan saja sekarang, dan tujuh pekan itu kembali menjadi milikmu.',
          'Ada satu jebakan di sini: merasa pekerjaannya kecil sebelum membukanya. Kalau keyakinanmu berasal dari judul pengumuman, luangkan satu jam membaca isinya lebih dulu. Setelah itu barulah kata “banyak” punya dasar.') },
      { id: 'cek', title: 'Periksa kalendermu sekarang', body:
        p('Pilih satu tenggat yang sedang berjalan, apa pun bidangnya. Tebak dulu berapa hari kosong yang kamu punya dan tulis angkanya. Lalu buka kalender dan hitung sungguhan. Selisih kedua angka itu menunjukkan seberapa besar kamu perlu mendiskon setiap “masih lama” yang akan kamu dengar atau ucapkan berikutnya.') +
        p('Lakukan lagi beberapa kali untuk tenggat lain. Lama-lama kamu punya perkiraan pribadi tentang berapa hari utuh yang benar-benar tersedia dalam sepekan. Angka itu mungkin mengecewakan, tetapi rencana yang dibangun di atasnya jauh lebih jarang mengejutkanmu.') },
    ],
  },
  {
    no: 11, kind: 'Praktik', slug: 'w37-11-tiket-tenggat-luar-lima-isian',
    title: 'Tiket Tenggat Luar: Lima Isian yang Wajib Ada',
    excerpt: 'Lima menit mengisi tanggal, tautan, akibat, tanggal mulai, dan satu nama akan menyelamatkanmu dari berburu surat lama. Lengkap dengan contoh yang sudah jadi.',
    tags: ['Dokumentasi', 'Tenggat'],
    lead: 'Tiket yang baik bisa dibaca oleh orang yang tidak pernah melihat surat aslinya, pada pekan yang sibuk, dalam waktu kurang dari satu menit.',
    sections: [
      { id: 'bahan', title: 'Bahan: satu pemberitahuan nyata', body:
        p('Kasus yang akan dikerjakan: sebuah bioskop menjual karcis lewat aplikasi. Penyedia gerbang pembayaran mengumumkan bahwa versi lama layanannya ditutup pada 1 Oktober. Hari ini 9 Agustus. Kamu ingin membuat tiket yang tidak akan hilang di daftar tunggu.',
          'Versi yang biasa dibuat orang berbunyi: “Update payment gateway”. Tiga kata, jelas bagi penulisnya, dan mustahil diprioritaskan oleh siapa pun yang membacanya sebulan kemudian. Mari diisi sampai layak.') },
      { id: 'tiga', title: 'Isian 1 sampai 3: salin dari sumbernya', body:
        p('Tiga isian pertama tidak butuh pemikiran. Semuanya sudah tersedia di pemberitahuan, jadi kerjakan selagi halamannya masih terbuka.') +
        ol(b('Tanggal tenggat.') + ' “1 Oktober, pukul 00.00 waktu setempat menurut penyedia.” Salin lengkap. Kata “sebelum” dan “sampai dengan” berbeda satu hari.',
          b('Tautan sumber.') + ' Alamat halaman pengumuman, ditambah tangkapan layar suratnya. Halaman bisa pindah, gambar tidak.',
          b('Akibat kalau lewat.') + ' “Pembayaran lewat aplikasi gagal. Penonton hanya bisa membeli di loket.”') +
        p('Isian ketiga adalah bagian yang membuat tiketmu dibaca orang. Tulis akibatnya dari sisi manusia yang mengalaminya. “Permintaan ditolak dengan kode galat” benar secara teknis, tetapi pengelola bioskop baru bergerak ketika membaca kata loket.') +
        anatomy('Judul yang bekerja sendirian', 'Banyak orang hanya akan melihat judulnya. Pastikan intinya ada di sana.',
          ['[Batas 1 Okt]', 'Tanggal di depan, langsung terlihat saat daftar digulir.'],
          ['Pindah ke pembayaran versi baru,', 'Tindakan yang diminta, dengan kata kerja.'],
          ['atau karcis tidak bisa dibayar', 'Akibat yang dipahami orang di luar tim teknis.']) },
      { id: 'mulai', title: 'Isian 4: tanggal paling lambat untuk mulai', body:
        p('Isian ini satu-satunya yang harus kamu hitung. Cara kasarnya cukup untuk tahap awal: ambil tenggat, kurangi waktu cadangan, waktu menunggu, waktu uji, dan taksiran pengerjaan.') +
        table(['Bagian', 'Contoh', 'Mundur sampai'],
          ['Cadangan sebelum tenggat', '4 hari kerja', 'Jumat, 24 September'],
          ['Pemeriksaan toko', '5 hari kerja', 'Jumat, 17 September'],
          ['Uji transaksi sungguhan', '5 hari kerja', 'Jumat, 10 September'],
          ['Pengerjaan', '10 hari kerja', 'Mulai Senin, 30 Agustus']) +
        p('Bacalah dari atas ke bawah sebagai langkah mundur: kolom kanan menyebut hari terakhir pekerjaan sebelumnya harus selesai. Angka sepuluh hari pasti berubah setelah kodenya dibuka. Tulis saja, lalu beri keterangan “taksiran awal, diperiksa ulang 13 Agustus”. Tanggal kasar yang akan diperbaiki lebih berguna daripada kolom kosong yang menunggu kepastian.') +
        p('Kalau hasil hitunganmu jatuh pada tanggal yang sudah lewat, jangan mengubah angkanya supaya terlihat muat. Tulis apa adanya. Tiket dengan tanggal mulai di masa lalu adalah bahan pembicaraan yang kuat untuk memangkas cakupan atau menggeser janji lain, sedangkan tiket yang dipaksa muat akan membuat semua orang tenang sampai pekan terakhir.') },
      { id: 'nama', title: 'Isian 5: satu nama', body:
        p('Tulis satu orang, tanpa nama tim. Orang ini memegang nasib tiketnya: memastikan taksirannya diperiksa, mengabarkan perubahan, dan berteriak kalau tanggal mulainya hampir lewat. Ia boleh menyerahkan pengerjaannya kepada orang lain.',
          'Minta persetujuannya sebelum menulis. Nama yang ditempelkan diam-diam hanya akan menghasilkan orang yang terkejut di pekan terakhir.') +
        quote(b('[Batas 1 Okt] Pindah ke pembayaran versi baru, atau karcis tidak bisa dibayar'),
          'Tenggat: 1 Oktober, 00.00 waktu penyedia', 'Sumber: [tautan] dan tangkapan layar', 'Akibat: pembayaran di aplikasi gagal, penonton harus ke loket', 'Paling lambat mulai: Senin, 30 Agustus (taksiran awal, periksa 13 Agustus)', 'Pemegang: [nama]') +
        p('Bandingkan dengan versi tiga kata di awal. Penerima tiket ini tahu harus berbuat apa tanpa bertanya. Pengelola bioskop bisa ikut membacanya dan menyiapkan loket tambahan sebagai rencana cadangan. Kalau pemegangnya sakit pada pertengahan September, penggantinya tidak perlu mencari surat lama untuk memahami apa yang dipertaruhkan.') },
      { id: 'periksa', title: 'Periksa sebelum menekan simpan', body:
        checks('Tiketmu siap kalau',
          'Judulnya memuat tanggal dan akibat.',
          'Tenggatnya disalin dari sumber, bukan dari ingatan.',
          'Orang di luar tim teknis paham siapa yang dirugikan.',
          'Tanggal mulai tertulis, walaupun masih kasar.',
          'Pemegangnya sudah berkata ya.',
          'Tanggal mulainya juga masuk ke kalender.') +
        p('Butir terakhir sering terlewat. Tiket menunggu dibuka, sedangkan kalender mendatangi orangnya. Keduanya dibutuhkan.') },
      { id: 'luwes', title: 'Kapan boleh dipersingkat', body:
        p('Kalau perubahannya selesai dalam satu jam, lebih cepat mengerjakannya daripada mengisi lima kolom. Lakukan, lalu catat satu baris bahwa sudah beres.',
          'Kalau timmu sering menerima tenggat luar, jadikan lima isian ini templat di alat yang kalian pakai. Jangan menambah kolom keenam sampai ada kejadian nyata yang membuktikan kolom itu diperlukan. Formulir yang panjang akan dilewati, lalu kamu kembali ke “Update payment gateway”.') },
    ],
  },
  {
    no: 12, kind: 'Refleksi', slug: 'w37-12-kalimat-penunda-di-timmu',
    title: 'Kalimat Penunda Apa yang Paling Laku di Timmu?',
    excerpt: 'Setiap tim punya kalimat andalan untuk menggeser pekerjaan. Kenali kalimatmu, telusuri apa yang disembunyikannya, lalu siapkan pengganti yang lebih jujur.',
    tags: ['Refleksi', 'Komunikasi'],
    lead: '“Habis rilis ini.” “Bulan depan agak longgar.” “Nanti sekalian.” Kalau salah satunya terdengar dengan suara rekan kerjamu, atau suaramu sendiri, kamu berada di tempat yang tepat.',
    sections: [
      { id: 'kumpul', title: 'Kumpulkan dulu kalimatnya', body:
        p('Selama sehari dua hari, dengarkan percakapan tim seperti pemulung kata. Catat setiap kalimat yang menggeser pekerjaan tanpa menyebut tanggal. Jangan mengoreksi siapa pun, cukup catat.',
          'Kalau ingin lebih cepat, cari di riwayat obrolan: “nanti”, “habis ini”, “kapan-kapan”, “longgar”. Perhatikan juga tulisanmu sendiri. Kebanyakan orang menemukan bahwa mereka punya satu kalimat favorit yang diulang hampir tanpa sadar.') +
        p('Satu hal yang perlu dijaga: jangan jadikan daftar ini bahan ejekan. Begitu orang merasa kalimatnya dikumpulkan untuk ditertawakan, mereka akan berhenti bicara jujur di rapat. Kalau mau dibagikan, bagikan kalimatmu sendiri lebih dulu.') },
      { id: 'arti', title: 'Apa yang disembunyikan tiap kalimat', body:
        p('Kalimat penunda jarang berisi kebohongan. Ia menutupi sesuatu yang lebih sulit diucapkan. Cocokkan temuanmu:') +
        table(['Kalimat', 'Yang mungkin ingin dikatakan'],
          ['“Masih lama.”', 'Aku belum membaca isinya.'],
          ['“Habis rilis ini.”', 'Aku tidak punya ruang, dan tidak tahu kapan punya.'],
          ['“Bulan depan agak longgar.”', 'Aku berharap keadaannya berubah sendiri.'],
          ['“Nanti sekalian.”', 'Pekerjaan ini membosankan kalau dikerjakan sendirian.'],
          ['“Tunggu kabar dari sana.”', 'Aku tidak yakin ini tugasku.']) +
        p('Kolom kanan lebih tidak nyaman dan jauh lebih berguna. “Aku belum membaca isinya” bisa diselesaikan dalam satu jam. “Aku tidak yakin ini tugasku” bisa diselesaikan dengan satu pertanyaan. Selama yang terucap hanya kolom kiri, tidak ada yang bisa membantu.') +
        p('Coba tebak dulu sebelum bertanya kepada orangnya, lalu tanyakan dengan nada ingin membantu: “Bagian mana yang bikin ini susah dimulai?” Pertanyaan itu memberi ruang untuk jawaban dari kolom kanan. “Kenapa belum dikerjakan?” hampir selalu menghasilkan kalimat penunda berikutnya.') },
      { id: 'jejak', title: 'Telusuri satu yang pernah berakhir buruk', body:
        p('Pilih satu pekerjaan yang ujungnya lembur, permintaan maaf, atau keduanya. Lalu jawab beberapa pertanyaan ini di kertas:') +
        ol('Siapa yang pertama kali mengucapkan kalimat penundanya, dan siapa yang mengangguk?',
          'Informasi apa yang belum diketahui saat itu? Berapa lama waktu yang dibutuhkan untuk mengetahuinya?',
          'Setelah kalimat itu, kapan pekerjaan tersebut dibicarakan lagi?',
          'Apa yang menang pada pekan-pekan di antaranya? Apakah semuanya memang lebih penting?') +
        p('Pertanyaan keempat kerap memunculkan jawaban campuran. Sebagian yang menang memang pantas menang. Sebagian lagi hanya lebih dekat, lebih mudah, atau lebih menyenangkan. Tandai kelompok kedua, karena di situlah waktumu sebenarnya tersedia.',
          'Kalau kamu yang mengangguk, perhatikan juga alasannya. Ada orang yang diam karena setuju, dan ada yang diam karena tidak ingin menjadi perusak suasana. Diam jenis kedua adalah informasi yang hilang dari rapat.') },
      { id: 'terjemah', title: 'Siapkan terjemahannya', body:
        p('Mengubah kebiasaan bicara lebih mudah kalau penggantinya sudah tersedia. Contoh berikut sengaja dibuat hampir sama panjang dengan aslinya.') +
        vs('Sama pendek, lebih terang', 'Yang biasa', 'Yang bisa dipakai',
          ['Masih lama', 'Belum kubaca. Kubaca Kamis.'], ['Habis rilis ini', 'Mulai tanggal 14, setelah rilis.'], ['Nanti sekalian', 'Digabung dengan pekerjaan X, tanggal 20.'], ['Tunggu kabar', 'Kutanya hari ini, kukabari besok.']) +
        p('Ucapkan versi kananmu dengan ringan. Kalau terdengar seperti teguran, orang akan bertahan dan kalimat lamanya pindah ke ruang obrolan lain. Paling aman, mulai dengan mengoreksi diri sendiri di depan orang lain: “Masih lama. Eh, sebenarnya aku belum baca. Besok kubaca.”') },
      { id: 'hasil', title: 'Kalau jawabanmu ternyata baik-baik saja', body:
        ul(b('Kalimat penundamu selalu diikuti tanggal.') + ' Timmu sudah punya kebiasaan yang sehat. Jaga dengan melihat apakah tanggal itu benar-benar ditepati.',
          b('Banyak yang tertunda, sedikit yang berakibat.') + ' Mungkin daftar kerjamu memuat terlalu banyak hal yang tidak perlu. Menghapus lebih tepat daripada menjadwalkan.',
          b('Semuanya tertunda dan semuanya penting.') + ' Masalahnya sudah melampaui cara bicara. Beban timnya terlalu besar, dan itu perlu disampaikan kepada orang yang bisa mengurangi atau menambah.') +
        p('Golongan ketiga perlu diingat baik-baik. Memperhalus bahasa tidak akan menciptakan jam kerja. Kalau setelah semua kalimat diberi tanggal ternyata tanggalnya saling bertumpuk, tumpukan itulah yang perlu kamu tunjukkan.') },
      { id: 'langkah', title: 'Langkah berikutnya', body:
        p('Tulis satu kalimat penundamu di secarik kertas, dan di sebelahnya satu pengganti. Tempel di tempat yang terlihat ketika kamu ikut rapat. Selama beberapa pertemuan, tugasmu hanya menangkap kalimat itu ketika keluar dari mulutmu sendiri dan menambahkan tanggal.',
          'Setelah kebiasaan itu mulai terasa biasa, ajak satu rekan melakukan hal yang sama. Dua orang yang saling mengingatkan dengan ramah sudah cukup untuk mengubah bunyi sebuah rapat, tanpa peraturan baru dan tanpa poster.') },
    ],
  },
];
