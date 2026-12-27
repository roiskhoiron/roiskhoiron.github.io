import { p, ul, ol, b, c, pre, quote, table, vs, checks, story, chat, quad, range, dots, anatomy, receipt } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 19, kind: 'Bab', slug: 'w31-19-menghitung-umur-semua-todo',
    title: 'Menghitung Umur Semua TODO, Lalu Membaca Polanya',
    excerpt: 'Satu TODO tua bercerita tentang satu keputusan. Seluruh daftarnya, diurutkan menurut umur, bercerita tentang cara timmu menunda dan mengingat.',
    tags: ['Utang teknis', 'Git'],
    lead: 'Setelah satu baris “sementara” hampir mengacaukan jadwal, muncul pertanyaan yang lebih mengganggu: ada berapa baris lain yang seperti ini?',
    sections: [
      { id: 'hitung', title: 'Dari rasa was-was ke daftar', body:
        p('Kamu mengurus sistem parkir sebuah rumah sakit. Baru saja ketahuan bahwa tarif malamnya ditulis langsung di kode, dengan catatan “sementara”, dan pengelola hampir mengumumkan tarif baru tanpa tahu. Rasa was-was seperti ini tidak hilang dengan berjanji lebih teliti. Ia hilang ketika kamu punya daftar.',
          'Satu perintah ' + c('git grep -n TODO') + ' mengumpulkan barisnya. Untuk setiap baris, ' + c('git blame') + ' memberi tanggal dan nama. Kamu menyalin semuanya ke lembar kerja lalu mengurutkannya dari yang paling tua. Satu sore cukup untuk proyek yang tidak terlalu besar.',
          'Sebagai contoh, bayangkan hasilnya empat puluh baris. Angkanya sendiri belum berarti banyak. Yang bercerita adalah urutannya.') +
        p('Menyalin satu per satu memang terdengar membosankan. Justru di sela menyalin itulah kamu membaca kalimat yang selama ini hanya dilewati mata, dan mulai mengenali beberapa di antaranya sebagai buatan sendiri.') },
      { id: 'lapisan', title: 'Tiga lapisan umur', body:
        p('Baca lembar kerja itu dari bawah ke atas, dari yang termuda. Rasanya seperti menggali tanah.') +
        range('Umur catatan di lembar kerja', 'Contoh sebaran untuk sistem parkir. Batas antar kelompok boleh kamu geser sesuai proyekmu.', 'bulan', 48,
          { name: 'Masih hangat', from: 0, to: 2, note: 'penulisnya bisa ditanya sambil lewat' },
          { name: 'Mulai dingin', from: 3, to: 12, note: 'penulisnya perlu mengingat-ingat' },
          { name: 'Sudah membatu', from: 13, to: 48, note: 'sering tidak ada yang bisa ditanya' }) +
        p('Yang masih hangat hampir selalu jelas. Kamu membacanya dan langsung paham, karena peristiwanya baru saja terjadi. Yang membatu sering berbunyi seperti teka-teki: “TODO: cek ini”. Cek apa, dan kenapa?',
          'Perbedaannya jarang terletak pada kemampuan menulis. Catatan yang baru pun sebetulnya sama pendeknya. Ia terasa jelas karena konteksnya masih beredar di ruangan. Begitu konteks itu pergi, yang tersisa hanya kata-kata yang memang tertulis.') },
      { id: 'pola', title: 'Yang tidak tertulis di satu baris pun', body:
        p('Setelah membaca semuanya, coba cari dua keterangan: ' + b('siapa') + ' yang memegangnya, dan ' + b('kapan') + ' ia harus dilihat lagi. Di banyak proyek, kolom itu kosong dari atas sampai bawah.',
          'Di titik ini cara memandangnya berubah. Selama ini daftar TODO dibaca sebagai rencana kerja yang belum sempat. Tanpa nama dan waktu, daftar itu lebih mirip kumpulan perasaan: seseorang pernah merasa ada yang kurang, lalu melanjutkan harinya.',
          'Itu tetap informasi yang berharga. Hanya saja, tidak ada satu pun mekanisme di dalamnya yang akan membuatnya bergerak.') +
        p('Bandingkan dengan jadwal jaga petugas parkir di rumah sakit yang sama. Di sana setiap jam punya nama. Kalau pukul dua pagi gerbangnya kosong, semua orang tahu siapa yang harus ditelepon.') },
      { id: 'pilah', title: 'Memilah menjadi empat tumpukan', body:
        table(['Tumpukan', 'Cirinya', 'Contoh'],
          ['Hantu', 'Fiturnya sudah tidak ada', '“TODO: sesuaikan dengan karcis kertas”'],
          ['Fondasi', 'Kode lain sudah bersandar kepadanya', 'Tarif malam yang dipakai laporan dan mesin gerbang'],
          ['Teka-teki', 'Tidak ada yang tahu maksudnya', '“TODO: cek ini”'],
          ['Biasa', 'Jelas, belum mendesak, berdiri sendiri', '“TODO: tampilkan foto pelat lebih besar”']) +
        p('Hantu bisa dihapus dengan cepat, dan itu memberi rasa lapang yang menyenangkan. Tumpukan fondasi biasanya paling kecil dan paling menentukan. Dari empat puluh baris, mungkin hanya tiga atau empat. Kepada merekalah sebagian besar perhatianmu layak diberikan.',
          'Teka-teki butuh keputusan yang agak berani. Kalau dua orang yang paling mengenal bagian itu tidak bisa menjelaskan artinya, komentar tersebut sudah tidak menyampaikan apa pun. Riwayat Git tetap menyimpannya kalau suatu hari dibutuhkan.') },
      { id: 'bicara', title: 'Membawa hasilnya ke tim', body:
        p('Hindari membawa angka total ke rapat. “Kita punya empat puluh TODO” mengundang dua reaksi, panik atau mengangkat bahu. Bawa yang bisa diputuskan:') +
        quote('“Dari empat puluh catatan, sembilan menyebut fitur yang sudah tidak ada dan kuusulkan dihapus. Empat sudah ditumpangi kode lain. Yang paling dekat waktunya tarif malam, karena pengelola mau mengubahnya bulan depan. Boleh kita bahas yang empat ini?”') +
        p('Kolom nama di lembar kerja juga perlu diperlakukan hati-hati. Ia ada supaya kamu tahu siapa yang bisa ditanya. Begitu dipakai untuk menghitung siapa yang paling banyak meninggalkan TODO, orang akan berhenti menulisnya, dan daftar berikutnya akan tampak bersih tanpa menjadi benar.') },
      { id: 'batas', title: 'Yang tidak akan kamu temukan di sana', body:
        p('Daftar ini hanya memuat jalan pintas yang diakui. Anggapan yang tidak pernah dirasakan sebagai jalan pintas tidak akan muncul, seperti gerbang yang mengira semua kendaraan punya pelat. Umur dari blame juga bisa menipu, sebab baris yang pernah dirapikan akan terlihat lebih muda.',
          'Dengan dua catatan itu, sensus tetap layak dikerjakan sesekali. Ia tidak menyelesaikan utangmu. Ia mengganti kalimat “sepertinya banyak yang belum beres” dengan empat nama baris yang bisa kamu tunjuk, dan dari sanalah pekerjaan yang sebenarnya bisa dimulai.') },
    ],
  },
  {
    no: 20, kind: 'Situasi', slug: 'w31-20-daftar-panjang-cek-ini',
    title: 'Saat Daftarnya Panjang dan Satu Baris Hanya Berbunyi “Cek Ini”',
    excerpt: 'Kamu mengumpulkan semua TODO dan kini menatap puluhan baris yang sebagian tidak bisa dimengerti. Cara melewati sepuluh menit pertama tanpa menyerah.',
    tags: ['Utang teknis', 'Kebiasaan kerja'],
    lead: 'Kamu berharap menemukan beberapa baris. Layarmu terus menggulir. Lalu matamu berhenti pada satu kalimat berisi dua kata yang tidak menjelaskan apa-apa.',
    sections: [
      { id: 'momen', title: 'Kenali momennya', body:
        p('Kamu baru saja mewarisi aplikasi pendaftaran lomba milik dinas olahraga. Untuk mengenalnya, kamu mengumpulkan semua komentar TODO. Sebagian terdengar seperti percakapan yang potongannya hilang:') +
        pre('// TODO: cek ini\n// TODO: tanya Pak Ketua soal umur\n// TODO: hapus setelah lomba selesai\n// TODO: jangan lupa yang kemarin') +
        p('Lomba yang mana? Kemarin yang kapan? Kamu merasa seperti membaca pesan di kulkas rumah orang lain. Penghuninya jelas saling mengerti, dan mereka semua sudah pindah.') +
        p('Lebih merepotkan lagi, pendaftaran lomba berikutnya sudah dekat. Kamu tidak punya waktu untuk memahami semuanya, dan tidak tahu mana yang akan merepotkanmu kalau dibiarkan.') },
      { id: 'arti', title: 'Yang sedang terjadi', body:
        p('Ada dua perasaan yang datang hampir bersamaan. Yang pertama ingin membereskan semuanya, karena daftar panjang terasa seperti kamar berantakan. Yang kedua ingin menutup jendela itu dan berpura-pura tidak pernah mencarinya.',
          'Keduanya lahir dari anggapan yang sama, yaitu bahwa setiap baris adalah tugas yang sekarang menjadi milikmu. Padahal belum tentu. Sebagian besar baris itu pesan antara dua orang pada satu hari tertentu, dan harinya sudah lewat.',
          'Pekerjaanmu di menit-menit ini lebih sempit: mencari tahu mana yang masih berbicara tentang keadaan hari ini.') +
        p('Bayangkan kamu pindah ke rumah kontrakan dan menemukan catatan “tutup keran belakang!” di dinding dapur. Kamu tidak akan langsung memanggil tukang. Kamu berjalan ke belakang, melihat apakah kerannya masih ada, lalu memutuskan.') },
      { id: 'tanda', title: 'Membaca baris yang bisu', body:
        p('Baris yang tidak jelas masih meninggalkan petunjuk, asalkan kamu tahu ke mana melihat.') +
        table(['Bunyinya', 'Petunjuk yang tersisa', 'Dugaan awal'],
          ['“cek ini”', 'Baris kode di bawahnya, dan perubahan lain di hari itu', 'Ada nilai yang diragukan penulisnya'],
          ['“tanya Pak Ketua soal umur”', 'Jelas menyebut aturan dan siapa pemiliknya', 'Batas umur mungkin belum pernah disahkan'],
          ['“hapus setelah lomba selesai”', 'Tanggalnya ada di blame', 'Hampir pasti sudah boleh dihapus'],
          ['“jangan lupa yang kemarin”', 'Tidak ada', 'Catatan pribadi yang ikut tersimpan']) +
        p('Baris kedua sebenarnya menarik sekali. Ia terdengar santai, tetapi menyangkut siapa yang boleh ikut lomba. Kalau pertanyaannya tidak pernah diajukan, aturan yang berjalan sekarang adalah tebakan seorang programmer.') +
        p('Perhatikan bahwa dugaan awal boleh salah. Gunanya hanya untuk menentukan baris mana yang dibuka lebih dulu. Keputusan menghapus atau mengerjakan baru datang setelah kodenya dilihat.') },
      { id: 'sepuluh', title: 'Sepuluh menit pertama', body:
        ol(b('Simpan daftarnya ke berkas.') + ' Begitu tersimpan, ia tidak perlu lagi memenuhi kepalamu.',
          b('Baca sekali sampai habis tanpa membuka kode.') + ' Tandai hanya yang menyebut uang, aturan, data pribadi, atau keamanan.',
          b('Ambil dari yang bertanda, satu saja.') + ' Buka berkasnya, lihat apakah kodenya masih dipakai.',
          b('Tulis satu pertanyaan yang bisa dikirim.') + ' Kepada orang yang memegang aturannya, dengan bahasa sehari-hari.',
          b('Tentukan kapan kembali.') + ' Sisanya menunggu waktu yang kamu jadwalkan, jangan dikerjakan sambil lalu.') +
        chat('Satu baris yang akhirnya bersuara', 'Pertanyaannya tidak menyebut kode sama sekali.',
          { who: 'Kamu', text: 'Di aplikasi, peserta U-12 dihitung dari umur saat mendaftar. Aturannya begitu, atau umur saat lomba?', me: true },
          { who: 'Panitia', text: 'Harusnya umur per 1 Januari tahun lomba. Pantas tahun lalu ada protes.' }) +
        p('Lihat apa yang baru saja terjadi. Satu komentar yang tidak pernah ditindaklanjuti ternyata menjelaskan keluhan yang selama ini dianggap salah paham peserta.') +
        p('Kalau di langkah kedua tidak ada satu pun yang bertanda, itu juga hasil yang bagus. Pilih saja yang tertua, dan kerjakan langkah berikutnya dengan lebih santai.') },
      { id: 'tidak', title: 'Yang sebaiknya tidak dilakukan sekarang', body:
        p('Jangan menghapus baris hanya karena kamu tidak memahaminya, terutama kalau kamu baru datang. Tidak paham pada menit kelima berbeda dengan tidak paham setelah bertanya kepada dua orang yang paling tahu.',
          'Jangan pula membuat tiket untuk setiap baris. Empat puluh tiket baru hanya memindahkan kebingungan ke tempat yang lebih ramai, dan tiket berjudul “cek ini” tidak lebih jelas daripada komentarnya.',
          'Terakhir, tahan dulu komentar tentang penulisnya. Mungkin ia mengerjakan aplikasi ini sendirian, malam-malam, dengan panitia yang mengubah aturan sehari sebelum pendaftaran dibuka.') },
      { id: 'hasil', title: 'Ukuran berhasilnya kecil', body:
        p('Setelah sepuluh menit, daftarmu masih hampir sepanjang tadi. Bedanya, kamu sudah tahu satu hal penting yang tidak diketahui siapa pun kemarin, dan kamu punya berkas yang bisa dibuka lagi.',
          'Tambahkan juga satu kebiasaan untuk dirimu sendiri. Setiap kali hendak menulis “cek ini”, bayangkan orang yang akan mewarisi aplikasinya darimu. Lalu tulis apa yang harus dicek, dan kepada siapa ia bisa bertanya. Dua keterangan itu akan menghemat sepuluh menitnya.') },
    ],
  },
  {
    no: 21, kind: 'Konsep', slug: 'w31-21-rencana-tanpa-kapan-dan-siapa',
    title: 'Rencana Tanpa Kapan dan Siapa Hanya Bisa Menua',
    excerpt: 'Kalimat “nanti kita rapikan” terdengar seperti rencana. Tanpa nama dan waktu, tidak ada yang bisa menagihnya, dan memahaminya makin mahal setiap bulan.',
    tags: ['Kerja tim', 'Perencanaan'],
    lead: 'Notulen rapat warga dua tahun lalu masih menempel di pos ronda. Butir keempat: “Lampu gang akan diperbaiki.” Gangnya sampai malam ini tetap gelap.',
    sections: [
      { id: 'lampu', title: 'Semua orang setuju, lalu pulang', body:
        p('Tidak ada yang menolak memperbaiki lampu malam itu. Usulnya bagus, semua mengangguk, dan sekretaris menuliskannya dengan rapi. Setiap orang pulang dengan perasaan bahwa urusan lampu sudah beres dibicarakan.',
          'Kalau seminggu kemudian kamu bertanya, “Lampunya bagaimana?”, tidak ada orang yang bisa menjawab mewakili dirinya sendiri. Jawabannya pasti memakai kata “kita” atau “nanti”.',
          'Sebuah kalimat baru menjadi rencana ketika ada seseorang yang bisa ditanya pada hari tertentu. ' + b('Siapa') + ' memberi alamat pada pertanyaannya. ' + b('Kapan') + ' memberi hak untuk bertanya.') +
        p('Yang membuatnya awet, notulen itu sendiri terlihat sebagai bukti kerja. Orang yang lewat membaca butir keempat dan berkata, “Oh, sudah dibahas.” Tulisannya menutup pertanyaan yang seharusnya terus terbuka.') },
      { id: 'uji', title: 'Menguji sebuah kalimat', body:
        p('Kalimat di notulen, di komentar kode, dan di grup kerja bisa diuji dengan cara yang sama. Belah kalimatnya dan lihat bagian mana yang kosong.') +
        anatomy('“TODO: rapikan pembagian jadwal”', 'Kelihatannya padat. Padahal hanya satu bagian yang terisi.',
          ['TODO:', 'Niat. Seseorang pernah merasa ini perlu dikerjakan.'],
          ['rapikan', 'Tindakan yang kabur. Rapi menurut siapa, dan seperti apa kalau sudah?'],
          ['pembagian jadwal', 'Sasaran. Satu-satunya bagian yang benar-benar jelas.']) +
        p('Bandingkan dengan ini: “Pembagian jadwal masih acak. Koordinator lapangan memutuskan aturannya paling lambat 12 Maret.” Panjangnya hampir sama, tetapi ada orang yang akan merasa disebut.') +
        p('Coba juga uji dengan membayangkan harinya tiba. Pada 12 Maret, siapa yang akan kamu datangi, dan apa yang akan kamu minta ditunjukkan? Kalau kamu bisa membayangkan percakapannya, kalimat itu sudah layak disebut rencana.') },
      { id: 'mahal', title: 'Kenapa menua itu mahal', body:
        p('Catatan yang diam terlihat gratis. Ia tidak memakan memori dan tidak memperlambat aplikasi. Yang habis adalah pengetahuan di sekelilingnya.') +
        dots('Kemudahan memahami satu catatan', 'Gambaran kasar, untuk catatan yang sama tanpa perubahan apa pun.',
          ['Hari pertama', 5, 'Penulisnya masih memikirkannya.'],
          ['Sebulan', 4, 'Ia ingat, setelah melihat kodenya sebentar.'],
          ['Setahun', 2, 'Ia harus membuka riwayat, dan ragu.'],
          ['Penulisnya sudah pindah', 1, 'Tersisa menebak dari kode di sekitarnya.']) +
        p('Pada tahap terakhir terjadi hal yang aneh. Tidak ada yang berani mengerjakan karena tidak paham, dan tidak ada yang berani menghapus karena mungkin penting. Catatannya menjadi permanen justru karena tidak dimengerti.',
          'Itu sebabnya waktu terbaik untuk membereskan sebuah catatan adalah selagi penulisnya masih bisa ditanya. Kalau rekanmu akan pindah tim, satu jam membaca catatan-catatannya bersama akan menghemat berhari-hari sesudahnya.') +
        p('Biaya itu juga berpindah tangan. Penulisnya menghemat setengah menit pada hari menulis, lalu orang lain membayar setengah hari untuk mencari maksudnya. Karena yang untung dan yang membayar berbeda orang, tidak ada yang merasa perlu mengubah kebiasaannya.') },
      { id: 'nama', title: 'Nama siapa yang ditulis?', body:
        p('Nama di samping rencana tidak harus nama orang yang mengerjakan. Ia orang yang akan menjawab kalau ditanya. Dalam urusan lampu gang, namanya mungkin bendahara RT, karena yang belum ada adalah uangnya.') +
        vs('Memberi alamat pada pertanyaan', 'Tidak bisa ditanya', 'Bisa ditanya',
          ['Kita perbaiki lampunya', 'Pak bendahara menanyakan harga, Sabtu dilaporkan'],
          ['Tim akan meninjau', 'Sekretaris meninjau, hasilnya ditulis hari Rabu'],
          ['Secepatnya', 'Sebelum musim hujan, 1 Oktober'],
          ['Semua warga ikut menjaga', 'Regu ronda Selasa mengecek saklarnya']) +
        p('Hindari menulis nama orang yang belum setuju. Rencana dengan nama yang tidak tahu bahwa ia disebut sama saja dengan rencana tanpa nama, ditambah satu orang yang nanti merasa dijebak.') +
        p('Satu nama juga lebih baik daripada tiga. Begitu ada tiga, masing-masing punya alasan untuk menunggu dua yang lain bergerak lebih dulu.') },
      { id: 'batas', title: 'Kapan boleh tanpa keduanya', body:
        p('Tidak semua gagasan harus menjadi rencana. Daftar keinginan boleh ada, dan justru sehat karena menampung ide tanpa memaksa. Syaratnya, ia disebut dengan jujur: “ide, belum direncanakan”. Yang menyesatkan adalah keinginan yang berpakaian seperti janji.',
          'Tanggal juga bisa diganti dengan kejadian kalau memang lebih masuk akal, misalnya “sebelum warga blok C pindah masuk”. Pastikan saja ada yang akan menyadari ketika kejadian itu mendekat.',
          'Dan nama serta tanggal tidak menjamin apa pun. Orang bisa sakit, dan tanggal bisa lewat. Bedanya, kegagalan rencana seperti itu ' + b('terlihat') + ', sehingga bisa dibicarakan dan dijadwalkan ulang. Yang tanpa keduanya gagal dalam diam.') },
      { id: 'pakai', title: 'Dua pertanyaan di akhir obrolan', body:
        p('Setiap kali percakapan ditutup dengan “oke, nanti kita urus”, tambahkan dua pertanyaan: “Siapa yang kutanya soal ini, dan hari apa?” Ucapkan dengan santai. Kadang jawabannya, “Sebenarnya belum perlu,” dan itu pun menyelesaikan urusannya.',
          'Untuk catatan yang sudah telanjur menua, mulailah dari yang penulisnya masih satu gedung denganmu. Ajak ia membaca satu baris buatannya. Setelah itu, mungkin kamu bisa mampir ke pos ronda dan menambahkan satu nama di samping butir keempat.') },
    ],
  },
  {
    no: 22, kind: 'Mitos', slug: 'w31-22-banyak-todo-berarti-kode-buruk',
    title: 'Mitos: Banyak TODO Berarti Kodenya Buruk',
    excerpt: 'Jumlah TODO lebih banyak bercerita tentang kebiasaan mencatat daripada mutu kode. Yang patut dilihat adalah umurnya dan apa yang bersandar padanya.',
    tags: ['Kualitas kode', 'Utang teknis'],
    lead: 'Dua proyek dibandingkan. Yang satu punya lima puluh TODO, yang lain nol. Sebelum memilih mana yang lebih sehat, tanyakan apa yang terjadi pada jalan pintas di proyek kedua.',
    sections: [
      { id: 'terasa', title: 'Kenapa angkanya terasa meyakinkan', body:
        p('Angka mudah dihitung, mudah dibandingkan, dan mudah ditaruh di grafik. TODO juga berarti “belum selesai”, jadi lima puluh TODO terdengar seperti lima puluh lubang di atap. Ketika kamu diminta menilai kode yang belum dikenal, mencari kata itu terasa seperti jalan cepat menuju jawaban.',
          'Ada pengalaman yang mendukungnya juga. Banyak orang pernah membuka proyek terbengkalai yang penuh komentar “perbaiki nanti”, dan kodenya memang sulit. Dari sana lahir kesimpulan bahwa jumlahnya yang menandakan mutu.') +
        p('Yang tertukar di situ adalah sebab dan tanda. Proyek terbengkalai sulit karena tidak ada yang kembali merawatnya. Komentarnya hanya kebetulan menjadi bagian yang paling mudah terlihat.') },
      { id: 'balik', title: 'Dua proyek, dilihat lebih dekat', body:
        p('Ambil dua aplikasi pemesanan lapangan futsal. Contoh ini rekaan, tetapi bentuknya mudah ditemui.') +
        vs('Lima puluh lawan nol', 'Lima puluh TODO', 'Nol TODO',
          ['Jalan pintasnya tertulis di tempatnya', 'Jalan pintasnya ada, tanpa keterangan'],
          ['“Belum menangani pesanan lewat tengah malam”', 'Pesanan lewat tengah malam diam-diam tercatat di hari yang salah'],
          ['Orang baru tahu bagian yang rapuh', 'Orang baru menemukannya dari keluhan'],
          ['Terlihat berantakan di laporan', 'Terlihat bersih di laporan']) +
        p('Yang di kiri tampak lebih buruk dan lebih mudah dirawat. Yang di kanan mungkin memang rapi, mungkin juga hanya tidak bercerita. Angka nol tidak bisa membedakan keduanya.') +
        p('Bayangkan kamu diminta menambah pemesanan untuk dini hari di kedua aplikasi. Di yang kiri, kamu langsung menemukan peringatan tentang tengah malam dan memasukkannya ke perkiraan. Di yang kanan, kamu menjanjikan dua hari, lalu menemukan masalah yang sama setelah pelanggan pertama datang ke lapangan yang sudah terisi.') },
      { id: 'biaya', title: 'Kalau jumlahnya dijadikan target', body:
        p('Kerugian terbesar muncul saat seseorang berkata, “Bulan ini TODO harus turun separuh.” Ada tiga cara mencapainya, dan yang tersulit kalah oleh dua yang lain.') +
        receipt('Struk target TODO turun separuh', 'Grafiknya membaik. Lihat apa yang ikut dibayar.', 'pengetahuan yang hilang',
          ['Komentar dihapus, kodenya tetap', 'peringatan lenyap'],
          ['Kata TODO diganti “Catatan”', 'pencarian tidak menemukannya'],
          ['Yang mudah dikerjakan lebih dulu', 'yang berbahaya tetap diam'],
          ['Jalan pintas baru tidak dicatat', 'tidak ada yang tahu']) +
        p('Tidak ada niat buruk di sana. Orang bekerja mengikuti apa yang dihitung. Kalau yang dihitung adalah pengakuan, pengakuanlah yang berkurang.') },
      { id: 'ganti', title: 'Dua hal yang lebih layak dilihat', body:
        p('Ganti pertanyaan “ada berapa?” dengan dua pertanyaan lain: ' + b('sudah berapa lama') + ', dan ' + b('berapa banyak yang bersandar kepadanya') + '.') +
        quad('Peta satu TODO', 'Dari puluhan catatan, hanya sedikit yang jatuh di kotak yang disorot.', ['Berdiri sendiri', 'Banyak bersandar'], ['Tua', 'Baru'],
          [['Sapu sesekali', 'Teks bantuan yang belum lengkap'], ['Dahulukan', 'Pembulatan biaya di jalur pembayaran'], ['Biarkan', 'Ide tampilan baru'], ['Bereskan selagi hangat', 'Hak akses yang baru dibuat longgar']], 1) +
        p('Satu TODO berumur tiga tahun di jalur pembayaran lebih layak dicemaskan daripada dua puluh catatan baru di halaman bantuan. Kalau kamu hanya melihat jumlah, yang dua puluh akan tampak lebih gawat.',
          'Kotak kanan bawah juga berharga. Di sana penulisnya masih ingat dan penumpangnya belum banyak bertambah, sehingga membereskannya masih murah.') +
        p('Keduanya bisa dicari tanpa alat khusus. Umur terlihat dari riwayat Git. Untuk sandaran, cari siapa saja yang memanggil fungsi atau membaca kolom itu, lalu tanyakan kepada orang yang memakai halamannya setiap hari.') },
      { id: 'benar', title: 'Kapan jumlahnya memang bicara', body:
        p('Perubahan jumlah di ' + b('proyek yang sama') + ' kadang memberi petunjuk. Kalau dalam sebulan catatannya melonjak, mungkin tim sedang dikejar tenggat dan perlu waktu untuk kembali. Kalau semua yang baru berkumpul di satu folder, bagian itu barangkali sudah terlalu sulit diubah dengan benar.',
          'Jumlah yang sangat besar juga punya akibat nyata, apa pun mutunya. Ketika ada ratusan, tidak ada lagi yang membacanya, dan satu peringatan penting akan tenggelam di antara keinginan kecil. Alasan membersihkannya adalah supaya yang penting terbaca kembali.',
          'Jadi pakai jumlah sebagai bel pintu. Ia memberi tahu ada sesuatu di luar. Kamu tetap harus membuka pintunya.') },
      { id: 'coba', title: 'Lain kali kamu menilai sebuah proyek', body:
        p('Ambil lima TODO tertua dan baca kodenya. Lalu pilih satu bagian penting yang sama sekali tidak punya TODO, dan cari jalan pintas di sana. Dua langkah itu butuh sekitar satu jam, dan hasilnya jauh lebih jujur daripada hitungan total.',
          'Kalau di bagian yang bersih kamu menemukan tarif lapangan yang ditulis langsung di tiga tempat, kamu tahu bahwa timnya perlu didorong untuk mencatat. Angkanya akan naik setelah itu, dan kali ini kenaikan itu adalah kabar baik.') },
    ],
  },
  {
    no: 23, kind: 'Praktik', slug: 'w31-23-sensus-todo-satu-sore',
    title: 'Sensus TODO dalam Satu Sore, Lengkap dengan Skripnya',
    excerpt: 'Kumpulkan semua TODO beserta tanggal dan penulisnya ke satu lembar kerja, tandai yang basi dan yang sudah ditumpangi, lalu pulang dengan daftar pendek.',
    tags: ['Praktik', 'Git'],
    lead: 'Pilih satu sore yang tidak punya rapat. Di ujungnya kamu akan punya lembar kerja, beberapa baris yang sudah hilang, dan paling banyak lima hal yang perlu dibicarakan.',
    sections: [
      { id: 'kumpul', title: 'Kumpulkan', body:
        p('Mulai dari tiga kata yang paling sering dipakai untuk menandai jalan pintas. Tambahkan kata khas timmu, misalnya “sementara”.') +
        pre('git grep -nE "TODO|FIXME|HACK"') +
        p('Lihat jumlahnya. Kalau di bawah tiga puluh, kamu bisa mengisi lembar kerja dengan tangan. Kalau lebih, pakai skrip berikut. Ia menjalankan ' + c('git blame') + ' untuk setiap baris dan menghasilkan berkas yang bisa dibuka di aplikasi spreadsheet:') +
        pre(`git grep -nE "TODO|FIXME|HACK" | while IFS=: read -r f n isi; do
  info=$(git blame --porcelain -L "$n,$n" -- "$f")
  nama=$(printf '%s\\n' "$info" | sed -n 's/^author //p')
  detik=$(printf '%s\\n' "$info" | sed -n 's/^author-time //p')
  printf '%s\\t%s\\t%s:%s\\t%s\\n' \\
    "$(date -d "@$detik" +%F)" "$nama" "$f" "$n" "$isi"
done | sort > sensus.tsv`) +
        p('Hasilnya sudah urut dari yang tertua. Bagian ' + c('date -d') + ' berlaku di Linux. Di macOS ganti dengan ' + c('date -r "$detik" +%F') + '. Nama berkas yang mengandung titik dua akan salah terbaca, tetapi itu jarang sekali.') +
        p('Coba skripnya pada satu folder kecil dulu supaya kamu yakin tanggalnya masuk akal. Untuk ratusan baris, prosesnya bisa memakan beberapa menit karena riwayat setiap berkas dibaca satu per satu. Jangan ikutkan berkas hasilnya ke dalam repositori, sebab isinya cepat basi.') },
      { id: 'saring', title: 'Saring yang bukan milikmu', body:
        p('Buang baris yang berasal dari kode pihak lain atau berkas hasil bangkitan. Kalau banyak, kecualikan foldernya sejak awal dengan menambahkan pola di belakang perintah pertama:') +
        pre('git grep -nE "TODO|FIXME|HACK" -- . ":!vendor" ":!*.min.js"') +
        p('Buang juga yang hanya kebetulan mengandung kata itu, misalnya teks “TODO” di aplikasi daftar tugas. Untuk contoh kita, aplikasi antrean kantor kelurahan, tersisa dua puluh dua baris.') },
      { id: 'tanda', title: 'Beri tanda H dan F', body:
        p('Tambahkan satu kolom kosong di kiri. Baca dari baris tertua, dan beri paling lama dua menit untuk setiap baris.') +
        table(['Tanda', 'Artinya', 'Cara memastikan'],
          ['H', 'Hantu. Fitur atau keadaannya sudah tidak ada', 'Kodenya tidak dipanggil lagi, atau acaranya sudah lewat'],
          ['F', 'Fondasi. Kode lain sudah bersandar kepadanya', 'Cari pemakainya, lihat apakah lebih dari satu bagian'],
          ['?', 'Tidak jelas dalam dua menit', 'Kumpulkan untuk ditanyakan sekaligus'],
          ['kosong', 'Jelas dan berdiri sendiri', 'Lewati']) +
        p('Batas dua menit itu penting. Tanpa batas, kamu akan tenggelam di baris ketiga, mulai memperbaiki sesuatu, dan sore habis sebelum lembarnya penuh. Hari ini tugasmu memberi tanda.') +
        p('Untuk tanda F, cara tercepat adalah mencari nama fungsi atau kolom di baris itu dengan <code>git grep</code>. Kalau hasilnya muncul di beberapa folder yang mengurus hal berbeda, beri F. Kalau hanya di berkas yang sama, biarkan kosong.') },
      { id: 'contoh', title: 'Contoh hasilnya', body:
        table(['Tanda', 'Tanggal', 'Isi', 'Alasan'],
          ['F', '2023-05-11', 'sementara, loket cuma 4', 'Dipakai layar antrean dan laporan harian'],
          ['H', '2023-08-02', 'hapus setelah vaksinasi', 'Programnya sudah selesai'],
          ['?', '2024-01-19', 'cek lagi yang ini', 'Tidak ada petunjuk di sekitarnya'],
          ['', '2025-10-07', 'perbesar huruf di layar', 'Jelas, bisa menunggu']) +
        p('Dari dua puluh dua baris, contoh ini berakhir dengan tujuh H, tiga F, empat tanda tanya, dan delapan kosong. Kamu tidak perlu membicarakan dua puluh dua hal. Kamu perlu membicarakan tiga.') +
        p('Baris pertama menunjukkan mengapa tanda F didahulukan walaupun kalimatnya terdengar sepele. Selama loketnya empat, tidak ada yang salah. Begitu kelurahan membuka loket kelima, layar antrean dan laporan harian ikut keliru pada pagi yang sama.') },
      { id: 'tutup', title: 'Tutup sore itu dengan tindakan', body:
        ol(b('Hapus yang H dalam satu commit.') + ' Kalau kodenya juga sudah mati, hapus di commit terpisah supaya mudah dikembalikan.',
          b('Kirim yang bertanda tanya') + ' kepada satu atau dua orang yang paling lama di proyek. Beri batas, misalnya Jumat.',
          b('Bicarakan yang F') + ' lebih dulu di pertemuan terdekat. Untuk masing-masing, siapkan satu kalimat: ini rusak kalau apa.',
          b('Biarkan sisanya.') + ' Mereka sudah tercatat dan tidak akan ke mana-mana.') +
        checks('Sebelum menutup laptop',
          'Berkas sensus tersimpan di tempat yang bisa dibuka rekan.',
          'Semua H sudah dihapus dan perubahannya sudah ditinjau.',
          'Setiap F punya satu kalimat “rusak kalau…”.',
          'Pertanyaan sudah terkirim, lengkap dengan batas harinya.',
          'Tidak ada perbaikan besar yang terselip di antara penghapusan.') },
      { id: 'ulang', title: 'Seberapa sering?', body:
        p('Sekali tiga atau enam bulan biasanya cukup. Kalau setiap sensus menemukan tumpukan hantu yang sama tebalnya, jangan menambah frekuensinya. Cari tahu mengapa hantu itu lahir, misalnya karena tidak ada yang membersihkan sisa acara setelah acaranya selesai.',
          'Simpan lembar lama. Membandingkan tiga baris F tahun ini dengan tahun lalu lebih berguna daripada membandingkan jumlah totalnya. Kalau yang sama masih di sana dan pemakainya bertambah, kamu tahu apa yang harus dibuka lebih dulu.') +
        p('Pilih juga waktu yang ringan, misalnya setelah rilis besar atau menjelang libur panjang. Sensus butuh kepala yang tidak sedang memikirkan tenggat lain.') },
    ],
  },
  {
    no: 24, kind: 'Refleksi', slug: 'w31-24-tebak-dulu-lalu-hitung',
    title: 'Tebak Dulu Jumlah TODO di Proyekmu, Lalu Hitung',
    excerpt: 'Selisih antara tebakan dan kenyataan menunjukkan seberapa akurat gambaran proyek di kepalamu. Tulis angkanya sebelum menjalankan satu perintah pun.',
    tags: ['Refleksi', 'Utang teknis'],
    lead: 'Ambil kertas. Tulis satu angka: menurutmu ada berapa TODO di proyek yang sedang kamu kerjakan? Jangan membuka terminal dulu, tebakannya justru bagian yang berharga.',
    sections: [
      { id: 'tebak', title: 'Empat tebakan, sepuluh detik masing-masing', body:
        ol('Berapa jumlah TODO seluruhnya?',
          'Berapa umur yang paling tua?',
          'Di folder mana paling banyak berkumpul?',
          'Berapa yang ditulis olehmu?') +
        p('Tulis jawabannya dengan tinta, supaya nanti tidak tergoda membetulkannya. Kalau kamu bekerja dalam tim, minta satu rekan menebak juga tanpa saling melihat.',
          'Setelah itu baru hitung. ' + c('git grep -c TODO') + ' menampilkan jumlah baris per berkas, dan ' + c('git grep -n TODO') + ' menampilkan isinya. Untuk yang tidak bekerja dengan kode, cari kata “nanti”, “sementara”, atau “cek” di dokumen bersama, dan latihan ini tetap berjalan.') +
        p('Kenapa harus ditulis dulu? Begitu melihat angka sebenarnya, ingatanmu akan menyesuaikan diri dan berbisik, “Iya, kira-kira segitu.” Kertas itu saksi yang tidak bisa dibujuk.') },
      { id: 'meleset', title: 'Membaca selisihnya', body:
        p('Tidak ada nilai lulus di sini. Arah melesetnya yang memberi bahan.') +
        table(['Yang terjadi', 'Kemungkinan artinya'],
          ['Kenyataan jauh lebih banyak', 'Matamu sudah terbiasa melewatinya. Coba lihat apakah ada peringatan penting di sana'],
          ['Kenyataan jauh lebih sedikit', 'Kamu merasakan banyak yang belum beres, tetapi rasa itu tidak tertulis di mana pun'],
          ['Hampir tepat', 'Kamu mengenal proyekmu. Lanjutkan ke tebakan umur dan tempat'],
          ['Nol, dan kamu menebak nol', 'Tanyakan ke mana jalan pintasnya dicatat']) +
        p('Baris kedua sering paling mengejutkan. Ada orang yang menebak tiga puluh dan menemukan empat. Dua puluh enam sisanya tinggal di kepalanya. Kalau ia cuti panjang, semuanya ikut cuti.') +
        p('Perhatikan juga tebakan ketiga, soal folder. Kalau kamu menebak bagian yang salah, mungkin perhatianmu selama ini tersedot ke tempat yang paling sering kamu buka, sementara catatan menumpuk di tempat yang jarang dikunjungi siapa pun.') },
      { id: 'umur', title: 'Tebakan umur biasanya paling jauh', body:
        p('Kita cenderung mengira catatan tertua berumur setahun, lalu menemukan yang empat tahun. Ini wajar, karena ingatan kita menyusutkan jarak waktu untuk hal yang terus terlihat.') +
        story('Satu latihan, dari kertas ke kode', 'Contoh hasil untuk aplikasi absensi sebuah sanggar tari.',
          { at: 'Tebakan', title: 'Lima belas, tertua setahun', text: 'Paling banyak di halaman jadwal. Buatanku sekitar tiga.' },
          { at: 'Hitungan', title: 'Tiga puluh satu, tertua empat tahun', text: 'Paling banyak di folder pembayaran.', tag: 'meleset', mood: 'down' },
          { at: 'Nama', title: 'Dua belas buatanku', text: 'Hampir semuanya ditulis menjelang pentas akhir tahun.', tag: 'ada polanya' },
          { at: 'Temuan', title: 'Satu yang menyangkut iuran', text: '“Belum menghitung murid yang cuti.” Ada murid yang sedang cuti sekarang.', mood: 'up' }) +
        p('Perhatikan bahwa temuan terpentingnya tidak ada hubungannya dengan jumlah. Ia muncul karena seseorang akhirnya membaca seluruh daftar.') +
        p('Pola “menjelang pentas” juga berguna. Ia memberi tahu bahwa sesudah acara besar, sanggar itu butuh beberapa hari untuk kembali ke bagian yang dilewati. Tanpa hitungan per nama dan tanggal, hal itu hanya akan terasa sebagai “kok berantakan lagi”.') },
      { id: 'bingung', title: 'Cari yang paling membingungkan', body:
        p('Dari semua yang kamu temukan, pilih satu yang paling tidak bisa dimengerti. Baca keras-keras. Lalu tanyakan tiga hal:') +
        ul(b('Apa yang ia tahu dan aku tidak?') + ' Penulisnya jelas melihat sesuatu. Coba duga dari kode di sekitarnya.',
          b('Keterangan apa yang hilang?') + ' Biasanya satu dari ini: tempatnya, alasannya, atau orang yang harus ditanya.',
          b('Kalau itu tulisanku, apa yang ingin kutambahkan?') + ' Jawabanmu adalah aturan menulis catatan untuk dirimu sendiri.') +
        p('Latihan ini lebih manjur daripada membaca panduan mana pun, karena kamu baru saja merasakan sendiri posisi pembaca yang ditinggalkan.') +
        p('Kalau yang paling membingungkan ternyata buatanmu, nikmati saja ironinya. Kamu punya kesempatan langka untuk memperbaikinya dengan bantuan ingatan yang mungkin masih tersisa sedikit.') },
      { id: 'tim', title: 'Kalau tebakanmu dan rekanmu berbeda jauh', body:
        p('Itu bahan obrolan yang bagus. Satu orang menebak sepuluh, yang lain delapan puluh. Mungkin yang satu bekerja di bagian yang rapi dan yang lain setiap hari berada di bagian yang rapuh. Selama ini mereka membicarakan proyek yang sama dengan gambaran yang berbeda, dan itu menjelaskan mengapa perkiraan waktu mereka jarang cocok.',
          'Mintalah masing-masing menunjukkan satu catatan yang paling sering mengganggunya. Jangan bahas siapa yang tebakannya lebih baik.') +
        p('Setelah itu, tanyakan satu hal kepada semuanya: catatan mana yang akan kalian ceritakan kepada orang baru di hari pertamanya? Jawabannya biasanya jauh lebih pendek daripada daftarnya, dan itulah yang layak ditaruh di dokumentasi.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Pilih satu saja dari yang baru kamu lihat: yang tertua, yang paling membingungkan, atau yang menyangkut uang dan data orang. Beri keterangan yang hilang, atau hapus kalau memang sudah tidak berlaku.',
          'Lalu simpan kertas tebakanmu di dalam laci, lengkap dengan tanggalnya. Ulangi tiga bulan lagi. Kalau tebakanmu makin dekat, artinya kamu makin sering benar-benar melihat apa yang setiap hari lewat di depan matamu.') },
    ],
  },
];
