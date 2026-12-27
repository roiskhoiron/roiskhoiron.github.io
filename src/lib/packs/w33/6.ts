import { p, ul, ol, b, quote, table, vs, checks, story, chat, hub, stack, fig, node, ask, row, anatomy, receipt, cycle } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 31, kind: 'Bab', slug: 'w33-31-satu-lembar-lima-pertanyaan',
    title: 'Satu Lembar, Lima Pertanyaan, Sebelum Meminta Waktu',
    excerpt: 'Lima baris yang diisi sebelum rapat membuat percakapan tentang utang teknis singkat dan jernih. Isi tiap baris, urutannya, dan kapan lembar ini tidak perlu.',
    tags: ['Utang teknis', 'Perencanaan'],
    lead: 'Percakapan yang baik soal utang teknis bisa terjadi karena kebetulan. Supaya terjadi setiap kali, kamu memerlukan sesuatu yang bisa diisi, bahkan pada hari ketika kamu sedang kesal.',
    sections: [
      { id: 'lima', title: 'Lima pertanyaannya', body:
        p('Kamu mengurus aplikasi absensi di sebuah pabrik dan ingin waktu untuk membenahi bagian giliran kerja. Sebelum meminta rapat, isi lembar ini:') +
        ol('Apa yang dialami pengguna atau rekan kerja hari ini?', 'Seberapa sering, dan dari mana kita tahu?', b('Kalau ditunda, apa yang terjadi?'), 'Pilihannya apa saja, termasuk tidak melakukan apa-apa, dan berapa biayanya?', 'Mana yang disarankan?') +
        p('Aturannya satu: tidak ada rapat sebelum kelimanya terisi. Kedengarannya kaku, tetapi yang dilindungi pertama-tama adalah kamu. Baris yang kosong di mejamu akan menjadi kesunyian di ruang rapat.') +
        p('Kata “tidak ada rapat” hanya mengikat dirimu sendiri. Kalau kepala pabrik memanggilmu mendadak dan bertanya soal absensi, tentu kamu menjawab. Lembar ini mengatur permintaan yang datang darimu, saat kamu yang memilih waktunya dan karena itu punya kesempatan untuk bersiap.') },
      { id: 'urut', title: 'Kenapa urutannya begini', body:
        stack('Setiap baris berdiri di atas baris sebelumnya', 'Dibaca dari bawah: tanpa kejadian, tidak ada yang bisa dihitung, ditunda, atau dipilih.',
          { name: '5. Saran', does: 'Satu pilihan dengan satu alasan', without: 'orang yang paling sedikit tahu harus memutuskan sendirian' },
          { name: '4. Pilihan dan biaya', does: 'Jalan yang bisa dibandingkan', without: 'jawabannya hanya ya atau tidak' },
          { name: '3. Kalau ditunda', does: 'Alasan untuk sekarang', without: '“nanti saja” selalu menang' },
          { name: '2. Seberapa sering', does: 'Ukuran dan sumbernya', without: 'terdengar seperti keluhan' },
          { name: '1. Yang dialami orang', does: 'Kejadian yang nyata', without: 'seluruh lembar melayang' }) +
        p('Baris ketiga dicetak tebal karena paling sering menentukan. Orang yang memutuskan selalu punya pilihan menunda, dan ia akan memakainya kecuali tahu akibatnya.') +
        p('Mengisinya pun sebaiknya mengikuti urutan itu. Banyak orang mulai dari baris kelima karena sudah tahu apa yang ingin dikerjakan, lalu mencari kejadian yang cocok di belakangnya. Hasilnya biasanya terasa: kejadiannya dipilih-pilih, dan pilihan selain favoritnya tampak kurus. Kalau kamu telanjur punya jawaban, tulis di kertas lain dan simpan. Setelah empat baris pertama selesai, bandingkan apakah jawabannya masih sama.') },
      { id: 'terisi', title: 'Lembar absensi yang sudah terisi', body:
        table(['Baris', 'Isi'],
          ['1', 'Pekerja giliran malam tercatat pulang sebelum datang, sehingga jam kerjanya nol'],
          ['2', 'Enam orang bulan lalu, dari daftar koreksi bagian gaji'],
          ['3', 'Koreksi manual berlanjut. Bulan puasa ada giliran tambahan yang juga melewati tengah malam'],
          ['4', 'Biarkan: nol hari. Perbaiki hitungan lewat tengah malam: tiga hari. Tata ulang giliran: sebulan'],
          ['5', 'Perbaiki hitungan lewat tengah malam, selesai sebelum puasa']) +
        p('Isinya contoh. Seluruh lembar muat dalam satu layar dan bisa dibaca dalam satu menit. Kata “refactor” tidak muncul, dan tidak ada yang merasa kehilangan.') +
        p('Perhatikan baris kedua. Sumbernya daftar koreksi bagian gaji, tempat yang tidak akan terpikir kalau kamu hanya melihat dari sisi kode. Orang yang membetulkan akibatnya hampir selalu punya catatan, entah berupa berkas, buku, atau tumpukan pesan. Cari orang itu lebih dulu, dan separuh lembarmu akan terisi dalam satu percakapan.') },
      { id: 'kosong', title: 'Kalau baris pertama kosong', body:
        p('Ada pembenahan yang murni untuk kenyamanan tim. Kodenya membuatmu jengkel, dan tidak seorang pun di luar tim merasakan apa-apa. Itu alasan yang boleh diajukan, asal disebut apa adanya.') +
        quote('“Ini tidak dirasakan pengguna. Manfaatnya, perubahan aturan giliran berikutnya selesai dalam dua hari, biasanya lima. Kami minta tiga hari, dan boleh dikerjakan setelah puasa.”') +
        p('Kejujuran ini punya hasil sampingan yang bagus. Ketika suatu hari kamu datang dengan baris pertama yang penuh, orang tahu bahwa kamu membedakan keduanya.') },
      { id: 'tidak', title: 'Yang tidak memerlukan lembar', body:
        p('Mengganti nama variabel yang membingungkan atau memecah fungsi panjang di tengah tiket yang sedang dikerjakan adalah bagian dari mengerjakan tiket dengan baik. Meminta izin untuk itu membuat semua orang lelah, termasuk yang dimintai izin.',
          'Lembar ini untuk pekerjaan yang menggeser jadwal orang lain, menambah risiko, atau menyentuh milik tim lain. Bila ragu, pakai ukuran sederhana: kalau hasilnya akan membuat seseorang bertanya “kok yang itu belum selesai?”, isi lembarnya.') },
      { id: 'uji', title: 'Uji terakhir sebelum dibawa', body:
        p('Bacakan lembarmu kepada satu orang di luar tim teknis. Pilih yang jujur, jangan yang baik hati. Kemudian minta ia mengulangnya dengan kata-katanya sendiri.',
          'Kalau ulangannya mengandung kejadian dan akibat, lembarmu siap. Kalau ia berkata “intinya sistemnya perlu diperbaiki, ya”, terjemahanmu belum sampai. Cari istilah yang menghalangi, biasanya di baris ketiga, lalu ulangi.',
          'Setelah keputusan keluar, simpan lembarnya bersama tanggal dan hasilnya. Setahun kemudian, tumpukan kecil itu menjadi catatan tentang risiko yang pernah dilihat, pilihan yang pernah diambil, dan alasan di baliknya. Orang baru di tim akan berterima kasih, dan kamu sendiri mungkin menjadi orang pertama yang membacanya lagi.') },
    ],
  },
  {
    no: 32, kind: 'Situasi', slug: 'w33-32-baris-pertama-yang-kosong',
    title: 'Pulpenmu Berhenti di Baris Pertama',
    excerpt: 'Kamu ingin sekali membenahi satu modul, lalu tidak bisa menyebut siapa yang dirugikan. Yang sedang terjadi, dan tiga arah yang bisa kamu ambil dari sana.',
    tags: ['Prioritas', 'Kejujuran'],
    lead: 'Kodenya membuatmu jengkel setiap kali dibuka. Lembarnya sudah siap. Pertanyaannya hanya satu kalimat, dan kamu tidak punya jawabannya.',
    sections: [
      { id: 'pulpen', title: 'Kesunyian di mejamu sendiri', body:
        p('Modul laporan bulanan perpustakaan kota itu ditulis bertahun-tahun lalu. Nama variabelnya satu huruf, fungsinya sepanjang ratusan baris, dan komentarnya berbunyi “jangan diubah”. Kamu akhirnya punya waktu untuk menyusun permintaan.',
          'Baris pertama: apa yang dialami pengguna hari ini? Kamu berpikir. Laporannya benar. Keluarnya tepat waktu. Kepala perpustakaan mengunduhnya setiap awal bulan dan tidak pernah menghubungimu. Pulpennya menggantung cukup lama.') },
      { id: 'arti', title: 'Apa arti kekosongan itu', body:
        p('Reaksi pertama biasanya mencari-cari. “Mungkin nanti lambat.” “Mungkin suatu saat ada yang salah.” Kalimat yang diawali “mungkin” dan tidak punya tanggal adalah tanda bahwa kamu sedang mencari alasan untuk keinginan yang sudah ada.',
          'Kejengkelanmu sendiri nyata. Membaca kode seperti itu memang melelahkan. Hanya saja, kelelahanmu dan kerugian orang lain adalah dua hal berbeda, dan baris pertama menanyakan yang kedua.') +
        fig('Tiga kemungkinan di balik baris kosong', 'Setiap kemungkinan membawa ke langkah yang berbeda.',
          row(ask('Sudah kamu tanyakan ke pemakainya?')),
          row(node('Belum', 'Cari dulu, bisa jadi ada siasat'), node('Sudah, tidak ada', 'Biarkan, atau rapikan sambil lewat', true), node('Belum pernah terjadi', 'Risiko besar yang jarang'))) +
        p('Ada pertanyaan pembeda yang membantu: seandainya kodenya tiba-tiba menjadi rapi malam ini, siapa yang besok pagi menyadarinya? Kalau jawabannya hanya kamu, dan itu pun baru saat membuka berkasnya bulan depan, kamu sudah punya ukuran yang cukup jelas tentang mendesak atau tidaknya.') },
      { id: 'sepuluh', title: 'Sepuluh menit untuk memastikan', body:
        story('Memeriksa sebelum menyerah atau memaksa', 'Kalau setelah ini tetap kosong, kamu sudah punya jawaban yang jujur.',
          { at: 'Menit 0–3', title: 'Lihat riwayatnya', text: 'Berapa kali modul ini diubah dalam setahun? Bagian yang tidak pernah disentuh jarang menagih bunga.' },
          { at: 'Menit 3–6', title: 'Tanya satu pemakai', text: '“Setelah laporannya diunduh, biasanya diapakan?” Siasat sering bersembunyi di situ.', tag: 'paling sering mengejutkan' },
          { at: 'Menit 6–8', title: 'Lihat ke depan', text: 'Adakah rencana yang mengharuskan modul ini berubah? Cabang baru, format baru?' },
          { at: 'Menit 8–10', title: 'Cek sisi gelapnya', text: 'Kalau besok hasilnya salah, akankah ada yang tahu?' }) +
        p('Pertanyaan pemakai kerap membalik keadaan. Kepala perpustakaan bisa saja menjawab, “Saya unduh, lalu saya gabungkan sendiri dengan data anggota, setengah hari.” Baris pertamamu mendadak terisi, dengan hal yang sama sekali lain dari yang kamu keluhkan.') +
        p('Pertanyaan terakhir di menit kesepuluh juga jangan dilewati. Laporan yang salah dan langsung dikeluhkan akan ketahuan dengan sendirinya. Laporan yang salah dan dipercaya begitu saja bisa dipakai untuk memesan buku selama berbulan-bulan. Kalau kamu menemukan bahwa tidak ada yang akan sadar, baris pertamamu mungkin berisi risiko, walaupun belum ada korbannya.') },
      { id: 'arah', title: 'Kalau tetap kosong', body:
        ul(b('Taruh dengan tenang.') + ' Tulis di daftar: “jelek, bekerja, tidak dikeluhkan, diperiksa tanggal sekian”. Catatan itu mencegahmu menghabiskan sore yang sama tiga bulan lagi.',
          b('Rapikan sambil lewat.') + ' Kalau suatu saat ada tiket yang menyentuh modul ini, benahi bagian yang kamu lewati saja.',
          b('Ajukan sebagai kenyamanan tim.') + ' Sebutkan begitu, dengan ukuran waktu yang dihemat, dan siap menerima jawaban “belum”.') +
        p('Pilihan yang sebaiknya dihindari adalah mengisi baris pertama dengan karangan. Orang yang membacanya akan mengecek ke kepala perpustakaan, dan percakapan sesudahnya tidak akan membahas kode lagi.') },
      { id: 'kesal', title: 'Mengurus rasa jengkelnya', body:
        p('Menaruh pekerjaan ini tidak otomatis menghapus kesalmu. Ada cara kecil yang membantu tanpa memakai waktu orang lain: tulis penjelasan singkat tentang cara kerja modul itu selagi kamu sedang memahaminya, atau tambahkan beberapa tes yang mengunci hasilnya sekarang. Keduanya bisa selesai dalam satu sore yang longgar, dan membuat orang berikutnya tidak semarah kamu.') +
        chat('Percakapan dengan diri sendiri', 'Tiga jawaban yang membedakan kebutuhan dari keinginan.',
          { who: 'Lembar', text: 'Siapa yang rugi hari ini?' },
          { who: 'Kamu', text: 'Tidak ada. Hanya aku yang kesal.', me: true },
          { who: 'Lembar', text: 'Seberapa sering kamu membukanya?' },
          { who: 'Kamu', text: 'Dua kali setahun.', me: true }) +
        p('Ceritakan juga kejengkelan itu kepada rekan satu tim, sambil bercanda pun boleh. Kadang ternyata ada orang lain yang bulan ini harus menambah kolom di modul yang sama. Kejengkelanmu dan tiketnya bisa bertemu, sehingga perapian yang tadinya tidak punya alasan mendapat tumpangan yang wajar. Kalau tidak ada, setidaknya kamu tidak lagi menyimpannya sendirian.') },
      { id: 'untung', title: 'Yang kamu dapat dari sore itu', body:
        p('Kelihatannya kamu pulang dengan tangan kosong. Sebenarnya kamu baru saja menghindari rapat yang akan berakhir dengan “rusaknya di mana?”, dan mengembalikan beberapa hari ke pekerjaan yang ditunggu orang.',
          'Buka lagi daftar utang teknismu, lalu uji baris berikutnya dengan pertanyaan yang sama. Cepat atau lambat ada satu yang membuat pulpenmu bergerak tanpa ragu, menulis nama bagian, jumlah kejadian, dan tanggalnya. Itulah yang layak dibawa ke meja orang lain.') },
    ],
  },
  {
    no: 33, kind: 'Konsep', slug: 'w33-33-lembar-itu-menguji-penulisnya',
    title: 'Menulis Alasan Juga Menguji Orang yang Menulisnya',
    excerpt: 'Lembar penjelasan utang teknis tampak dibuat untuk atasan. Manfaat terbesarnya justru jatuh ke penulisnya, jauh sebelum ada orang lain yang membaca.',
    tags: ['Menulis', 'Berpikir jernih'],
    lead: 'Di kepala, alasanmu terasa utuh dan kuat. Begitu diturunkan ke kertas, lubangnya mulai kelihatan satu per satu.',
    sections: [
      { id: 'kepala', title: 'Pikiran terasa lebih rapi daripada isinya', body:
        p('Kamu yakin sistem poin di aplikasi kedai kopi perlu dibenahi. Ditanya kenapa, kamu bisa bicara lima menit dengan lancar. Kemudian kamu mencoba menulis: “Pelanggan mengalami ...” dan berhenti.',
          'Saat berbicara atau melamun, pikiran melompati celah tanpa memberi tahu. Kata “sering” terasa cukup. Kata “berantakan” terasa menjelaskan. Kertas tidak ikut melompat. Ia menunggu angka, nama, dan kejadian, lalu memperlihatkan bahwa kamu belum memilikinya.') },
      { id: 'prinsip', title: 'Prinsipnya', body:
        p(b('Kesulitan mengisi sebuah baris adalah informasi tentang alasanmu, belum tentu tentang kemampuan menulismu.') + ' Kalau kamu kesulitan menyebut siapa yang dirugikan, kemungkinan besar kamu memang belum tahu. Lebih baik tahu di mejamu sendiri daripada dari pertanyaan orang di tengah rapat.') +
        table(['Baris yang macet', 'Yang mungkin belum ada'],
          ['Siapa yang mengalami', 'Pengamatan. Kamu baru melihat dari sisi kode.'],
          ['Seberapa sering', 'Catatan. Kamu punya kesan dari satu kejadian yang membekas.'],
          ['Kalau ditunda', 'Alasan untuk sekarang. Masalahnya mungkin bisa menunggu.'],
          ['Pilihan', 'Penjelajahan. Kamu berhenti di ide pertama.'],
          ['Saran', 'Keberanian, atau kamu memang masih ragu.']) +
        p('Prinsip ini tidak menuduhmu malas. Kebanyakan orang membawa alasan dalam keadaan setengah jadi karena tidak pernah ada yang memintanya utuh. Baris yang macet hanya menunjukkan pekerjaan berikutnya: siapa yang perlu ditanya, catatan mana yang perlu dibuka, atau keraguan mana yang perlu diakui.') },
      { id: 'kenapa', title: 'Kenapa menulis punya daya ini', body:
        p('Menulis memperlambat. Kamu harus memilih satu kata, lalu kata berikutnya, dan di setiap pilihan ada kesempatan bertanya “benarkah?”.',
          'Tulisan juga bisa dibaca sebagai orang lain. Diamkan semalam, buka esok paginya, dan kamu akan bertemu kalimat yang kemarin tampak kuat dan pagi ini mengundang pertanyaan. Suara dalam kepala tidak bisa ditinggal tidur dengan cara itu.',
          'Lagi pula, tulisan meninggalkan bekas. Kalimat “tiga kali sebulan” yang tertulis bisa diperiksa bulan berikutnya. Kesadaran bahwa ia akan diperiksa membuatmu lebih hati-hati saat menuliskannya.') +
        cycle('Yang terjadi selama mengisi', 'Biasanya perlu dua atau tiga putaran sampai kalimatnya berhenti berubah.', 'Lembar',
          ['Tulis', 'Turunkan alasannya apa adanya.'],
          ['Tersendat', 'Temukan baris yang tidak mau terisi.'],
          ['Cari', 'Tanya pemakai, buka catatan.'],
          ['Ubah', 'Kadang isinya, kadang niatmu.']) +
        p('Coba bandingkan dengan menjelaskan kepada teman yang ramah. Ia mengangguk di tempat yang tepat, mengisi sendiri bagian yang hilang, dan berkata “iya, aku paham maksudmu”. Kebaikan itu menutupi lubangmu. Kertas kosong tidak pernah mengangguk, dan justru karena itu ia berguna sebagai pendengar pertama.') },
      { id: 'lain', title: 'Surat yang batal dikirim', body:
        p('Kamu mungkin pernah menulis surat marah kepada tetangga, membacanya ulang, lalu menyimpannya di laci. Suratnya tidak pernah sampai, dan ia tetap berguna. Saat menulisnya kamu sadar bahwa yang membuatmu kesal ternyata satu kejadian, bukan seluruh perangai orang itu.',
          'Pedagang yang menulis rencana warungnya sebelum meminjam uang mengalami hal serupa. Ketika sampai pada baris “siapa yang membeli pada hari kerja?”, ia terdiam dan pergi duduk di lokasinya dua hari. Entah pinjamannya jadi atau tidak, pertanyaannya sudah menyelamatkannya dari satu dugaan.') },
      { id: 'ubah', title: 'Lembar yang mengubah penulisnya', body:
        p('Kembali ke kedai kopi. Setelah diisi, lembarmu mungkin berbunyi: “Poin terlambat masuk sekitar dua kali sepekan, menurut barista. Pelanggan diminta menunggu. Tidak ada yang hilang.” Dibaca begitu, tiga pekan pembenahan terasa berlebihan. Yang diperlukan barangkali hanya pesan “poin masuk paling lambat besok pagi” di layar.',
          'Kamu berangkat dengan niat meminta tiga pekan dan pulang dengan pekerjaan setengah hari. Tidak ada yang menolakmu. Kamu sendiri yang sampai di sana.') +
        vs('Niat awal dan sesudah ditulis', 'Di kepala', 'Di kertas',
          ['Sistem poinnya kacau', 'Poin terlambat, tidak hilang'],
          ['Pelanggan marah', 'Pelanggan bertanya kepada barista'],
          ['Perlu tiga pekan', 'Perlu satu kalimat di layar']) },
      { id: 'batas', title: 'Jangan sampai lembarnya jadi hakim tunggal', body:
        p('Alat ini punya titik buta. Ia condong ke hal yang mudah dihitung. Rekan yang kelelahan karena selalu menjadi satu-satunya orang yang paham sistem poin tidak akan muncul sebagai angka keluhan, padahal bebannya sungguhan. Tulis juga hal semacam itu, dengan kata-kata biasa.',
          'Lembar juga bisa menjadi alat menunda. Kalau kamu sudah tiga pekan “melengkapi data” untuk masalah yang jelas merugikan orang, berhentilah menulis dan mulai bicara. Baris yang belum terisi boleh dibawa ke rapat selama kamu menyebutnya belum terisi. Yang penting, kamu tahu letak lubangnya sebelum orang lain menunjukkannya.') +
        p('Bila ragu apakah kamu sedang melengkapi atau sedang menunda, beri dirimu satu tenggat pendek. Dua hari untuk mencari, lalu lembarnya dibawa dalam keadaan apa pun.') },
    ],
  },
  {
    no: 34, kind: 'Mitos', slug: 'w33-34-setiap-perapian-harus-disetujui',
    title: 'Haruskah Setiap Perapian Kode Disetujui Dulu?',
    excerpt: 'Meminta izin untuk hal sekecil mengganti nama variabel terdengar tertib. Kenyataannya, itu melelahkan semua orang dan membuat kode tidak pernah dirapikan.',
    tags: ['Refactoring', 'Kebiasaan kerja'],
    lead: 'Juru masak yang meminta izin sebelum mengelap talenannya tidak akan dianggap teliti. Ia akan ditanya kenapa hal itu perlu dibicarakan.',
    sections: [
      { id: 'asal', title: 'Dari mana kebiasaan ini datang', body:
        p('Mitos ini sering lahir dari satu pengalaman buruk. Suatu kali perapian kecil merusak sesuatu yang penting, dan sejak itu berlaku aturan: apa pun yang tidak ada di tiket harus disetujui. Bisa juga ia lahir dari teguran seperti “jangan mengerjakan yang tidak diminta”, yang dipahami terlalu harfiah.',
          'Ada pula versi yang lebih sopan. Setelah belajar menjelaskan utang teknis, kamu jadi bersemangat mengajukan semuanya, termasuk mengganti nama fungsi. Niatnya terbuka. Akibatnya, atasanmu harus menilai hal yang tidak mungkin ia nilai.') },
      { id: 'dapur', title: 'Bersih sambil bekerja', body:
        p('Di dapur restoran, juru masak mengelap permukaan, mencuci pisau, dan membuang kulit bawang sambil memasak pesanan. Tamu tidak ditagih untuk itu, dan tidak ada yang mencatatnya sebagai pekerjaan terpisah. Waktunya sudah termasuk dalam harga makanan.',
          'Mengganti kompor adalah urusan lain. Dapur harus tutup sehari, uangnya besar, dan jadwal semua orang bergeser. Untuk itu ada pembicaraan.',
          'Pekerjaan kode punya dua golongan yang sama. Memecah fungsi panjang yang memang sedang kamu ubah termasuk mengelap talenan. Mengganti cara seluruh aplikasi menyimpan data termasuk mengganti kompor.') },
      { id: 'garis', title: 'Garis yang memisahkan', body:
        table(['Pertanyaan', 'Kerjakan saja', 'Bicarakan dulu'],
          ['Menggeser janji ke orang lain?', 'Tidak', 'Ya'],
          ['Menambah risiko yang tidak kecil?', 'Tidak, dan ada tes', 'Ya, atau sulit dibatalkan'],
          ['Menyentuh milik tim lain?', 'Tidak', 'Ya'],
          ['Mengubah perilaku yang dilihat orang?', 'Tidak', 'Ya'],
          ['Masih di sekitar tiket ini?', 'Ya', 'Sudah melebar']) +
        p('Satu jawaban di kolom kanan sudah cukup untuk membuka percakapan. Percakapannya pun tidak harus rapat. Sering kali satu pesan kepada orang yang terkena sudah memadai: “Aku mau mengubah nama kolom di laporanmu, ada yang bergantung padanya?”') +
        p('Perhatikan bahwa ukuran waktunya tidak ada di tabel. Perapian dua jam bisa tetap di kolom tengah kalau tiketnya masih selesai sesuai janji. Sebaliknya, perubahan lima menit pada aturan pembulatan harga wajib dibicarakan karena pembeli akan melihat angka yang berbeda. Yang dinilai adalah siapa yang terkena, dan apakah mereka akan terkejut.') },
      { id: 'harga', title: 'Ongkos dari meminta izin untuk segalanya', body:
        receipt('Satu perapian lima menit yang diajukan', 'Biayanya tersebar, sehingga tidak ada yang merasa menanggung.', 'lebih mahal daripada pekerjaannya',
          ['Menulis penjelasannya', 'lebih lama dari mengerjakannya'],
          ['Menunggu jawaban', 'konteks di kepala hilang'],
          ['Atasan menilai', 'hal yang tidak ia kenal'],
          ['Ditolak karena terdengar tidak perlu', 'kode tetap membingungkan'],
          ['Lain kali tidak usah repot', 'tidak ada yang merapikan lagi']) +
        p('Baris terakhir adalah kerugian yang sebenarnya. Kode tumbuh kusut pelan-pelan karena setiap orang melewatkan perapian kecil. Lalu suatu hari dibutuhkan proyek besar, yang harus disetujui dengan susah payah.') +
        p('Ada pula akibat pada penilaianmu sendiri. Orang yang selalu meminta izin tidak pernah berlatih menimbang mana yang aman. Ketika suatu hari harus memutuskan sendiri saat gangguan malam hari, kebiasaan menimbang itu belum terbentuk.') },
      { id: 'aman', title: 'Mengerjakannya tanpa membuat orang kaget', body:
        p('Tidak perlu izin bukan berarti tidak perlu terlihat. Beberapa kebiasaan yang menjaga kepercayaan:') +
        ul('Pisahkan perapian dari perubahan perilaku, minimal dalam commit berbeda, supaya pemeriksa bisa membacanya dengan mudah.',
          'Pastikan ada tes yang menjaga hasilnya. Kalau tidak ada, tulis satu untuk bagian yang kamu sentuh, atau jangan disentuh.',
          'Batasi ukurannya. Kalau perapiannya mulai lebih besar daripada tiketnya, berhenti dan catat sisanya.',
          'Sebutkan dalam satu kalimat di keterangan perubahan: “sekalian memecah fungsi hitung diskon, perilaku tetap”.') +
        p('Batas ukuran paling sering dilanggar dengan niat baik. Kamu membetulkan satu nama, lalu satu berkas, lalu sepuluh berkas, dan tiba-tiba tiket sehari menjadi empat hari. Pada titik itu kamu sudah menggeser janji kepada orang lain, dan garisnya sudah terlewati.') +
        p('Kalau atasanmu termasuk yang mudah khawatir, sepakati aturannya sekali di depan: “Perapian kecil di dalam tiket kukerjakan langsung dan kutulis di keterangannya. Yang lebih dari setengah hari kutanyakan dulu.” Satu percakapan menggantikan puluhan permintaan izin, dan ia tahu batas yang akan kamu jaga.') },
      { id: 'benar', title: 'Kapan persetujuan memang wajar', body:
        p('Sebagian tempat punya alasan kuat untuk mengawasi setiap perubahan: perangkat medis, sistem perbankan inti, atau aplikasi yang sedang dibekukan menjelang hari besar. Di sana, aturan mencatat dan menyetujui melindungi orang, dan mengikutinya adalah bagian dari pekerjaan.',
          'Begitu pula ketika kamu baru bergabung dan belum tahu apa yang rapuh. Bertanya di pekan-pekan pertama adalah cara belajar yang baik. Seiring waktu, kurangi sendiri. Tanda bahwa kamu sudah mengenal dapurnya adalah ketika kamu tahu mana yang tinggal dilap dan mana yang harus dibicarakan, tanpa perlu menanyakan keduanya.') +
        p('Rekan yang lebih lama di sana biasanya senang menunjukkan perbedaannya.') },
    ],
  },
  {
    no: 35, kind: 'Praktik', slug: 'w33-35-mengisi-lembar-lima-baris',
    title: 'Mengisi Lembar Lima Baris, dari Kosong sampai Siap Dibawa',
    excerpt: 'Satu masalah di aplikasi arisan diisi baris demi baris, dengan versi pertama yang lemah dan versi perbaikannya. Lengkap dengan templat dan uji baca.',
    tags: ['Utang teknis', 'Latihan'],
    lead: 'Lembar lima baris mudah disalin dan mudah diisi dengan buruk. Bagian yang berguna ada pada perbaikan dari isian pertama ke isian kedua.',
    sections: [
      { id: 'templat', title: 'Salin templatnya', body:
        quote('1. Yang dialami orang hari ini: ...', '2. Seberapa sering, dan sumbernya: ...', '3. Kalau ditunda: ...', '4. Pilihan dan biayanya (termasuk membiarkan): ...', '5. Saranku: ...') +
        p('Kita isi untuk sebuah aplikasi arisan warga. Masalah menurut kodenya: “status pembayaran dihitung ulang di setiap layar dengan rumus berbeda.” Kalimat itu tidak masuk ke lembar mana pun, tetapi simpan dulu karena dari sana pencariannya dimulai.',
          'Sediakan sekitar satu jam, dan izinkan isian pertamamu jelek. Isian yang jelek memberi tahu apa yang perlu dicari.') +
        p('Rapikan belakangan, sesudah isinya benar.') },
      { id: 'satu-dua', title: 'Baris 1 dan 2: kejadian dan ukurannya', body:
        vs('Baris 1', 'Isian pertama', 'Setelah diperbaiki',
          ['Status pembayaran tidak konsisten', 'Warga yang sudah membayar masih ditagih bendahara']) +
        p('Isian pertama berbicara tentang data. Untuk memperbaikinya, bayangkan layar itu sedang dibaca seseorang, lalu tanyakan apa yang ia lakukan sesudahnya. Bendahara membaca “belum lunas”, lalu mengetuk pintu tetangga yang sudah membayar. Di situlah kejadiannya.',
          'Baris kedua, isian pertama: “sering”. Perbaikannya butuh satu percakapan dengan bendahara dan satu pencarian di data: “Lima warga pada putaran terakhir, dari empat puluh peserta. Sumber: buku bendahara, cocok dengan data.” Kalau sumbernya hanya ingatan, tulis “menurut ingatan bendahara”. Pembaca berhak tahu seberapa keras angka itu. Seluruh angka di sini contoh.') +
        p('Godaan di baris kedua adalah berhenti pada angka pertama yang ditemukan. Bukalah juga putaran sebelumnya. Kalau dulu hanya satu warga dan sekarang lima, ada sesuatu yang berubah, mungkin jumlah peserta atau cara membayarnya. Kalau jumlahnya selalu lima, masalahnya stabil. Kedua keadaan itu akan mengisi baris ketiga dengan cara yang berbeda.') },
      { id: 'tiga', title: 'Baris 3: akibat penundaan', body:
        p('Isian pertama hampir selalu berbunyi “makin parah”. Coba uraikan dengan tiga pertanyaan kecil: apa yang tetap terjadi, apa yang akan bertambah, dan adakah tanggal yang mengubah keadaan?') +
        anatomy('Baris 3 yang sudah jadi', 'Yang belum pasti dibiarkan terlihat belum pasti.',
          ['Bendahara terus mencocokkan dengan buku sebelum menagih.', 'Yang tetap terjadi, setiap putaran.'],
          ['Dua RT lain akan bergabung bulan Maret.', 'Tanggal yang mengubah ukurannya.'],
          ['Kami perkirakan salah tagih ikut bertambah.', 'Dugaan, dan ditulis sebagai dugaan.']) +
        p('Kalau ketiga pertanyaan menghasilkan “sama saja seperti sekarang”, tulis begitu. Lembar dengan baris ketiga yang jujur dan lemah masih bisa disetujui karena alasan lain. Lembar dengan baris ketiga yang dibesar-besarkan hanya bisa berhasil sekali.') },
      { id: 'empat-lima', title: 'Baris 4 dan 5: pilihan dan saran', body:
        table(['Pilihan', 'Biaya', 'Hasil'],
          ['Biarkan', '0 hari', 'Bendahara tetap mencocokkan manual'],
          ['Samakan rumus di layar tagihan', '2 hari', 'Salah tagih berhenti, layar riwayat masih bisa berbeda'],
          ['Satukan hitungan di semua layar', '7–9 hari', 'Semua layar sama, pengingat otomatis mundur dua pekan']) +
        p('Isian pertama untuk baris kelima sering terlalu hati-hati: “Tergantung kebutuhan.” Itu mengembalikan pekerjaan kepada pembaca. Perbaikannya: “Saranku samakan rumus di layar tagihan, selesai sebelum RT baru bergabung. Sisanya kita lihat setelah satu putaran.” Ada pilihan, alasan, dan waktu untuk meninjau.') +
        p('Baca ulang kolom hasil dan pastikan setiap baris masih berbicara tentang orang. “Hitungan terpusat” mungkin membuatmu senang, tetapi bendahara baru mengangguk ketika membaca “semua layar menunjukkan status yang sama”. Istilah paling sering menyelinap kembali di baris keempat, karena di sinilah kamu mulai membicarakan solusinya.') },
      { id: 'uji', title: 'Uji baca kepada satu orang', body:
        p('Pilih orang di luar tim teknis. Bacakan sekali dengan kecepatan biasa, lalu minta ia bercerita ulang.') +
        chat('Uji baca yang lolos dengan catatan', 'Bagian yang meleset menunjukkan kalimat yang perlu diperbaiki.',
          { who: 'Kamu', text: 'Menurutmu, aku minta apa dan kenapa?', me: true },
          { who: 'Tetangga', text: 'Orang yang sudah bayar masih ditagih. Kamu mau dua hari buat beresin, sebelum RT lain masuk.' },
          { who: 'Kamu', text: 'Betul. Ada yang membingungkan?', me: true },
          { who: 'Tetangga', text: '“Layar riwayat bisa berbeda” itu maksudnya apa?' }) +
        p('Dua kalimatnya memuat kejadian, biaya, dan alasan waktu. Itu lolos. Pertanyaannya menunjuk satu bagian yang masih memakai bahasamu. Ganti menjadi “kalau dibuka di halaman riwayat, statusnya kadang masih tertulis belum lunas”.') +
        p('Ulangi dengan orang kedua kalau perbaikannya besar.') },
      { id: 'bawa', title: 'Bawa, putuskan, simpan', body:
        p('Kirim lembarnya sehari sebelum dibahas supaya orang sempat membacanya tanpa terburu-buru. Saat dibahas, mulai dari baris ketiga kalau waktunya sempit. Sesudahnya tulis keputusan dan tanggal peninjauan di bagian bawah, lalu simpan bersama lembar lain.') +
        checks('Siap dibawa kalau',
          'Baris 1 menyebut orang dan kejadian.',
          'Baris 2 menyebut angka, rentang, dan sumber.',
          'Baris 3 bebas istilah teknis.',
          'Baris 4 memuat pilihan membiarkan.',
          'Baris 5 memilih satu.',
          'Satu orang di luar tim bisa menceritakannya ulang.') },
    ],
  },
  {
    no: 36, kind: 'Refleksi', slug: 'w33-36-alasan-yang-akhirnya-berhasil',
    title: 'Apa yang Akhirnya Membuat Mereka Berkata Ya?',
    excerpt: 'Kalau pernah mendapat waktu untuk membenahi kode lama, ada sesuatu yang membuatnya berhasil. Kalau jawabannya masih tidak, ada yang bisa dibaca dari sana.',
    tags: ['Refleksi', 'Utang teknis'],
    lead: 'Keberhasilan jarang diperiksa. Kita senang, lalu langsung bekerja, dan lupa mencatat kalimat mana yang sebenarnya membuka pintunya.',
    sections: [
      { id: 'putar', title: 'Putar ulang persetujuannya', body:
        p('Pilih satu waktu ketika permintaanmu membenahi kode disetujui. Kalau belum pernah, pilih permintaan serupa di bidang lain: mengganti alat, mengubah prosedur, atau memperbaiki ruangan. Tulis tiga hal: apa yang kamu katakan, apa yang terjadi sepekan sebelumnya, dan siapa yang ikut bicara.',
          'Pertanyaan kedua sengaja ada di sana. Orang cenderung mengingat kata-katanya sendiri sebagai penyebab, padahal kejadian di sekitarnya mungkin lebih berperan.') +
        p('Kalau ingatanmu kabur, buka percakapan dari masa itu. Pesan yang kamu kirim sendiri sering lebih pendek daripada yang kamu ingat, dan balasannya kadang memuat alasan yang waktu itu kamu lewatkan karena terlalu gembira membaca kata “boleh”.') },
      { id: 'pintu', title: 'Pintu mana yang terbuka?', body:
        hub('Yang sering membuat jawaban berubah', 'Cocokkan dengan ceritamu. Biasanya ada dua yang bekerja bersama.', 'Jawaban ya', 'untuk membenahi kode',
          ['Satu angka', 'Orang akhirnya melihat ukurannya'], ['Satu kejadian', 'Sesuatu baru saja rusak di depan mata'], ['Satu suara lain', 'Bagian lain ikut mengeluhkan'], ['Waktu yang pas', 'Ada jeda di antara dua rilis'], ['Ukuran kecil', 'Permintaannya ringan untuk dicoba'], ['Riwayat baik', 'Permintaan sebelumnya terbukti berguna']) +
        p('Kalau pintumu adalah kejadian yang baru saja rusak, perhatikan baik-baik. Itu berarti persetujuan datang setelah kerugian. Berguna, dan mahal. Tanyakan apa yang sudah kamu ketahui sebelum kejadian itu, dan kenapa pengetahuan itu tidak sampai.') },
      { id: 'ulang', title: 'Bisakah diulang tanpa menunggu musibah?', body:
        table(['Kalau yang berhasil adalah', 'Cara menyiapkannya lebih awal'],
          ['Angka', 'Mulai mencatat sekarang, walaupun hanya di kertas'],
          ['Kejadian', 'Kumpulkan kejadian kecil sebelum yang besar datang'],
          ['Suara bagian lain', 'Kunjungi mereka, dan ajak saat pembahasan'],
          ['Waktu', 'Tanyakan kapan jadwal longgar, ajukan sebelum itu'],
          ['Ukuran kecil', 'Potong permintaan berikutnya sampai terasa ringan'],
          ['Riwayat baik', 'Laporkan hasil pembenahan lama dengan jujur']) +
        p('Baris terakhir sering terlewat. Setelah pembenahan selesai, apakah kamu pernah kembali melapor bahwa masalahnya berhenti? Kalau belum, permintaan berikutnya dimulai lagi dari nol, padahal kamu punya bukti.') +
        p('Pilih satu baris saja untuk dikerjakan. Yang paling mudah disiapkan biasanya angka: sebuah catatan berisi tanggal dan satu kalimat kejadian, diisi setiap kali ada keluhan. Setelah dua bulan, kamu memiliki sesuatu yang tidak bisa dibuat semalam sebelum rapat, sepandai apa pun kamu menulis.') },
      { id: 'tidak', title: 'Kalau jawabannya masih “tidak”', body:
        p('Bacalah penolakan itu dengan teliti. “Tidak” jarang hanya punya satu makna.') +
        ul(b('“Nanti setelah rilis.”') + ' Mungkin benar. Tanyakan tanggalnya, lalu tulis. Bila tanggalnya lewat tiga kali, itu jawaban yang sesungguhnya.',
          b('“Memangnya kenapa?”') + ' Akibatnya belum sampai. Ini kabar baik, karena masih bisa diperbaiki dari pihakmu.',
          b('“Kemahalan.”') + ' Masalahnya diterima, ukurannya yang ditolak. Bawa versi yang lebih kecil.',
          b('Diam, lalu pindah topik.') + ' Mungkin orangnya tidak punya wewenang. Cari tahu siapa yang memutuskan.') +
        p('Ada juga penolakan yang tepat. Barangkali perusahaannya sedang bertahan hidup, dan kode yang rapi tidak akan menolong kalau pelanggannya habis. Mampukah kamu melihat keadaan dari sana, walaupun sebentar?') +
        p('Setelah membaca penolakan itu, periksa juga dirimu. Apakah kamu mengajukan hal yang sama dengan kalimat yang sama setiap kali? Permintaan yang diulang tanpa bahan baru lama-lama menjadi bunyi latar. Tunggu sampai ada kejadian, angka, atau rencana yang berbeda, lalu datang lagi dengan menyebutkan apa yang berubah sejak percakapan terakhir.') },
      { id: 'sesudah', title: 'Apa yang terjadi setelah disetujui?', body:
        p('Pertanyaan ini menguji separuh cerita yang jarang dibahas. Apakah pekerjaannya selesai sesuai taksiran? Apakah masalah yang kamu janjikan berhenti memang berhenti? Apakah ada yang memburuk?') +
        story('Lingkaran yang perlu ditutup', 'Tanpa langkah terakhir, persetujuan pertama tidak membantu yang kedua.',
          { at: 'Diajukan', title: 'Kamu menjanjikan hasil', text: '“Tagihan ganda akan berhenti.”' },
          { at: 'Dikerjakan', title: 'Kenyataan ikut bicara', text: 'Mungkin molor dua hari, mungkin ada bagian yang ditinggalkan.' },
          { at: 'Sebulan', title: 'Diperiksa lagi', text: 'Hitung ulang dengan cara yang sama seperti waktu mengajukan.', tag: 'sering dilewati' },
          { at: 'Dilaporkan', title: 'Hasilnya disampaikan', text: 'Termasuk kalau hasilnya hanya sebagian.', mood: 'up' }) +
        p('Kalau hasilnya tidak sebagus janji, laporkan juga. Orang yang menerima kabar kurang baik darimu tepat waktu akan lebih percaya pada kabar baikmu.') },
      { id: 'langkah', title: 'Satu langkah', body:
        p('Kirim satu pesan kepada orang yang pernah menyetujui pembenahanmu: “Waktu itu, apa yang membuat Bapak atau Ibu setuju?” Jawabannya sering berbeda dari dugaanmu, dan jauh lebih berharga. Kalau belum pernah ada yang setuju, kirim versi satunya kepada orang yang menolak: “Apa yang perlu ada supaya jawabannya bisa berubah?” Catat kata-katanya persis. Itulah baris pertama dari permintaanmu berikutnya.') +
        p('Beri tahu mereka bahwa kamu bertanya untuk belajar. Orang lebih terbuka ketika tidak merasa sedang ditagih, dan jawaban yang santai sering lebih jujur daripada alasan resmi yang dulu diucapkan di rapat.') },
    ],
  },
];
