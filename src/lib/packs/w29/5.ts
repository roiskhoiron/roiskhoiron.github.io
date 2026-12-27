import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, fig, node, arr, row, ask, range, quad, screens, dots } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 25, kind: 'Bab', slug: 'w29-25-perubahan-kecil-mudah-dibatalkan',
    title: 'Perubahan Kecil yang Mudah Dibatalkan',
    excerpt: 'Satu permintaan bisa dipecah menjadi beberapa rilis yang masing-masing membosankan. Harganya waktu, imbalannya jalan pulang yang selalu dekat.',
    tags: ['Rilis bertahap', 'Kode lama'],
    lead: 'Menyeberangi sungai dengan satu lompatan besar terlihat gagah. Orang yang membawa barang orang lain biasanya memilih batu-batu kecil, dan memastikan batu di belakangnya masih bisa dipijak.',
    sections: [
      { id: 'satu', title: 'Satu permintaan, empat perubahan', body:
        p('Sebuah tempat olahraga menyewakan lapangan futsal dan bulu tangkis lewat aplikasi. Sekarang mereka membuka lapangan padel. Di kode, harga futsal dan bulu tangkis ditulis langsung di dalam fungsi yang sama, sementara halaman bulu tangkis memakai salinannya sendiri. Ada juga keanehan lama: pesanan yang melewati tengah malam dihitung di hari yang salah.',
          'Kalau dikerjakan sekaligus, kamu menyentuh semuanya: bentuk fungsi, salinan, lapangan baru, dan keanehan tengah malam. Permintaannya memang satu. Perubahannya empat, dan masing-masing bisa salah dengan cara yang berbeda. Langkah pertama adalah mengakui jumlah itu, karena rencana yang jujur dimulai dari sana.') },
      { id: 'urutan', title: 'Urutan yang membuat tiap langkah membosankan', body:
        p('Susun dari yang paling tidak terasa oleh penyewa sampai yang paling terasa. Dengan begitu, saat sampai di bagian yang berisiko, jalan di bawahnya sudah dirapikan.') +
        story('Empat rilis untuk lapangan padel', 'Hanya rilis ketiga dan keempat yang mengubah apa yang dilihat orang.',
          { at: 'Rilis 1', title: 'Jenis lapangan jadi masukan', text: 'Harga keluar dari fungsi. Semua hasil tetap sama.', tag: 'tidak terasa' },
          { at: 'Rilis 2', title: 'Salinan dihapus', text: 'Halaman bulu tangkis memakai fungsi yang sama.', tag: 'tidak terasa' },
          { at: 'Rilis 3', title: 'Padel di balik sakelar', text: 'Terpasang dalam keadaan mati, dinyalakan saat dijaga.', mood: 'up' },
          { at: 'Rilis 4', title: 'Tengah malam dibetulkan', text: 'Setelah pengelola setuju dengan hasil barunya.', mood: 'up' }) +
        p('Rilis pertama dan kedua punya aturan yang tegas: hasilnya tidak boleh berubah. Kalau tes yang mencatat kelakuan lama memerah di sini, pasti ada yang keliru, tanpa perlu berdebat. Rilis keempat kebalikannya. Tes tentang tengah malam memang harus berubah, dan kamu mengubahnya dengan sengaja di perubahan yang sama.') },
      { id: 'sakelar', title: 'Sakelar memisahkan pasang dari nyala', body:
        p('Sakelar pengaturan adalah satu nilai yang bisa diubah tanpa memasang ulang aplikasi. Bentuk sederhananya hanya sebuah baris di basis data yang dibaca oleh kode:') +
        pre('const lapangan = ["futsal", "bulutangkis"];\nif (await sakelar("padel_aktif")) {\n  lapangan.push("padel");\n}') +
        p('Dengan ini, memasang kode dan memperlihatkannya kepada penyewa menjadi dua kejadian terpisah. Kamu bisa memasang pada sore yang sepi, lalu menyalakannya esok pagi ketika pengelola lapangan siap melihat. Kalau ternyata lapangan padel tidak muncul di layar jadwal, sakelarnya dimatikan dan penyewa futsal tidak merasakan apa pun.',
          'Pastikan orang yang berjaga tahu letak sakelar itu. Tombol yang hanya bisa ditekan olehmu akan sama lambatnya dengan perbaikan biasa kalau kamu sedang di jalan.') },
      { id: 'jadwal', title: 'Memilih waktu pasang', body:
        p('Pilih waktu ketika pemakaian rendah dan masih ada orang yang bisa bertindak. Untuk lapangan olahraga, malam hari justru paling ramai, jadi pagi hari kerja mungkin lebih cocok daripada “setelah jam kantor”. Lihat pola pemakaian aplikasimu sendiri sebelum meniru jadwal orang lain.',
          'Setelah dipasang, tunggu sampai kode itu benar-benar dilewati pemakaian sungguhan sebelum memasang yang berikutnya. Kalau rilis kedua menyusul lima menit setelah yang pertama, kamu kehilangan manfaat utama pemecahan ini, yaitu tahu perubahan mana yang menyebabkan apa.') },
      { id: 'harga', title: 'Harganya nyata, sebutkan di depan', body:
        p('Cara ini lebih lambat. Pekerjaan yang di kepala terasa dua hari bisa menjadi dua minggu di kalender, walau jam kerjanya jauh lebih sedikit dari itu. Orang yang menunggu akan bertanya, dan jawaban “supaya aman” terdengar seperti alasan.') +
        table(['Yang ditanya', 'Jawaban yang bisa diperiksa'],
          ['Kenapa belum selesai?', 'Dua dari empat rilis sudah jalan, padel menyusul hari Kamis'],
          ['Kenapa tidak sekaligus?', 'Kalau padel bermasalah, pemesanan futsal tidak ikut berhenti'],
          ['Bisa dipercepat?', 'Rilis keempat bisa ditunda, padel tetap bisa buka']) +
        p('Jawaban ketiga adalah bonus yang sering tidak disadari. Setelah pekerjaan terpecah, bagian yang mendesak bisa didahulukan dan sisanya bisa ditawar. Paket besar tidak memberi pilihan seperti itu.',
          'Ada utang kecil yang ikut lahir, yaitu sakelarnya sendiri. Setelah padel berjalan tenang, sakelar harus dibuang. Kalau tertinggal, setahun lagi seseorang akan menemukannya dan tidak berani menyentuhnya.') },
      { id: 'batas', title: 'Yang tidak bisa dipecah begini', body:
        p('Sakelar mengembalikan kelakuan kode, tetapi tidak mengembalikan data. Kalau perubahanmu menghapus kolom, menimpa harga, atau mengirim email ke semua penyewa, mematikan sakelar tidak menarik apa pun kembali. Untuk itu kamu butuh cadangan yang pernah dicoba dipulihkan, atau cara kerja yang menunda bagian merusaknya sampai semua yang lain terbukti baik.',
          'Dan untuk perubahan yang memang kecil, seperti membetulkan nama lapangan yang salah eja, empat rilis hanya akan membuat orang tertawa. Pecahlah ketika sebuah perubahan mengandung lebih dari satu cara untuk gagal. Kalau cuma satu, ia sudah cukup kecil.') },
    ],
  },
  {
    no: 26, kind: 'Situasi', slug: 'w29-26-layar-kosong-di-pagi-pertama',
    title: 'Layar Tetap Kosong di Pagi Pertama Fitur Dinyalakan',
    excerpt: 'Ponselmu berdering dan orang di lapangan mulai menoleh. Matikan dulu, cari tahu kemudian. Panduan sepuluh menit ketika rilis baru tersandung.',
    tags: ['Rilis bertahap', 'Penanganan gangguan'],
    lead: 'Nomornya tercetak, orangnya tersenyum, lalu nomor itu dipanggil dan layar di ruang tunggu tidak menampilkan apa-apa. Kamu punya waktu sekitar satu menit sebelum semua orang menatap petugasnya.',
    sections: [
      { id: 'momen', title: 'Telepon yang sudah kamu duga', body:
        p('Klinik hewan mulai memakai antrean khusus vaksin pagi ini. Kemarin sore kodenya dipasang dalam keadaan mati, dan pukul sembilan sakelarnya dinyalakan. Tiket pertama keluar dengan benar. Sepuluh menit kemudian ada kabar dari meja depan.') +
        screens('Yang dilihat orang di klinik', 'Dua layar beres, satu tidak. Yang kosong adalah yang paling banyak ditonton.',
          { name: 'Mesin tiket', state: 'ok', text: 'V1 tercetak' },
          { name: 'Meja dokter', state: 'ok', text: 'V1 siap dipanggil', button: 'Panggil' },
          { name: 'Ruang tunggu', state: 'empty', text: 'Belum ada panggilan' }) +
        p('Kamu mungkin langsung punya dugaan: layar ruang tunggu punya daftar huruf sendiri, dan V belum ada di sana. Dugaan itu menarik, dan bisa jadi benar. Simpan dulu di kepala.') },
      { id: 'terjadi', title: 'Dua jam yang berdetak berbeda', body:
        p('Saat itu ada dua pekerjaan yang berebut perhatianmu. Yang pertama membuat klinik berjalan lagi. Yang kedua memahami mengapa layarnya kosong. Orang teknis sangat tertarik pada yang kedua, karena teka-tekinya segar dan jawabannya terasa dekat.',
          'Di klinik, yang berdetak hanya jam pertama. Seekor kucing gelisah di dalam keranjang, pemiliknya bertanya apakah nomornya terlewat, dan petugas harus menjawab tanpa tahu apa-apa. Setiap menit yang kamu pakai untuk menyelidiki sambil fiturnya menyala dibayar oleh mereka.',
          'Maka urutannya: ' + b('kembalikan dulu, pahami kemudian.') + ' Mematikan fitur tidak menghapus misterinya. Kodenya masih di sana, catatannya masih ada, dan kamu bisa mengulang kejadiannya di lingkungan uji dengan tenang.') },
      { id: 'dorongan', title: 'Tanda kamu akan menunda tombol batal', body:
        ul('“Sebentar, kayaknya cuma satu baris.” Mungkin benar, tetapi satu baris tetap harus diuji, dipasang, dan ditunggu.',
          '“Coba dimuat ulang dulu layarnya.” Boleh sekali. Kalau diminta tiga kali, kamu sedang menawar.',
          '“Jangan dimatikan, nanti kelihatan gagal.” Yang dilihat orang di ruang tunggu adalah layar kosong, dan itu sudah terlihat.',
          '“Tanggung, tinggal sedikit lagi.” Kalimat ini muncul justru setelah waktu yang kamu sisihkan habis.') +
        p('Semuanya manusiawi. Kamu sudah bekerja berhari-hari untuk pagi ini, jadi mematikan sakelar terasa seperti membuang hasilnya. Cobalah melihatnya dari sisi lain: sakelar itu kamu buat persis untuk menit ini. Memakainya berarti rencanamu berjalan.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        story('Dari telepon sampai tenang', 'Menitnya contoh. Batalkan sebelum menyelidiki.',
          { at: 'Menit 0–1', title: 'Dengar gejalanya', text: 'Apa yang terlihat, dan apa yang masih berjalan?' },
          { at: 'Menit 1–2', title: 'Matikan sakelar', text: 'Beri tahu petugas untuk kembali ke cara kemarin.', tag: 'tindakan utama', mood: 'up' },
          { at: 'Menit 2–4', title: 'Pastikan pulih', text: 'Minta petugas menyebut apa yang ia lihat sekarang.' },
          { at: 'Menit 4–6', title: 'Urus yang terlanjur', text: 'Siapa yang memegang tiket V? Panggil dengan suara.' },
          { at: 'Menit 6–8', title: 'Simpan jejak', text: 'Foto layar, jam kejadian, catatan server.' },
          { at: 'Menit 8–10', title: 'Kabari', text: 'Sebut keadaan sekarang dan waktu kabar berikutnya.', mood: 'up' }) +
        p('Menit keempat paling sering terlupa. Mematikan fitur menghentikan masalah baru, sedangkan orang yang sudah memegang tiket V1 sampai V4 masih duduk menunggu nomor yang tidak akan muncul. Mereka perlu disapa langsung.') },
      { id: 'kabar', title: 'Kabar yang tidak membuat panik', body:
        chat('Pesan ke petugas dan tim', 'Keadaan dulu, sebab belakangan.',
          { who: 'Kamu', text: 'Antrean vaksin kumatikan. Pakai kartu seperti kemarin, ya. Antrean lain normal?', me: true },
          { who: 'Meja depan', text: 'Normal. Yang pegang V ada empat orang.' },
          { who: 'Kamu', text: 'Tolong dipanggil langsung berurutan. Jam dua kukabari hasil pengecekannya.', me: true }) +
        p('Tidak ada tebakan tentang penyebab di sana. Kalau kamu menulis “kayaknya layarnya belum kenal huruf V” dan ternyata keliru, kamu harus mengoreksinya sambil bekerja. Cukup sebut apa yang sudah pasti, dan jangan memberi jam yang belum bisa kamu penuhi.') },
      { id: 'sesudah', title: 'Setelah reda, dan saat jangan dimatikan', body:
        p('Siangnya kamu mencari penyebab dengan kepala dingin. Ternyata dugaanmu benar, daftar huruf di layar ruang tunggu terpisah. Tambahkan perbaikannya, juga satu butir di daftar periksa: coba dari mesin tiket sampai layar panggil, jangan berhenti di tiket. Nyalakan lagi besok, dengan orang yang menjaga.',
          'Ada kalanya mematikan justru memperburuk. Kalau fitur itu sudah menerima pembayaran dan cara lama tidak bisa membacanya, membatalkan akan meninggalkan data yang yatim. Dalam keadaan itu, hentikan masukan baru sambil membiarkan yang lama selesai. Karena itulah pertanyaan “apa yang terjadi pada data kalau ini dimatikan?” sebaiknya dijawab sehari sebelum sakelarnya dinyalakan.') },
    ],
  },
  {
    no: 27, kind: 'Konsep', slug: 'w29-27-ukur-jarak-ke-tombol-batal',
    title: 'Ukur Jarakmu ke Tombol Batal',
    excerpt: 'Perubahan yang aman belum tentu perubahan yang pasti benar. Sering kali cukup kalau kamu bisa kembali dalam satu menit, dan orang lain pun bisa.',
    tags: ['Rilis bertahap', 'Manajemen risiko'],
    lead: 'Dua perubahan punya peluang salah yang sama. Yang satu bisa ditarik dari ponsel sambil berdiri di halte. Yang lain butuh laptop, dua orang, dan setengah hari. Risikonya jelas tidak sama.',
    sections: [
      { id: 'prinsip', title: 'Aman punya dua arti', body:
        p('Ketika seseorang bertanya “ini aman?”, biasanya kita menjawab tentang peluang salah. Kodenya sudah ditinjau, tesnya hijau, jadi aman. Jawaban itu menggambarkan separuh keadaan. Separuh lainnya adalah apa yang terjadi kalau dugaan kita keliru.',
          `Prinsipnya: ${b('risiko sebuah perubahan ditentukan oleh peluang salah dan jarak untuk kembali.')} Menurunkan peluang salah makin lama makin mahal, karena selalu ada keadaan yang tidak terpikirkan. Memendekkan jarak kembali sering kali murah, dan ia melindungimu juga dari kesalahan yang tidak kamu bayangkan.`) },
      { id: 'jarak', title: 'Jarak itu bisa diukur', body:
        p('Jarak ke tombol batal terdiri dari tiga bagian: berapa lama sampai kamu tahu ada yang salah, berapa langkah untuk membatalkannya, dan siapa yang bisa melakukannya. Satu perubahan yang sama bisa punya jarak yang sangat berbeda tergantung cara memasangnya.') +
        range('Waktu sampai keadaan lama kembali', 'Contoh angka untuk membandingkan bentuknya. Ukur sendiri di tempatmu.', 'menit', 240,
          { name: 'Mematikan sakelar', from: 1, to: 3, note: 'siapa pun yang berjaga' },
          { name: 'Memasang versi sebelumnya', from: 10, to: 30, note: 'orang teknis' },
          { name: 'Menulis perbaikan kilat', from: 40, to: 180, note: 'orang yang paham bagiannya' },
          { name: 'Memulihkan data dari cadangan', from: 90, to: 240, note: 'kalau pernah dilatih' }) +
        p('Perhatikan bahwa baris ketiga sering disebut “cepat” dalam obrolan. Padahal ia menuntut seseorang menemukan sebab, menulis kode di bawah tekanan, lalu memasangnya. Rentangnya lebar karena tidak ada yang tahu isi langkah pertama.') },
      { id: 'contoh', title: 'Contoh: pengingat jadwal imunisasi', body:
        p('Aplikasi posyandu akan mengirim pengingat ke orang tua. Ada dua cara merilisnya. Cara pertama mengirim ke semua orang tua pada pukul delapan pagi. Cara kedua mengirim ke satu posyandu dulu, menunggu sehari, lalu menambah bertahap.',
          'Kodenya persis sama. Kalau tanggalnya keliru, cara pertama sudah terlanjur menyebarkan kabar salah ke semua orang, dan pesan yang terkirim tidak bisa ditarik dari ponsel mereka. Cara kedua membuat kesalahan yang sama terhadap segelintir orang yang bisa ditelepon satu per satu. Tidak ada tombol batal di keduanya, tetapi ukuran akibatnya berbeda jauh.',
          'Dari sini terlihat bahwa jarak kembali tidak selalu berupa tombol. Untuk hal yang tidak bisa ditarik, gantinya adalah jumlah orang yang tersentuh sebelum kamu sempat berhenti.') },
      { id: 'perkecil', title: 'Memendekkan jaraknya', body:
        p('Sebelum memasang, ajukan dua pertanyaan: berapa langkah untuk membatalkannya, dan siapa yang bisa? Kalau jawabannya “cuma aku, dan butuh setengah hari”, perkecil dulu perubahannya.') +
        vs('Perubahan yang sama, jarak yang lebih pendek', 'Jauh', 'Dekat',
          ['Menghapus kolom lama', 'Berhenti memakainya dulu, hapus sebulan lagi'],
          ['Langsung untuk semua orang', 'Satu lokasi, lalu bertambah'],
          ['Kode baru menimpa cara lama', 'Cara lama tetap ada sampai yang baru tenang'],
          ['Hanya kamu yang tahu caranya', 'Langkahnya tertulis, pernah dicoba orang lain']) +
        p('Baris pertama layak dijadikan kebiasaan. Hampir semua perubahan data yang menakutkan bisa dibagi dua: tambahkan yang baru sekarang, buang yang lama nanti. Selama yang lama masih ada, jalan pulangmu terbuka.') },
      { id: 'lain', title: 'Dipakai di mana-mana', body:
        p('Pemilik warung yang ingin mengubah resep sambal bisa menjual kedua versi selama beberapa hari. Orang yang pindah rumah sering menahan kunci lama sampai semua barang terangkut. Pendaki menandai jalan sebelum masuk ke jalur yang belum dikenal. Tak satu pun dari mereka mengira akan gagal. Mereka hanya menolak memutus jalan pulang sebelum perlu.',
          'Keputusan pribadi juga begitu. Hal yang mudah dibatalkan boleh diputuskan dengan cepat dan dipelajari sambil jalan. Hal yang sulit dibatalkan pantas mendapat malam tambahan untuk dipikirkan.') },
      { id: 'patah', title: 'Kapan jarak pendek menipu', body:
        ul(`${b('Tombolnya belum pernah ditekan.')} Jalan mundur yang hanya ada di dokumen adalah harapan. Coba sekali saat tidak ada masalah.`,
          `${b('Datanya sudah berubah bentuk.')} Kode lama mungkin tidak bisa membaca data yang ditulis kode baru. Kembali ke versi sebelumnya malah menambah kerusakan.`,
          `${b('Tidak ada yang tahu bahwa ada yang salah.')} Tombol satu menit tidak menolong kalau kabarnya baru datang tiga minggu kemudian.`,
          `${b('Dipakai sebagai izin untuk ceroboh.')} “Kan bisa dibatalkan” tidak menghapus kerugian selama fitur itu menyala, terutama untuk uang dan data pribadi.`) +
        p('Jadi ukur ketiga bagiannya, jangan hanya jumlah langkahnya. Perubahan yang cepat ketahuan, mudah ditarik, dan bisa ditarik oleh siapa saja yang berjaga boleh kamu pasang dengan tenang, bahkan ketika kamu belum sepenuhnya yakin.') },
    ],
  },
  {
    no: 28, kind: 'Mitos', slug: 'w29-28-sekalian-saja-biar-rilis-sekali',
    title: 'Mitos: Sekalian Saja, Biar Rilisnya Cuma Sekali',
    excerpt: 'Satu rilis besar tampak lebih hemat daripada empat yang kecil. Hematnya hilang begitu ada yang rusak dan tersangkanya empat sekaligus.',
    tags: ['Rilis bertahap', 'Kebiasaan tim'],
    lead: 'Menggabungkan empat perubahan ke satu rilis terasa seperti belanja sekali jalan. Bensinnya memang hemat, sampai kamu tiba di rumah dan ada satu bungkus yang bocor ke semua belanjaan.',
    sections: [
      { id: 'terasa', title: 'Hitungan yang meyakinkan', body:
        p('Kalau satu rilis memakan sejam untuk menguji, memasang, dan menjaga, empat rilis berarti empat jam. Digabung, cukup satu. Hitungannya rapi dan sulit dibantah dalam rapat. Penguji pun senang karena hanya perlu memeriksa sekali.',
          'Perasaan juga ikut mendukung. Kalau rilis membuat tegang, wajar ingin merasakannya sesedikit mungkin. Sayangnya, di sinilah lingkarannya terbentuk. Rilis yang jarang menjadi besar, rilis besar lebih sering bermasalah, dan masalahnya membuat orang makin ingin jarang merilis.') },
      { id: 'tersangka', title: 'Saat ada yang rusak, siapa pelakunya?', body:
        p('Sebuah aplikasi pengiriman paket memasang empat hal sekaligus: tampilan nota baru, perbaikan pembulatan ongkir, pustaka peta yang diperbarui, dan jenis layanan kilat. Dua jam kemudian agen melapor bahwa sebagian resi tidak bisa dicetak.') +
        table(['', 'Satu rilis berisi empat', 'Empat rilis berisi satu'],
          ['Tersangka', 'Empat perubahan dan gabungannya', 'Yang terakhir dipasang'],
          ['Yang dibatalkan', 'Semua, termasuk yang baik', 'Satu'],
          ['Yang tetap jalan', 'Tidak ada', 'Tiga lainnya'],
          ['Yang kecewa', 'Semua pemohon', 'Satu pemohon']) +
        p('Kata “gabungannya” di baris pertama mudah terlewat. Bisa jadi tampilan nota baik-baik saja, layanan kilat juga baik-baik saja, tetapi nama layanan kilat terlalu panjang untuk kolom di nota baru. Kesalahan itu tidak dimiliki siapa pun. Kamu bisa menatap keempat perubahan satu per satu tanpa menemukannya.',
          'Lalu ada tekanan untuk tidak membatalkan. Kalau ongkir sudah benar dan tiga pemohon sudah senang, menarik semuanya terasa sayang. Tim memilih memperbaiki sambil jalan, dan agen menunggu lebih lama.') },
      { id: 'biaya', title: 'Biaya yang tidak masuk hitungan awal', body:
        dots('Yang membesar saat rilis digabung', 'Gambaran perbandingan, tanpa pengukuran.',
          ['Waktu mencari penyebab', 5, 'Tersangkanya banyak dan saling memengaruhi.'],
          ['Berat membatalkan', 4, 'Yang baik ikut tertarik.'],
          ['Sulitnya meninjau', 4, 'Peninjau lelah dan mulai mengangguk.'],
          ['Waktu menekan tombol pasang', 1, 'Satu-satunya yang mengecil.']) +
        p('Hitungan “satu jam dibanding empat jam” hanya menghitung baris terakhir. Itu pun bisa diperbaiki dari arah lain. Kalau memasang memakan sejam, pertanyaan yang lebih berguna adalah mengapa sejam. Mungkin sebagian besar berupa langkah tangan yang bisa dijalankan otomatis.') },
      { id: 'ganti', title: 'Kepercayaan pengganti', body:
        p(`Pegangan yang lebih tahan uji: ${b('satu rilis sebaiknya bisa disalahkan atas satu hal.')} Ujiannya sederhana. Coba tulis catatan rilisnya dalam satu kalimat. Kalau kamu butuh kata “dan juga”, mungkin ada dua rilis di dalamnya.`) +
        quote('“Memperbaiki pembulatan ongkir untuk paket di atas 10 kg, dan juga memperbarui peta, sekalian merapikan nota.”') +
        p('Kalimat di atas berisi tiga rilis. Pecah, lalu urutkan dari yang paling tidak terasa. Pustaka peta duluan, karena hasilnya seharusnya sama. Pembulatan berikutnya, karena bagian keuangan perlu melihat angkanya. Nota terakhir.',
          'Kalau proses rilismu masih berat, mulai dari separuh jalan: pisahkan perubahan yang mengubah hasil dari perubahan yang hanya merapikan. Pemisahan itu saja sudah memotong banyak kebingungan, karena untuk rilis merapikan kamu tahu bahwa perbedaan apa pun pasti kesalahan.') },
      { id: 'sekalian', title: 'Waspadai kata “sekalian”', body:
        p('Mitos ini jarang masuk lewat rapat perencanaan. Ia masuk lewat kata “sekalian”, biasanya menjelang selesai. Sekalian ganti warnanya. Sekalian hapus yang tidak dipakai. Setiap tambahan tampak terlalu kecil untuk punya rilis sendiri, dan karena kecil, ia juga jarang diuji.',
          'Cara menanggapinya tidak harus kaku. Terima idenya, pindahkan tempatnya: “Setuju, kubuatkan perubahan terpisah setelah ini terpasang.” Kalau ternyata tidak ada yang sempat membuatnya, mungkin memang tidak sepenting itu.') },
      { id: 'benar', title: 'Kapan sekalian memang tepat', body:
        ul('Dua perubahan yang tidak berarti tanpa satu sama lain, misalnya kolom formulir baru dan tempat menyimpannya yang memang belum bisa dipisah.',
          'Aplikasi ponsel yang harus melewati peninjauan toko aplikasi. Rilisnya memang lebih jarang, jadi pisahkan lewat sakelar di dalamnya.',
          'Perubahan yang mengganggu pengguna, seperti meminta semua orang masuk ulang. Lebih sopan melakukannya sekali.',
          'Beberapa perbaikan salah ketik di halaman yang sama. Tidak ada yang akan kesulitan mencari pelakunya.') +
        p('Pertanyaan yang membantu memutuskan: kalau besok pagi hanya salah satunya yang bermasalah, apakah kamu bisa menarik yang itu saja? Kalau bisa, entah lewat rilis terpisah atau sakelar, menggabungkannya tidak merugikan. Kalau tidak bisa, kamu sedang mengikat empat hal yang nasibnya tidak perlu sama.') },
    ],
  },
  {
    no: 29, kind: 'Praktik', slug: 'w29-29-memecah-perubahan-jadi-empat-rilis',
    title: 'Memecah Satu Permintaan Menjadi Empat Rilis',
    excerpt: 'Rapikan bentuk, satukan kembaran, tambah kelakuan di balik sakelar, betulkan keanehan. Resep empat rilis lengkap dengan contoh biaya layanan pulsa.',
    tags: ['Rilis bertahap', 'Refactoring'],
    lead: 'Resep ini bekerja untuk permintaan yang bunyinya “tambah satu jenis lagi” pada kode yang tidak kamu percayai. Siapkan satu tiket, empat kotak kosong, dan kesabaran untuk memasang hal yang tidak terlihat.',
    sections: [
      { id: 'kasus', title: 'Kasusnya: pembayaran dompet digital', body:
        p('Aplikasi kios pulsa mengenakan biaya layanan untuk dua cara bayar, tunai dan transfer. Pemilik kios ingin menambah dompet digital. Setelah membaca kodenya, kamu mencatat tiga hal: angka biaya ditulis langsung di dalam fungsi, halaman struk punya salinannya sendiri, dan transaksi tepat 100.000 dikenai biaya kelompok yang lebih tinggi padahal pengumuman di kios menyebut sebaliknya.',
          'Sebelum rilis pertama, pastikan ada tes yang mencatat biaya sekarang untuk beberapa nominal, termasuk tepat 100.000 dengan hasilnya yang aneh. Tes itulah yang akan membuat dua rilis pertama terasa ringan.') },
      { id: 'dua', title: 'Rilis 1 dan 2: hasil tidak boleh berubah', body:
        ol(`${b('Rapikan bentuk.')} Keluarkan angka dari dalam fungsi menjadi masukan atau tabel. Jalankan semua tes. Tidak satu pun boleh diubah. Pasang.`,
          `${b('Satukan kembaran.')} Arahkan halaman struk ke fungsi yang sama. Bandingkan hasil keduanya dulu untuk semua nominal di tes. Setelah cocok, hapus salinannya. Pasang.`) +
        pre('const BIAYA = {\n  tunai:    { kecil: 1000, besar: 2000 },\n  transfer: { kecil: 1500, besar: 2500 },\n};\n\nfunction biayaLayanan(cara, nominal) {\n  const b = BIAYA[cara];\n  return nominal < 100000 ? b.kecil : b.besar;\n}') +
        p('Kalau di rilis kedua ternyata hasil salinan berbeda untuk satu keadaan, berhenti. Kamu menemukan pertanyaan bisnis: pembeli selama ini melihat angka mana? Jangan diam-diam memilih salah satu. Tanyakan, lalu jadikan jawabannya perubahan tersendiri.') },
      { id: 'tiga', title: 'Rilis 3: kelakuan baru, sakelar mati', body:
        p('Tambahkan baris dompet digital di tabel dan pilihan di layar, keduanya di balik sakelar. Pasang dalam keadaan mati. Setelah itu lakukan tiga pemeriksaan sebelum menyalakannya:') +
        ul('Dengan sakelar mati, tidak ada jejak dompet digital di layar mana pun.',
          'Dengan sakelar menyala di lingkungan uji, satu transaksi berjalan utuh: pilih, bayar, struk, laporan penutupan kas.',
          'Orang di kios tahu siapa yang dihubungi, dan orang itu bisa mematikan sakelar sendiri.') +
        fig('Memasang dan menyalakan pada waktu berbeda', 'Kotak yang disorot dilakukan saat ada yang menjaga.',
          row(node('Pasang', 'Sore, sakelar mati'), arr(), node('Nyalakan', 'Pagi, satu kios', true), arr(), ask('Beres?'), arr('ya'), node('Tambah', 'Semua kios'))) +
        p('Kalau jawabannya tidak, matikan, perbaiki, lalu coba lagi esok hari. Tunai dan transfer tidak pernah ikut terganggu.') },
      { id: 'empat', title: 'Rilis 4: betulkan keanehan lama', body:
        p('Sekarang giliran transaksi tepat 100.000. Tanyakan dulu kepada pemilik kios, karena perbaikan ini mengubah uang yang ditagih. Setelah ia setuju, ubah tesnya lebih dulu sampai merah, lalu ganti ' + c('<') + ' menjadi ' + c('<=') + ' sampai hijau. Perubahannya satu karakter, dan ia pantas mendapat rilis sendiri karena pembeli akan merasakannya.',
          'Menaruhnya di urutan terakhir juga memberi pilihan. Kalau pemilik kios masih ingin berpikir, tiga rilis sebelumnya sudah berguna tanpa menunggu.') },
      { id: 'tiket', title: 'Tiketnya', body:
        table(['Rilis', 'Isi', 'Hasil berubah?', 'Cara membatalkan'],
          ['1', 'Biaya jadi tabel', 'Tidak', 'Pasang versi sebelumnya'],
          ['2', 'Struk memakai fungsi yang sama', 'Tidak', 'Pasang versi sebelumnya'],
          ['3', 'Dompet digital', 'Hanya saat sakelar menyala', 'Matikan sakelar'],
          ['4', 'Batas 100.000', 'Ya, sudah disetujui', 'Pasang versi sebelumnya'],
          ['Bersih', 'Buang sakelar', 'Tidak', 'Tanggal: dua minggu setelah rilis 3']) +
        p('Baris terakhir sengaja masuk tabel. Pembersihan yang tidak punya baris akan kalah oleh permintaan berikutnya. Beri tanggal, dan catat namamu di sebelahnya.',
          'Bagikan tabel ini kepada orang yang menunggu. Ia bisa melihat bahwa pekerjaan bergerak walaupun layar kiosnya belum berubah, dan ia tahu di baris mana permintaannya akan muncul.') },
      { id: 'cek', title: 'Daftar periksa dan kapan dipersingkat', body:
        checks('Sebelum memasang masing-masing rilis',
          'Isi rilis ini bisa dijelaskan dalam satu kalimat.',
          'Aku tahu apakah hasilnya boleh berubah, dan tesnya setuju.',
          'Cara membatalkannya tertulis dan bisa dilakukan orang lain.',
          'Ini di luar jam sibuk, dan ada yang menjaga.',
          'Rilis sebelumnya sudah dilewati pemakaian sungguhan.',
          'Tanggal membuang sakelar sudah ada di tiket.') +
        p('Kalau tidak ada salinan, lewati rilis kedua. Kalau bentuk kodenya sudah baik, lewati yang pertama. Empat adalah jumlah kotak yang tersedia, dan tidak semuanya harus terisi. Yang dijaga adalah pemisahannya: merapikan sendiri, menambah sendiri, membetulkan sendiri.') },
    ],
  },
  {
    no: 30, kind: 'Refleksi', slug: 'w29-30-secepat-apa-kamu-bisa-membatalkan',
    title: 'Secepat Apa Kamu Bisa Membatalkan Rilis Terakhir?',
    excerpt: 'Satu menit, satu jam, atau belum pernah dicoba? Telusuri langkah pembatalan di timmu dan temukan bagian yang diam-diam paling memperlambat.',
    tags: ['Rilis bertahap', 'Kerja tim'],
    lead: 'Banyak tim bisa menyebutkan berapa lama memasang versi baru. Coba tanyakan berapa lama mengembalikan versi lama, dan perhatikan jeda sebelum ada yang menjawab.',
    sections: [
      { id: 'bayang', title: 'Bayangkan rilis terakhirmu salah', body:
        p('Ingat perubahan terakhir yang kamu pasang. Sekarang anggap sepuluh menit setelah terpasang, sebuah toko bunga menelepon karena pesanan hari ini tidak muncul. Sekarang pukul tujuh malam. Kamu sedang makan di luar.',
          'Jangan langsung menjawab “tinggal dikembalikan”. Jalani langkahnya satu per satu di kepala: siapa yang menerima telepon itu, di mana perangkat yang dibutuhkan, izin siapa yang diperlukan, tombol mana yang ditekan, dan apa yang membuktikan bahwa toko bunganya sudah pulih.') },
      { id: 'tanya', title: 'Lima pertanyaan', body:
        ol('Dari telepon masuk sampai ada orang yang bisa bertindak, berapa menit?',
          'Berapa langkah untuk mengembalikan versi sebelumnya, dan di mana langkah itu tertulis?',
          'Selain kamu, siapa yang pernah melakukannya sendiri?',
          'Apa yang terjadi pada data yang sudah masuk memakai versi baru?',
          'Kapan terakhir kali pembatalan sungguh dicoba, di luar keadaan darurat?') +
        p('Tulis jawaban dengan angka atau nama. “Cepat” dan “anak-anak juga bisa” belum dihitung. Kalau kamu tidak tahu, tulis tidak tahu. Jawaban itu berguna, dan jauh lebih murah ditemukan sekarang.') },
      { id: 'peta', title: 'Letakkan di peta', body:
        p('Dua hal paling menentukan: seberapa cepat jalannya, dan apakah pernah terbukti.') +
        quad('Jalan mundur di timmu', 'Kotak yang disorot adalah tempat yang nyaman untuk merilis.',
          ['Belum pernah dicoba', 'Sudah pernah dicoba'], ['Hitungan menit', 'Hitungan jam'],
          [['Yakin di atas kertas', 'Coba sekali, sepuluh menit cukup'], ['Tenang', 'Jaga supaya tetap begini'],
            ['Berharap', 'Mulai dari menulis langkahnya'], ['Tahu diri', 'Cari langkah paling lambat']]) +
        p('Kotak kiri atas paling menipu, karena rasanya sama dengan kotak kanan atas sampai hari ia dibutuhkan. Kotak kanan bawah malah lebih sehat daripada kelihatannya. Tim di sana tahu bahwa pembatalan butuh dua jam, sehingga mereka memilih waktu rilis dengan hati-hati.') },
      { id: 'lambat', title: 'Apa yang biasanya memperlambat', body:
        p('Orang sering menyalahkan alat. Coba periksa dugaan lain dulu:') +
        table(['Penghambat', 'Tanda', 'Pertolongan pertama'],
          ['Terlambat tahu', 'Kabar datang dari pengguna, berjam-jam kemudian', 'Satu tanda bahaya untuk hal paling penting'],
          ['Menunggu orang', 'Hanya satu orang punya akses', 'Tambah satu orang, latih sekali'],
          ['Menunggu izin', 'Harus mencari atasan dulu', 'Sepakati bahwa membatalkan boleh tanpa izin'],
          ['Ragu', 'Tim berdebat memperbaiki atau mundur', 'Batas waktu: lima belas menit, lalu mundur'],
          ['Langkahnya panjang', 'Banyak perintah yang diketik tangan', 'Satukan menjadi satu perintah']) +
        p('Tiga dari lima penghambat itu tidak menyentuh teknologi. Kesepakatan bahwa siapa pun yang berjaga boleh membatalkan tanpa meminta izin bisa dibuat siang ini, dan mungkin memotong lebih banyak menit daripada alat baru.',
          'Baris “ragu” pantas dibicarakan saat suasana tenang. Di tengah gangguan, membatalkan terasa seperti menyerah. Kalau batas waktunya sudah disepakati sebelumnya, tidak ada yang harus memutuskan siapa yang kalah.') },
      { id: 'data', title: 'Kalau tersendat di pertanyaan data', body:
        p('Pertanyaan keempat sering dijawab dengan diam, dan itu wajar. Mengembalikan kode mudah dibayangkan, sedangkan data yang sudah masuk punya hidupnya sendiri. Misalnya versi baru menyimpan alamat pengantaran bunga dalam dua kolom. Versi lama hanya membaca satu. Setelah dikembalikan, pesanan yang masuk malam itu tampil tanpa nomor rumah.',
          'Kamu tidak harus menyelesaikan semua kemungkinan. Cukup biasakan bertanya sebelum merilis: kalau versi lama harus membaca data yang ditulis versi baru, apa yang akan ia lihat? Kalau jawabannya “rusak”, ubah urutannya. Biarkan versi baru menulis dua bentuk sekaligus sampai kamu yakin tidak perlu mundur.') },
      { id: 'langkah', title: 'Satu langkah: latihan mundur', body:
        p('Pilih satu waktu sepi. Pasang perubahan yang tidak berarti, misalnya satu komentar, lalu batalkan. Minta orang yang belum pernah melakukannya untuk memegang papan ketik, sementara kamu hanya membaca langkahnya. Catat waktunya dan tempat ia berhenti untuk bertanya. Di titik-titik itulah catatanmu kurang lengkap.',
          'Kalau lingkungan uji tersedia, mulai dari sana. Setelah satu putaran, kamu punya tiga hal yang sebelumnya tidak ada: angka yang jujur, satu orang tambahan yang bisa, dan daftar pendek yang perlu diperbaiki. Makan malammu berikutnya kemungkinan besar akan lebih tenang.') },
    ],
  },
];
