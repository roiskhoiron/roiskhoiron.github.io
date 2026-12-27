import { p, ul, ol, b, c, pre, quote, table, checks, story, chat, iceberg, halve, fig, node, arr, row, anatomy, cycle } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 13, kind: 'Bab', slug: 'w50-13-satu-tanda-yang-hilang',
    title: 'Satu Tanda yang Hilang di Tengah Jawaban Cepat',
    excerpt: 'Klaim hari ke-30 ditolak padahal aturannya “sampai 30 hari”. Kodenya rapi, tesnya hijau. Bagaimana kesalahan sekecil itu lolos dari semua orang?',
    tags: ['Asisten AI', 'Pengujian'],
    lead: 'Kesalahan yang paling sulit dilihat tidak berteriak. Ia berdiri dengan baju rapi di baris keempat, dan semua orang yang lewat mengangguk kepadanya.',
    sections: [
      { id: 'telepon', title: 'Keluhan yang terdengar mustahil', body:
        p('Bagian klaim melapor: seorang nasabah ditolak aplikasi, padahal ia mengajukan tepat pada hari ke-30. Aturannya jelas, sampai 30 hari setelah kejadian. Kamu membuka fungsi yang dibuat pekan lalu bersama asisten AI dan membacanya pelan-pelan.') +
        anatomy('Baris yang menolak nasabah', 'Dibaca sebagai kata, aturannya langsung terdengar berbeda.',
          ['selisihHari', 'Berapa hari sejak kejadian. Untuk nasabah ini, 30.'],
          ['&lt;', 'Harus lebih kecil. Sama besar tidak dihitung.'],
          ['30', 'Batas dari aturan. Angkanya benar.']) +
        p('Hari ke-29 lolos, hari ke-30 tidak. Seharusnya ' + c('<=') + '. Angkanya tepat, nama variabelnya tepat, letaknya tepat. Yang kurang hanya satu tanda sama dengan.') },
      { id: 'lolos', title: 'Empat pintu yang terbuka', body:
        p('Sebelum sampai ke nasabah, kode itu melewati beberapa penjaga. Menarik untuk melihat kenapa tidak satu pun menahannya.') +
        story('Perjalanan satu tanda', 'Setiap penjaga bekerja, dan masing-masing mengandalkan penjaga lain.',
          { at: 'Usulan', title: 'Asisten menulis kodenya', text: 'Pola “kurang dari batas” sangat umum. Kalimat “sampai” tidak ikut diperhatikan.' },
          { at: 'Tes', title: 'Asisten menulis tesnya', text: 'Hari ke-10 boleh, hari ke-45 ditolak. Keduanya lolos dengan tanda mana pun.', tag: 'hijau', mood: 'up' },
          { at: 'Kamu', title: 'Membaca sekilas', text: 'Bentuknya wajar dan tesnya hijau. Tidak ada yang memintamu berhenti.' },
          { at: 'Peninjau', title: 'Menyetujui', text: 'Ia melihat tes sudah ada, lalu membahas penamaan berkas.' },
          { at: 'Nasabah', title: 'Hari ke-30', text: 'Penjaga terakhir ternyata orang yang membutuhkan uangnya.', mood: 'down', tag: 'ditolak' }) +
        p('Tidak ada yang malas dalam rantai itu. Persoalannya, penjaga kedua dan ketiga menerima petunjuk dari penjaga pertama. Pemeriksaan yang sumbernya sama hanya mengulang keyakinan yang sama.') +
        p('Perhatikan bahwa menambah penjaga kelima dengan bekal yang sama tidak banyak menolong. Yang dibutuhkan adalah satu penjaga dengan sumber berbeda, misalnya orang bagian klaim yang membaca daftar contohnya selama dua menit. Ia tidak perlu mengerti kode untuk berkata, “Lho, hari ke-30 kok tidak ada?”') },
      { id: 'ragu', title: 'Yang hilang adalah momen ragu', body:
        p('Adil untuk diakui bahwa kesalahan batas sudah dibuat manusia jauh sebelum ada asisten kode. Para programmer bahkan punya nama untuknya, ' + b('off-by-one') + ', alias meleset satu. Alat tidak menciptakannya.',
          'Yang berubah adalah peluangmu untuk menangkapnya. Ketika mengetik tanda pembanding sendiri, banyak orang berhenti sebentar dan bergumam, “tiga puluhnya ikut tidak ya?” Gumaman itu gratis dan otomatis. Pada kode yang datang sudah jadi, gumamannya harus kamu bawa dengan sengaja, karena tidak ada jari yang tertahan.') },
      { id: 'periksa', title: 'Memeriksa tanpa mengulang semuanya', body:
        p('Memeriksa jawaban cepat tidak berarti menulis ulang jawabannya. Cukup arahkan perhatian ke tempat yang secara umum rawan, lalu ambil bukti dari luar kode.') +
        table(['Yang kamu lihat di kode', 'Pertanyaan yang harus dijawab'],
          ['Pembanding dengan angka', 'Tepat di angka itu, hasilnya apa?'],
          ['Tanggal atau jam', 'Zona waktu mana, dan pergantian harinya kapan?'],
          ['Pembulatan atau pembagian', 'Ke atas, ke bawah, dan siapa yang menanggung sisanya?'],
          ['Daftar yang diolah', 'Kalau kosong, atau isinya satu?'],
          ['Data dari luar', 'Kalau tidak datang, atau datang dua kali?']) +
        p('Untuk fungsi klaim, baris pertama sudah cukup menemukan masalahnya. Tulis satu tes hari ke-30 dengan jawaban yang kamu ambil dari aturan, jalankan, dan warnanya berubah merah dalam sedetik. Merah itu kabar baik karena datang di layarmu, sebelum sampai ke telepon.') +
        p('Tabel itu juga bisa kamu pakai saat meminta bantuan asisten. Tanyakan, “Di mana saja fungsi ini punya batas, dan apa yang terjadi tepat di sana?” Ia sering menunjukkan tempatnya dengan baik. Hasil yang seharusnya tetap kamu ambil dari aturan.') },
      { id: 'setelah', title: 'Setelah tandanya dibetulkan', body:
        p('Perbaikannya satu karakter. Pekerjaannya belum selesai di situ, karena kode yang salah sudah sempat memutuskan nasib orang.') +
        ol(b('Cari korban lainnya.') + ' Klaim mana saja yang ditolak pada selisih tepat 30 hari sejak kode itu tayang?',
          b('Beri tahu bagian yang menghadapinya.') + ' Mereka perlu daftarnya, bersama kalimat yang jujur tentang penyebabnya.',
          b('Tinggalkan tesnya.') + ' Hari ke-29, 30, dan 31, supaya tidak ada yang mengembalikan tanda lama saat merapikan kode.',
          b('Cari saudaranya.') + ' Kalau pola ini diterima sekali, mungkin ia diterima juga di batas waktu banding atau perpanjangan polis.') +
        p('Urutan ini sengaja mendahulukan orang. Tes dan perapian kode bisa menunggu satu jam, sedangkan nasabah yang ditolak mungkin sedang menghitung biaya rumah sakit.') },
      { id: 'secukupnya', title: 'Cepat dan benar masih bisa bertemu', body:
        p('Pelajarannya tidak menuntutmu kembali mengetik semuanya. Dengan asisten, fungsi itu selesai dalam semenit, dan memeriksa batasnya mungkin butuh lima menit. Totalnya tetap jauh di bawah setengah hari.',
          'Yang mahal adalah melewatkan lima menit itu. Nasabah yang ditolak pada hari ke-30 tidak melihat kode yang rapi. Ia hanya melihat layar yang berkata tidak, pada hari terakhir ia masih berhak mendengar ya.') },
    ],
  },
  {
    no: 14, kind: 'Situasi', slug: 'w50-14-keluhan-tepat-di-garis-batas',
    title: 'Satu Orang Ditolak Tepat di Hari Terakhir',
    excerpt: 'Keluhannya cuma satu, dan sistem “bekerja sesuai kode”. Kenali tanda kesalahan batas dan gunakan sepuluh menit pertama dengan urutan yang benar.',
    tags: ['Bug', 'Layanan'],
    lead: '“Pendaftaran ditutup tanggal 20, kan? Bu, sekarang masih tanggal 20.” Di seberang telepon ada orang tua murid, dan layarnya menampilkan kata Ditutup.',
    sections: [
      { id: 'momen', title: 'Ciri keluhannya', body:
        p('Sekolah membuka pendaftaran murid baru lewat situs. Ratusan orang mendaftar tanpa masalah. Pada hari terakhir, beberapa orang tidak bisa masuk. Petugas tata usaha meneruskan laporannya kepadamu.',
          'Ada tiga ciri yang patut membuatmu waspada. Jumlah pelapornya sedikit. Mereka semua berada di ujung: hari terakhir, usia minimal, nilai paling pas. Dan kalimat mereka selalu mengandung aturan, seperti “katanya sampai” atau “tertulis minimal”.') +
        chat('Percakapan yang mudah berakhir salah', 'Jawaban pertama terdengar meyakinkan dan menutup pintu.',
          { who: 'Tata usaha', text: 'Ada wali murid yang tidak bisa daftar. Katanya masih tanggal 20.' },
          { who: 'Kamu', text: 'Sistemnya normal kok, yang lain bisa.', me: true },
          { who: 'Tata usaha', text: 'Yang lain daftarnya kemarin.' }) +
        p('Ciri lain yang sering luput adalah waktunya. Keluhan jenis ini datang bergerombol pada hari tertentu, lalu hilang sendiri. Begitu tanggalnya lewat, tidak ada lagi yang mencoba, dan semua orang mengira masalahnya sudah beres. Tahun depan ia kembali pada hari yang sama, ke petugas yang mungkin sudah berbeda.') },
      { id: 'terjadi', title: 'Yang sedang terjadi', body:
        p('Batas penutupan disimpan sebagai ' + c('2027-06-20') + '. Bagi manusia, tulisan itu berarti sepanjang hari sampai tengah malam. Bagi banyak program, tanggal tanpa jam dibaca sebagai pukul 00.00, yaitu awal hari itu. Jadi pendaftaran sudah ditutup sejak detik pertama tanggal 20.',
          'Kalau servernya memakai waktu UTC, ceritanya bertambah aneh. Pukul 00.00 UTC sama dengan pukul 07.00 di Jakarta. Orang yang bangun subuh masih bisa mendaftar, yang mencoba setelah sarapan ditolak. Laporan dari lapangan akan terdengar saling bertentangan, padahal semuanya benar.') +
        fig('Tanggal 20, menurut siapa?', 'Contoh dengan server UTC dan sekolah di wilayah WIB.',
          row(node('Tanggal 20, 00.00 WIB', 'masih buka'), arr(), node('07.00 WIB', 'server menutup', true), arr(), node('23.59 WIB', 'batas menurut wali murid'))) +
        p('Kamu tidak perlu mengetahui semua ini pada menit pertama. Cukup curiga bahwa “hari” menurut manusia dan “hari” menurut program bisa memiliki awal dan akhir yang berlainan. Dengan kecurigaan itu, kamu akan bertanya jam berapa orang itu mencoba, dan jawabannya langsung mempersempit pencarian.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        p('Hari ini juga hari terakhir, jadi waktu lebih berharga daripada penjelasan. Dahulukan orangnya.') +
        ol(b('Menit 0–2: percaya dulu.') + ' Minta jam percobaan dan tangkapan layarnya. Jangan membalas “normal” sebelum mencoba dengan tanggal yang sama.',
          b('Menit 2–4: ulangi keadaannya.') + ' Coba mendaftar sekarang, sebagai wali murid. Kalau kamu ikut ditolak, buktinya sudah di tangan.',
          b('Menit 4–6: buka jalan sementara.') + ' Minta izin kepada tata usaha untuk memundurkan batas satu hari, atau catat pendaftar secara manual.',
          b('Menit 6–8: beri kabar.') + ' Petugas telepon perlu kalimat yang bisa langsung dibacakan.',
          b('Menit 8–10: hitung yang terdampak.') + ' Lihat catatan percobaan yang ditolak sejak batas itu aktif.') +
        p('Memperbaiki kodenya sengaja tidak ada dalam daftar. Itu datang setelah tidak ada lagi orang yang tertahan di depan pintu.') },
      { id: 'kabar', title: 'Kalimat untuk petugas', body:
        quote('“Mohon maaf, situs kami menutup pendaftaran lebih awal dari yang tertulis. Hari ini Bapak/Ibu tetap bisa mendaftar. Silakan coba lagi setelah pukul [jam], atau sebutkan nama anak dan nomor telepon, kami catat sekarang.”') +
        p('Pesan itu mengakui kesalahan, memastikan haknya, dan memberi dua jalan. Tidak ada kata “UTC” di dalamnya. Penjelasan teknis simpan untuk catatan tim.') +
        p('Bacakan sekali kepada petugasnya dan tanyakan apakah kalimat itu enak diucapkan. Ia yang akan mengulanginya berkali-kali hari ini, dan ia tahu bagian mana yang biasanya memancing pertanyaan lanjutan.') },
      { id: 'sesudah', title: 'Setelah pintunya terbuka', body:
        p('Barulah kamu kembali ke kode. Simpan batasnya sebagai waktu yang lengkap dengan zona, misalnya awal tanggal 21 waktu setempat, lalu tolak hanya bila sudah mencapai saat itu. Kalimat “sebelum tanggal 21 dimulai” jauh lebih sulit disalahartikan daripada “sampai tanggal 20”.') +
        ul('Tambahkan tes untuk pukul 23.59 tanggal 20 dan pukul 00.00 tanggal 21.',
          'Cari batas lain di situs yang sama: unggah berkas, pembayaran, daftar ulang.',
          'Tampilkan jamnya di layar: “Ditutup Minggu, 20 Juni pukul 23.59 WIB.”') +
        p('Butir ketiga ikut menolong orang yang tidak pernah menelepon. Tidak semua yang ditolak akan mengeluh. Sebagian hanya menutup laman dan mengira ia terlambat.') },
      { id: 'kecuali', title: 'Kalau sistemnya ternyata benar', body:
        p('Kadang setelah dicek, pelapornya memang mencoba pada tanggal 21 dini hari. Aturannya bekerja. Keluhan itu tetap berguna, sebab ia menunjukkan bahwa layarnya tidak menjelaskan alasan penolakan dengan cukup terang.',
          'Yang perlu dihindari adalah memutuskan “ia pasti salah” dari jumlah pelapor. Kesalahan di garis batas memang hanya mengenai orang yang berdiri tepat di garis. Satu suara dari sana bisa mewakili semua orang yang akan sampai ke garis itu.') },
    ],
  },
  {
    no: 15, kind: 'Konsep', slug: 'w50-15-kesalahan-tinggal-di-perbatasan',
    title: 'Kesalahan Suka Tinggal di Perbatasan',
    excerpt: 'Hanya angka tepat di batas yang bisa membedakan dua aturan yang mirip. Pahami kenapa begitu, dan kamu tahu ke mana harus melihat lebih dulu.',
    tags: ['Pengujian', 'Logika'],
    lead: 'Dua orang berdebat apakah pintu air dibuka saat permukaan “mencapai” atau “melewati” dua meter. Pada 364 hari dalam setahun, perdebatan itu tidak ada gunanya.',
    sections: [
      { id: 'prinsip', title: 'Dua aturan yang tampak kembar', body:
        p('Toko memberi potongan untuk belanja “minimal Rp100.000”. Dalam kode, aturan itu bisa ditulis ' + c('total >= 100000') + ' atau, kalau keliru, ' + c('total > 100000') + '. Coba beberapa pembeli:') +
        table(['Total belanja', c('>='), c('>'), 'Bisa membedakan?'],
          ['Rp40.000', 'Tidak dapat', 'Tidak dapat', 'Tidak'],
          ['Rp99.999', 'Tidak dapat', 'Tidak dapat', 'Tidak'],
          ['Rp100.000', b('Dapat'), b('Tidak dapat'), b('Ya')],
          ['Rp100.001', 'Dapat', 'Dapat', 'Tidak'],
          ['Rp750.000', 'Dapat', 'Dapat', 'Tidak']) +
        p('Untuk belanja dalam rupiah bulat, dari semua angka yang mungkin, hanya ' + b('satu') + ' yang sanggup menunjukkan perbedaan. Kamu bisa mencoba seribu pembeli dan tetap tidak menemukan kesalahannya kalau tidak ada yang berdiri tepat di garis.',
          'Itulah prinsipnya: di dalam sebuah wilayah, aturan yang mirip memberi jawaban sama. Di garis pemisah, mereka berpisah.') +
        p('Akibat praktisnya menyenangkan. Kamu tidak perlu mencoba ratusan nilai untuk merasa yakin. Beberapa nilai yang ditempatkan dengan cermat memberi tahu lebih banyak daripada banyak nilai yang dipilih sembarangan, dan jauh lebih cepat dijelaskan kepada orang lain.') },
      { id: 'bahasa', title: 'Bahasa sehari-hari kabur tepat di garis', body:
        p('Orang jarang keliru soal angka seratus ribu. Yang kabur adalah kata di depannya. “Di atas 17 tahun”, “sampai tanggal 5”, “antara jam 8 dan 10”, “kurang dari sama dengan”. Dalam percakapan, kekaburan itu tidak terasa karena kasus tepat di garis jarang muncul.',
          'Program tidak punya kemewahan untuk kabur. Ia harus memilih salah satu tanda, dan ia akan memilih tanpa memberi tahu bahwa ada pilihan. Asisten AI pun begitu. Ia membaca kalimatmu yang kabur, lalu mengisi dengan bentuk yang paling lazim.') +
        ul(b('Mulai, minimal, paling sedikit') + ' berarti angkanya ikut.',
          b('Sampai, maksimal, paling banyak') + ' pada umumnya juga berarti angkanya ikut.',
          b('Di atas, lebih dari, sebelum') + ' berarti angkanya tidak ikut, walau banyak orang memakainya dengan longgar.') +
        p('Kebiasaan yang membantu adalah mengganti kata dengan contoh. Daripada menulis “anak di bawah lima tahun gratis”, tulis juga “anak yang hari ini berulang tahun kelima membayar”. Kalimat kedua terdengar cerewet, tetapi tidak ada lagi yang bisa membacanya dengan dua cara. Penjaga loket, programmer, dan asisten AI akan sampai pada jawaban yang sama tanpa perlu saling menelepon.') },
      { id: 'lain', title: 'Perbatasan di luar layar', body:
        p('Lift gedung bertuliskan maksimal 10 orang. Tidak ada yang khawatir ketika isinya tiga. Ketegangan muncul saat orang kesepuluh melangkah masuk, dan semua mata menoleh ke orang kesebelas.',
          'Dalam olahraga, wasit garis berdiri di garis karena di sanalah perselisihan terjadi. Bola di tengah lapangan tidak membutuhkan hakim. Aturan “bola yang menyentuh garis dianggap masuk” dibuat sebelum pertandingan, supaya tidak dirundingkan saat skor sedang ketat.',
          'Pengujian kode meniru wasit itu. Kamu menempatkan orang di garis, dan kamu menyepakati bunyi aturannya sebelum bola datang.') +
        p('Kesepakatan yang dibuat sebelumnya juga melindungi wasitnya. Ia tidak perlu tampak memihak, karena ia hanya membacakan aturan.') },
      { id: 'macam', title: 'Garis yang tidak kelihatan seperti garis', body:
        p('Angka hanya salah satu bentuk perbatasan. Begitu tahu bentuknya, kamu akan melihatnya di banyak tempat:') +
        iceberg('Batas dalam sebuah fitur', 'Yang di atas tertulis di tiket. Yang di bawah harus kamu cari.', 'Angka di dalam aturan',
          'Kosong dan berisi: keranjang tanpa barang', 'Pertama dan terakhir: halaman hasil paling akhir', 'Pergantian: tengah malam, akhir bulan, 29 Februari', 'Peralihan: sebelum dan sesudah aturan baru berlaku') +
        p('Baris terakhir sering dilupakan. Ketika tarif berubah pada tanggal 1, pesanan yang dibuat tanggal 31 dan dibayar tanggal 1 berada tepat di garis. Kodenya harus tahu tanggal mana yang dipakai.') },
      { id: 'retak', title: 'Yang tidak dijamin oleh prinsip ini', body:
        p('Memeriksa garis batas tidak menemukan semua jenis kesalahan. Kalau rumus potongannya sendiri keliru, misalnya sepuluh persen ditulis seratus persen, semua pembeli di dalam wilayah ikut salah dan kasus biasa sudah cukup untuk menangkapnya. Karena itu, sertakan setidaknya satu angka di tengah wilayah.',
          'Prinsip ini juga mengandaikan kamu tahu di mana garisnya. Kalau ada pengecualian yang tidak tertulis, misalnya anggota koperasi mendapat batas lebih rendah, garis itu tidak akan tampak di kode mana pun. Ia hanya diketahui oleh orangnya.') },
      { id: 'pakai', title: 'Kebiasaan melihat ke garis dulu', body:
        p('Setiap kali membaca kode yang berisi pembanding, tunda pertanyaan “apakah ini benar?” dan mulai dari “di mana garisnya?”. Pertanyaan kedua lebih mudah dijawab, dan jawabannya langsung memberimu contoh untuk dicoba.',
          'Untuk satu garis, jawabannya cukup satu kalimat: “Kalau belanjanya pas seratus ribu, dapat.” Kirim kalimat itu kepada orang yang membuat aturan. Kalau ia menjawab dalam dua detik, kamu aman. Kalau ia terdiam, kamu baru saja menemukan keputusan yang belum pernah dibuat siapa pun.') },
    ],
  },
  {
    no: 16, kind: 'Mitos', slug: 'w50-16-tes-hijau-berarti-aman',
    title: 'Mitos: Semua Tes Hijau, Jadi Sudah Aman',
    excerpt: 'Warna hijau berarti semua yang ditanyakan sudah terjawab. Ia diam soal yang lupa ditanyakan, apalagi kalau kode dan tesnya lahir dari sumber yang sama.',
    tags: ['Pengujian', 'Asisten AI'],
    lead: 'Murid yang menulis soal ujiannya sendiri hampir pasti lulus. Tidak ada yang curang di situ. Ia hanya tidak akan menanyakan hal yang tidak ia sadari.',
    sections: [
      { id: 'terasa', title: 'Kenapa hijau begitu menenangkan', body:
        p('Rasa aman itu diperoleh dengan jujur. Tes otomatis memang menangkap banyak hal, dan tim yang memilikinya biasanya tidur lebih nyenyak. Setelah ratusan kali hijau berarti baik, otakmu berhenti membaca isinya. Hijau menjadi lampu lalu lintas: jalan.',
          'Padahal lampu itu menjawab pertanyaan yang sempit. Artinya: ' + b('untuk contoh yang ditulis, hasilnya sama dengan yang diharapkan penulisnya.') + ' Dua celah tersisa di dalam kalimat itu. Contohnya mungkin kurang, dan harapannya mungkin keliru.') },
      { id: 'sumber', title: 'Kode dan tes dari tangan yang sama', body:
        p('Celah itu melebar ketika kamu meminta asisten AI menulis fungsi, lalu berkata “buatkan tesnya sekalian”. Ia akan membaca fungsi yang baru dibuat dan menuliskan perilakunya. Kalau fungsinya keliru, tesnya mencatat kekeliruan itu sebagai kebenaran.') +
        pre('// Aturan: denda buku Rp1.000 per hari, paling banyak Rp20.000\nfunction denda(hariTelat) {\n  return hariTelat * 1000;\n}\n\ntest("telat 3 hari", () => expect(denda(3)).toBe(3000));\ntest("telat 30 hari", () => expect(denda(30)).toBe(30000));') +
        p('Dua tes, dua-duanya hijau. Tes kedua bahkan melindungi kesalahannya. Orang yang nanti memperbaiki batas Rp20.000 akan melihat tes itu berubah merah, lalu ragu apakah perbaikannya yang salah.',
          'Manusia bisa melakukan hal yang sama. Penulis yang salah paham tentang aturan akan salah paham juga ketika menulis tesnya. Alat hanya membuatnya terjadi lebih cepat dan dengan penampilan lebih lengkap.') +
        p('Penyebabnya mudah dilihat kalau kamu mengikuti asal angkanya. Angka 30.000 di tes itu tidak diambil dari aturan perpustakaan. Ia diambil dari keluaran fungsi. Tes yang disusun begitu berguna untuk mengetahui apakah perilaku berubah, tetapi tidak pernah bisa memberi tahu apakah perilakunya benar sejak awal.') },
      { id: 'biaya', title: 'Yang kamu bayar', body:
        ul('Tinjauan menjadi dangkal, karena peninjau melihat “12 tes lolos” dan menganggap bagian itu sudah diurus.',
          'Bug bertahan lebih lama. Saat keluhan datang, orang mencari di bagian yang tidak punya tes.',
          'Jumlah tes menjadi tujuan. Tes bertambah di tempat yang mudah, sementara bagian yang rawan tetap sepi.',
          'Kepercayaan rusak dua kali: pertama pada kodenya, lalu pada seluruh tesnya.') +
        p('Kerugian terakhir paling lama pulihnya. Tim yang pernah dikecewakan tesnya sendiri akan mulai mengabaikan warna merah juga, dan pada saat itu tes yang baik pun tidak lagi didengar.') },
      { id: 'ganti', title: 'Baca tes sebagai daftar pertanyaan', body:
        p('Pengganti mitos ini adalah cara membaca. Tutup dulu kodenya, buka berkas tesnya saja, dan terjemahkan setiap tes menjadi pertanyaan. Kemudian tulis pertanyaan yang tidak ada.') +
        table(['Pertanyaan', 'Sudah ada tesnya?'],
          ['Telat tiga hari berapa?', 'Sudah'],
          ['Telat tiga puluh hari berapa?', 'Sudah, dengan jawaban keliru'],
          ['Tidak telat sama sekali?', 'Belum'],
          ['Tepat dua puluh hari, saat mencapai batas?', 'Belum'],
          ['Dua puluh satu hari, apakah berhenti naik?', 'Belum'],
          ['Dikembalikan lebih awal, apakah jadi minus?', 'Belum']) +
        p('Baris yang belum terjawab itulah hasil kerjamu, dan tidak ada warna yang bisa memberitahukannya. Ambil jawabannya dari aturan perpustakaan. Kalau kamu mengambilnya dengan menjalankan kode, kamu kembali ke soal ujian buatan murid sendiri.',
          'Asisten tetap berguna di sini asalkan perintahnya diubah. Berikan aturannya tanpa kodenya, lalu minta daftar kasus yang patut diuji. Kasus-kasusnya sering bagus. Hasil yang seharusnya tetap kamu cocokkan sendiri.') },
      { id: 'uji', title: 'Uji apakah tesnya bisa merah', body:
        p('Ada percobaan dua menit yang jujur: rusak kodenya dengan sengaja. Ganti ' + c('* 1000') + ' menjadi ' + c('* 999') + ', atau hapus satu syarat. Kalau semua tes masih hijau, bagian itu sebenarnya tidak dijaga siapa pun.') +
        cycle('Memastikan penjaganya bangun', 'Lakukan pada bagian yang memegang uang atau hak orang. Tidak perlu pada semua fungsi.', 'tes',
          ['Rusak', 'satu syarat dengan sengaja.'],
          ['Jalankan', 'dan lihat apakah ada yang merah.'],
          ['Tambah', 'tes bila semuanya tetap hijau.'],
          ['Pulihkan', 'kodenya, pastikan hijau kembali.']) +
        p('Percobaan ini sering mengejutkan. Bagian yang kamu kira paling aman bisa saja tetap hijau setelah satu syaratnya dihapus. Jangan lupa memulihkan kodenya sebelum mengerjakan hal lain, dan lakukan di cabang terpisah supaya kerusakan yang disengaja tidak ikut terkirim.') },
      { id: 'benar', title: 'Kapan hijau memang cukup', body:
        p('Untuk perubahan yang tidak dimaksudkan mengubah perilaku, misalnya merapikan nama atau memecah fungsi panjang, tes yang hijau adalah kabar yang kuat. Tes itu sudah ada sebelum perubahanmu dan tidak ikut kamu ubah. Sumbernya berbeda, jadi kesaksiannya bernilai.',
          'Hijau juga cukup ketika contohnya ditulis lebih dulu bersama orang yang paham aturannya. Di situ warna hijau berarti “sesuai kesepakatan”, dan kesepakatannya punya saksi manusia.',
          'Selain dua keadaan itu, perlakukan hijau sebagai izin untuk melanjutkan pemeriksaan. Tanyakan satu hal sebelum merilis: siapa yang memilih pertanyaannya?') },
    ],
  },
  {
    no: 17, kind: 'Praktik', slug: 'w50-17-tiga-tes-untuk-setiap-batas',
    title: 'Tiga Tes Kecil untuk Setiap Angka Batas',
    excerpt: 'Sebelum, tepat di, dan sesudah batas. Resep pendek untuk menguji aturan berisi angka, dikerjakan penuh pada batas pinjam alat di bengkel sekolah.',
    tags: ['Pengujian', 'Praktik kode'],
    lead: 'Cari satu kata “maksimal” di kode yang sedang kamu kerjakan. Kalau ketemu, kamu sudah punya bahan untuk lima belas menit ke depan.',
    sections: [
      { id: 'resep', title: 'Resepnya', body:
        ol('Tulis aturannya sebagai satu kalimat, lengkap dengan angkanya.',
          'Ambil tiga nilai: satu langkah sebelum batas, tepat di batas, satu langkah sesudahnya.',
          'Tulis hasil yang seharusnya untuk ketiganya, ' + b('tanpa menjalankan kode') + '.',
          'Tanyakan nilai tengahnya kepada pemilik aturan kalau kamu ragu sedikit saja.',
          'Baru tulis dan jalankan tesnya.') +
        p('Kunci resep ini ada pada nomor tiga. Begitu melihat keluaran program, kamu akan sulit membayangkan jawaban lain. Tuliskan jawabanmu selagi pikiranmu masih netral.') },
      { id: 'kasus', title: 'Kasusnya: pinjam alat di bengkel', body:
        p('Bengkel praktik sebuah SMK meminjamkan alat. Aturannya tertempel di dinding: “Siswa boleh memegang paling banyak 3 alat dalam satu waktu.” Kamu menerima fungsi ini:') +
        pre('// true kalau siswa boleh meminjam satu alat lagi\nfunction bolehPinjam(jumlahDipegang) {\n  return jumlahDipegang <= 3;\n}') +
        p('Sekilas cocok dengan kalimat di dinding: paling banyak tiga, jadi kurang dari sama dengan tiga. Kesalahan jenis ini licin karena tandanya terdengar benar. Lanjutkan resepnya.') +
        p('Bayangkan akibatnya kalau dibiarkan. Alat keempat keluar dari bengkel, tidak ada yang sadar, dan minggu berikutnya dua kelompok tidak kebagian kunci inggris. Tidak ada pesan galat sama sekali. Yang muncul hanya keluhan bahwa alat bengkel “selalu kurang”, dan orang akan mencari penyebabnya di rak.') },
      { id: 'isi', title: 'Mengisi tiga nilai', body:
        p('Batasnya tiga alat ' + b('setelah') + ' meminjam. Fungsinya menerima jumlah ' + b('sebelum') + ' meminjam. Tulis keduanya supaya tidak tertukar.') +
        table(['Sedang dipegang', 'Setelah pinjam satu', 'Seharusnya', 'Kata kodenya'],
          ['1', '2', 'Boleh', 'Boleh'],
          ['2', '3', 'Boleh', 'Boleh'],
          ['3', '4', b('Tidak boleh'), b('Boleh')]) +
        p('Baris terakhir membongkarnya. Siswa yang sudah memegang tiga alat bisa membawa pulang yang keempat. Perbaikannya ' + c('jumlahDipegang < 3') + ', atau lebih jelas lagi ' + c('jumlahDipegang + 1 <= 3') + ', karena bentuk kedua mengucapkan aturan di dinding apa adanya.') +
        p('Tabel dengan dua kolom jumlah tadi berguna setiap kali sebuah aturan bicara tentang keadaan sesudah, sementara kodenya menerima keadaan sebelum. Kursi yang tersisa, saldo setelah penarikan, dan berat bagasi setelah ditambah oleh-oleh punya bentuk yang sama.') },
      { id: 'tulis', title: 'Menuliskannya sebagai tes', body:
        pre('test("pegang 1, boleh pinjam lagi", () => {\n  expect(bolehPinjam(1)).toBe(true);\n});\ntest("pegang 2, alat ketiga masih boleh", () => {\n  expect(bolehPinjam(2)).toBe(true);\n});\ntest("pegang 3, alat keempat ditolak", () => {\n  expect(bolehPinjam(3)).toBe(false);\n});') +
        p('Nama tesnya memakai kalimat yang bisa dibaca penjaga bengkel. Kalau suatu hari aturannya berubah menjadi empat, orang yang mengubahnya langsung tahu tes mana yang harus ikut berubah, dan mengapa.',
          'Jangan memakai angka 3 yang diambil dari konstanta kode di dalam tes. Kalau konstanta itu salah, tesnya ikut salah dengan setia.') +
        p('Jalankan sekali dengan fungsi yang lama. Tes ketiga seharusnya merah. Baru perbaiki kodenya dan lihat ketiganya hijau. Dengan urutan itu kamu tahu tesnya memang bisa menangkap kesalahan, dan tidak sekadar ikut hadir di berkasnya.') },
      { id: 'langkah', title: 'Berapa besar “satu langkah”?', body:
        p('Untuk alat, langkahnya satu buah. Untuk hal lain, pilih satuan terkecil yang diakui oleh aturan dan data.') +
        table(['Aturan', 'Sebelum', 'Tepat', 'Sesudah'],
          ['Maksimal 30 hari', '29', '30', '31'],
          ['Minimal Rp50.000', 'Rp49.999', 'Rp50.000', 'Rp50.001'],
          ['Bagasi paling berat 7 kg', '6,9 kg', '7 kg', '7,1 kg'],
          ['Pesan sebelum pukul 15.00', '14.59.59', '15.00.00', '15.00.01']) +
        p('Pada baris bagasi, tanyakan ketelitian timbangannya. Kalau timbangan hanya menunjukkan satu angka di belakang koma, 6,95 kilogram tidak pernah ada bagi sistemmu. Pada baris terakhir, “sebelum” berarti pukul 15.00 tepat sudah ditolak.',
          'Aturan dengan dua ujung, misalnya usia 5 sampai 12 tahun, butuh resep ini dua kali: sekali di bawah, sekali di atas. Totalnya enam nilai.') +
        p('Tulis satuannya di nama tes atau di komentarnya, supaya orang berikutnya tidak perlu menebak mengapa kamu memilih satu rupiah atau satu detik.') },
      { id: 'selesai', title: 'Sebelum kamu menutup berkasnya', body:
        checks('Batas ini sudah dijaga',
          'Kalimat aturannya kutulis dari sumber asli, lengkap dengan kata “maksimal” atau “sebelum”.',
          'Tiga hasil kutulis sebelum menjalankan kode.',
          'Nilai tepat di batas sudah dipastikan oleh orang yang memahami aturannya.',
          'Angka di tes kutulis langsung, tidak diambil dari kode yang diuji.',
          'Nama tesnya bisa dipahami orang di luar tim.') +
        p('Kamu tidak perlu menerapkannya pada semua angka. Lebar kolom di layar dan jumlah baris per halaman boleh dicoba dengan mata. Dahulukan angka yang memutuskan boleh atau tidak, dapat atau tidak, bayar atau tidak.',
          'Resep ini hanya menjaga garis yang sudah kamu ketahui. Kalau penjaga bengkel punya pengecualian untuk siswa kelas akhir, tiga tes tadi tetap hijau dan tetap belum lengkap. Tanyakan pengecualiannya sekalian saat kamu bertanya soal nomor empat.') },
    ],
  },
  {
    no: 18, kind: 'Refleksi', slug: 'w50-18-salah-kecil-yang-meyakinkan',
    title: 'Salah Kecil yang Pernah Membuatmu Percaya Penuh',
    excerpt: 'Satu nol berlebih, satu hari terlewat, satu contoh usang di dokumentasi. Telusuri bagaimana kamu dulu tertipu, dan temukan titik periksa pribadimu.',
    tags: ['Refleksi', 'Pengujian'],
    lead: 'Pasti ada satu di ingatanmu: jawaban yang kamu teruskan kepada orang lain dengan yakin, lalu harus kamu tarik kembali karena satu bagian kecil.',
    sections: [
      { id: 'pilih', title: 'Pilih satu kejadian', body:
        p('Jawabannya boleh datang dari mana saja. Dari asisten AI, dari dokumentasi yang sudah kedaluwarsa, dari rekan yang paling kamu percaya, dari dirimu sendiri di lembar perhitungan. Syaratnya dua: waktu itu kelihatannya benar, dan kesalahannya kecil.',
          'Kejadian yang kecil lebih berguna untuk latihan ini daripada bencana. Pada bencana, ingatan kita sibuk dengan akibatnya. Pada kesalahan kecil, kamu masih bisa melihat dengan tenang di titik mana perhatianmu lewat.') },
      { id: 'jejak', title: 'Susun ulang jejaknya', body:
        p('Isi empat baris berikut dengan kejadianmu. Contoh di sebelahnya dari seseorang yang menyalin dosis pupuk ke label kebun sekolah.') +
        table(['Pertanyaan', 'Contoh jawaban'],
          ['Apa yang membuatnya tampak benar?', 'Tabelnya rapi dan ada satuannya'],
          ['Di mana letak salahnya?', 'Gram per liter tertulis gram per galon'],
          ['Bagaimana akhirnya ketahuan?', 'Petugas kebun merasa takarannya janggal'],
          ['Berapa lama dari diterima sampai ketahuan?', 'Tiga minggu']) +
        p('Baris pertama paling jarang ditanyakan orang, padahal paling banyak memberi tahu. Ia menunjukkan umpan yang bekerja padamu. Untuk sebagian orang umpannya tampilan rapi. Untuk yang lain, nama besar penulisnya, atau sekadar jawaban yang datang cepat ketika sedang lelah.') +
        p('Baris terakhir juga patut dipandang agak lama. Jarak antara menerima dan ketahuan menentukan seberapa jauh kesalahan itu sempat menyebar. Pada contoh pupuk, tiga minggu berarti beberapa bedeng sudah disiram dengan takaran keliru. Kalau jaraknya hanya sepuluh menit, kejadian yang sama akan menjadi cerita lucu. Jadi selain bertanya bagaimana mencegahnya, tanyakan apa yang bisa membuatnya ketahuan lebih cepat.') },
      { id: 'cara', title: 'Apa arti cara ketahuannya', body:
        ul(b('Ketahuan oleh pemakai.') + ' Pemeriksaanmu berhenti terlalu awal. Tanyakan satu hal yang bisa kamu coba sendiri sebelum hasilnya keluar dari tanganmu.',
          b('Ketahuan oleh rekan yang berpengalaman.') + ' Ia punya rasa janggal yang belum kamu miliki. Tanyakan apa persisnya yang membuatnya berhenti. Rasa itu bisa dipelajari.',
          b('Ketahuan secara kebetulan.') + ' Ini yang paling patut dipikirkan, karena kebetulan tidak bisa dijadwalkan. Mungkin masih ada saudaranya yang belum tertangkap.',
          b('Ketahuan olehmu sendiri.') + ' Ingat apa yang sedang kamu lakukan waktu itu. Mungkin kamu membacanya keras-keras, atau mencoba angka yang tidak bulat. Itu kebiasaan yang layak diulang.',
          b('Belum pernah ada yang ketahuan.') + ' Bisa jadi kamu sangat teliti. Bisa juga kabarnya tidak pernah sampai kepadamu. Tanyakan kepada orang yang menerima hasil kerjamu.') +
        p('Jika jawabannya selalu “oleh pemakai”, jangan buru-buru merasa buruk. Itu petunjuk paling jelas tentang di mana tambahan pemeriksaan akan langsung terasa manfaatnya, baik bagimu maupun bagi mereka.') },
      { id: 'pola', title: 'Mencari polamu', body:
        p('Kalau kamu bisa mengingat dua atau tiga kejadian, letakkan berdampingan. Biasanya ada kemiripan yang baru terlihat ketika dijejerkan.') +
        halve('Mempersempit tempat memeriksa', 'Contoh pengelompokan sepuluh kejadian. Jumlahnya karangan untuk memperlihatkan caranya.',
          [10, 'Semua salah kecil yang kamu ingat'], [6, 'Yang menyangkut angka atau satuan'], [4, 'Yang diterima saat terburu-buru'], [2, 'Yang tepat berada di batas aturan']) +
        p('Pola itu bernilai karena memberi arah. Kamu tidak punya tenaga untuk mencurigai segalanya. Kamu punya tenaga untuk mencurigai satuan setiap kali jawabannya datang menjelang makan siang.') +
        p('Kalau tidak menemukan pola, jangan dipaksakan. Mungkin kejadiannya masih terlalu sedikit. Tulis saja setiap kali ada yang baru, cukup satu baris, dan lihat kembali setelah terkumpul lima.') },
      { id: 'titik', title: 'Ubah menjadi satu titik periksa', body:
        p('Tulis satu kalimat dengan bentuk: “Kalau aku menerima ___ dalam keadaan ___, aku akan mengecek ___ dulu.” Beberapa contoh:') +
        quote('“Kalau aku menerima rumus dari alat saat sedang terburu-buru, aku akan mengecek satuannya dulu.”',
          '“Kalau aku menyalin contoh dari dokumentasi, aku akan mengecek versinya dulu.”',
          '“Kalau jawabannya memuat tanggal, aku akan mencoba tanggal terakhir dulu.”') +
        p('Kalimatnya harus sempit. “Aku akan lebih teliti” tidak bisa dijalankan pada pukul empat sore. “Aku akan mengecek satuannya” bisa.') +
        p('Pilih satu kalimat, lalu tempel di tempat kejadiannya biasa berlangsung. Titik periksa untuk satuan pantas ada di dekat lembar perhitungan. Setelah ia menjadi kebiasaan, ganti dengan kalimat berikutnya supaya matamu tetap memperhatikannya.') },
      { id: 'bagikan', title: 'Bagikan tanpa saling menyalahkan', body:
        p('Kejadian semacam ini lebih berguna kalau beredar. Dalam obrolan tim, ceritakan punyamu lebih dulu, termasuk bagian yang membuatmu tampak ceroboh. Orang akan lebih mudah menyebut kejadiannya setelah melihat tidak ada yang ditertawakan.',
          'Satu pertanyaan cukup untuk memulai: “Apa yang membuatnya kelihatan benar?” Pertanyaan itu menyelidiki umpannya dan membiarkan orangnya tenang.',
          'Jangan jadikan daftar kejadian ini bahan penilaian kinerja. Begitu orang merasa kesalahannya dihitung, kesalahan kecil berikutnya akan disimpan sendiri. Lalu ia tumbuh diam-diam, dengan penampilan yang sangat meyakinkan.') },
    ],
  },
];
