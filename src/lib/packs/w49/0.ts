import { p, ul, ol, b, quote, table, vs, checks, story, chat, iceberg, fig, node, arr, row, quad } from '../../blog-html';
import type { Point } from '../../points';

export const points: Point[] = [
  {
    no: 37, kind: 'Bab', slug: 'w49-prolog-hari-hari-ingin-berhenti',
    title: 'Hari-Hari Ketika Kamu Ingin Berhenti',
    excerpt: 'Dari Minggu malam yang berat sampai pagi yang lebih jernih: mendengarkan rasa ingin berhenti, bercerita kepada satu orang, dan membedakan lelah dari tidak cocok.',
    tags: ['Kelelahan', 'Karier'],
    lead: 'Surat pengunduran diri yang paling sering dibaca orang adalah surat yang tidak pernah dikirim. Mungkin kamu juga punya satu, tersimpan di riwayat pencarian.',
    sections: [
      { id: 'pintu', title: 'Untuk siapa tulisan ini', body:
        p('Tulisan ini untuk kamu yang masih berangkat kerja, masih membalas pesan, dan diam-diam bertanya apakah kamu masih mau melakukannya. Dari luar tidak ada yang tampak rusak. Di dalam, setiap hari terasa seperti naik tangga sambil membawa galon.',
          'Tidak ada ajakan untuk bertahan di sini, dan tidak ada ajakan untuk pergi. Yang ada adalah enam gagasan yang disusun seperti perjalanan, dari malam yang berat ke pagi yang lebih bisa dipakai berpikir. Masing-masing punya artikel lanjutan.',
          'Satu hal lebih dulu. Kalau sekarang kamu merasa tidak aman dengan dirimu sendiri, tutup halaman ini dan hubungi seseorang yang kamu percaya, layanan darurat 119 (ekstensi 8 untuk kesehatan jiwa), atau IGD terdekat. Bacaan ini bisa menunggu sampai kamu ditemani seseorang.') +
        story('Peta perjalanannya', 'Kamu boleh masuk dari titik mana saja.',
          { at: '1', title: 'Malam yang berat', text: 'Rasa yang datang berulang mulai diperhatikan.', mood: 'down' },
          { at: '2', title: 'Semua orang tampak cepat', text: 'Kamu mengejar, dan makin lelah.', mood: 'down' },
          { at: '3', title: 'Dapur dan etalase', text: 'Perbandingannya ternyata timpang.' },
          { at: '4', title: 'Satu orang tahu', text: 'Masalahnya utuh, bebannya berkurang.', tag: 'titik balik', mood: 'up' },
          { at: '5', title: 'Lelah atau tidak cocok', text: 'Dua kolom membantu melihat bedanya.', mood: 'up' },
          { at: '6', title: 'Empat pertanyaan', text: 'Dijawab pagi hari, bersama orang yang kamu percaya.' }) },
      { id: 'malam', title: 'Mulai dari Minggu malam', body:
        p('Pukul delapan. Baju kerja sudah tergantung. Daftar besok berisi satu rapat, dua bug, dan satu tiket yang sudah tiga kali kamu janjikan. Tahun lalu daftar serupa kamu kerjakan sambil bersenandung. Sekarang membayangkannya saja membuat bahumu mengeras.',
          'Kamu mengetik “cara menulis surat”, dan mesin pencari melengkapi sisanya. Ia ingat, karena ini sudah pekan keempat.',
          'Satu malam seperti itu lumrah. Kalau datangnya berulang, ia sedang membawa kabar, dan kabar itu belum tentu berbunyi “berhentilah”. Bisa jadi isinya “aku capek”, “aku takut”, atau “aku sendirian”. Kamu belum perlu menerjemahkannya malam ini. Mengakui bahwa ia ada sudah cukup.',
          'Rasa berat itu juga tidak membuktikan kamu kurang bersyukur. Orang bisa berterima kasih punya pekerjaan dan tetap kewalahan menjalaninya.') },
      { id: 'lomba', title: 'Lalu kepala mencari pelakunya', body:
        p('Penjelasan yang paling cepat datang biasanya menunjuk ke cermin: aku kurang pintar. Rekan yang masuk belakangan sudah memimpin fitur. Kartu tugas orang lain berpindah ke kolom selesai, sedangkan milikmu menempel di tempatnya.',
          'Maka kamu mengejar. Laptop dibuka lagi sesudah makan malam, kursus ditonton dengan kecepatan ganda di bus, Sabtu dipakai membaca kode orang. Beberapa pekan kemudian kamu malah salah membaca nama variabel yang kamu tulis sendiri, dan kesalahan itu masuk ke daftar bukti.',
          'Ada yang ganjil pada lomba ini. Pesertanya tidak pernah diberi tahu bahwa mereka sedang berlomba, dan garis akhirnya bergeser setiap kali kamu mendekat. Tidak heran kalau lelahnya nyata sementara kemenangannya tidak pernah datang. Sebelum menambah kecepatan, tanyakan dulu siapa yang mengajakmu berlari.') },
      { id: 'dapur', title: 'Yang terlihat hanya etalasenya', body:
        p('Suatu siang kamu kebetulan duduk di sebelah rekan yang menurutmu tidak pernah bingung. Layarnya penuh tab. Ada catatan tempel bertuliskan “KENAPA INI JALAN”. Ia menghapus fungsi yang sama tiga kali, menggerutu, pergi membuat teh. Sejam kemudian grup menerima kabar pendek dan semua orang memberi jempol.') +
        iceberg('“Sudah beres ya”', 'Kamu biasanya hanya menerima baris paling atas.', 'Tiga kata di grup kantor',
          'Tebakan yang salah sejak pagi', 'Fungsi yang ditulis lalu dihapus', 'Pertanyaan ke orang di tim lain', 'Teh kedua') +
        p('Dari dirimu sendiri kamu mengenal seluruh isi dapur, lengkap dengan panci gosongnya. Dari orang lain kamu menerima kue yang sudah dihias. Perbandingan seperti itu tidak bisa kamu menangkan.',
          'Mengetahuinya melegakan, dan kelegaan itu mungkin hanya sebagian. Di bawah soal kecepatan sering masih ada lapis lain: tidur yang memendek, akhir pekan yang hilang, dan pertanyaan yang belum berani diucapkan.') },
      { id: 'satu', title: 'Kata “aman” yang akhirnya ditahan', body:
        p('Titik beloknya jarang berupa jawaban. Sering kali ia berupa seseorang yang bertanya di tengah makan siang, dan kamu yang kali ini tidak menjawab dengan kata andalan.') +
        chat('Di antara dua mangkuk soto', 'Contoh percakapan. Tidak ada solusi di dalamnya.',
          { who: 'Senior', text: 'Aman?' },
          { who: 'Kamu', text: 'Sebenarnya nggak. Tiap Minggu malam aku nyari contoh surat pengunduran diri.', me: true },
          { who: 'Senior', text: 'Berat, ya, menyimpannya sendirian.' }) +
        p('Kamu tidak perlu mengumumkan bebanmu ke seluruh kantor. Satu orang cukup untuk memulai, dan ceritanya boleh berantakan. Tiket dan bug masih ada ketika kalian kembali. Yang berubah, sekarang ada orang yang akan bertanya lagi pekan depan.',
          'Kalau kamu yang berada di posisi pendengar, kamu juga tidak perlu punya jawaban. Pertanyaan “sejak kapan?” lebih menolong daripada lima saran yang datang terlalu cepat. Untuk beban yang besar atau lama, tawarkan menemaninya mencari bantuan profesional.') },
      { id: 'kolom', title: 'Dua hal yang berbunyi sama', body:
        p('Setelah tidak sendirian, barulah enak memeriksa isinya. Selama beberapa pekan, catat satu hal yang memberatkan dan satu hal yang masih menyenangkan setiap pulang kerja. Lalu baca, jangan hanya menghitung barisnya.') +
        fig('Dari satu kalimat ke dua arah', 'Keduanya boleh terjadi sekaligus.',
          row(node('Berat karena keadaan', 'Lembur, janji, pesan larut malam'), arr(), node('Mungkin lelah', 'Ubah satu keadaan', true)),
          row(node('Hambar meski sudah istirahat', 'Isi pekerjaannya sendiri'), arr(), node('Mungkin tidak cocok', 'Lihat jalan lain'))) +
        p('Mengubah keadaan ada ongkosnya. Fitur yang kamu lepas akan memuat nama orang lain. Atasan mungkin bertanya apakah kamu masih sanggup. Cuti dua hari menolong tubuh, tetapi tumpukan yang sama akan menunggu kalau tidak ada yang ikut berubah.',
          'Kalau yang memberatkan adalah perlakuan buruk atau rasa tidak aman, kamu tidak perlu menyelesaikan catatan apa pun sebelum mencari pertolongan.') },
      { id: 'tengah', title: 'Ruang tengah yang jarang diceritakan', body:
        p('Cerita tentang berhenti biasanya sampai kepadamu dalam bentuk yang sudah selesai. Ada yang pergi lalu bahagia. Ada yang bertahan lalu naik jabatan. Hampir tidak ada yang bercerita tentang bulan-bulan di antaranya, ketika seseorang bangun pada hari Selasa, belum tahu mau ke mana, dan tetap harus menyikat gigi.',
          'Mungkin kamu sedang di sana. Belum pergi, belum juga yakin untuk tinggal. Keadaan itu tidak nyaman, tetapi bukan tanda kamu gagal mengambil sikap. Kamu sedang mengumpulkan keterangan yang tidak bisa didapat dalam semalam.',
          'Yang membuat ruang tengah lebih tertahankan adalah batas yang kamu pasang sendiri. “Aku akan memperhatikan ini sampai akhir bulan depan, lalu duduk lagi dengan orang yang tahu.” Dengan kalimat seperti itu, kamu tidak perlu menjawab pertanyaan besarnya setiap malam. Kamu hanya perlu menjalani hari ini, dan mencatat satu baris sebelum tidur.') },
      { id: 'pagi', title: 'Sampai di pagi yang lebih jernih', body:
        p('Perjalanan ini berakhir di empat pertanyaan yang dijawab pada pagi hari, setelah cukup tidur:') +
        ol('Apa yang paling berat: pekerjaannya, bebannya, orangnya, atau hal di luar kantor?',
          'Kalau bebannya berkurang separuh, apakah aku masih ingin pergi?',
          'Kapan terakhir kali aku asyik?',
          'Siapa yang sudah tahu?') +
        p('Kalau jawaban terakhir masih kosong, kerjakan itu lebih dulu. Kalau rasa beratnya tidak kunjung reda atau mulai merembet ke makan, tidur, dan hubunganmu, ajak psikolog atau konselor. Kamu tidak harus menunggu sampai parah.') +
        table(['Yang sedang terjadi padamu', 'Mulai dari'],
          ['Minggu sore sudah terasa sesak', '1. Malam yang berat'],
          ['Aku menambah jam dan makin banyak salah', '2. Semua orang tampak cepat'],
          ['Hanya aku yang kelihatannya bingung', '3. Dapur dan etalase'],
          ['Belum ada yang tahu', '4. Satu orang tahu'],
          ['Aku tidak tahu ini capek atau salah tempat', '5. Lelah atau tidak cocok'],
          ['Aku hampir menulis suratnya', '6. Empat pertanyaan']) +
        p('Berhenti boleh. Bertahan boleh. Keduanya lebih jernih kalau diputuskan bersama seseorang, pada jam yang baik. Untuk sekarang, kalau tadi kamu bilang sudah makan padahal belum, mulailah dari situ.') },
    ],
  },
  {
    no: 38, kind: 'Refleksi', slug: 'w49-38-halaman-untuk-malam-yang-berat',
    title: 'Satu Halaman untuk Dibuka pada Malam yang Berat',
    excerpt: 'Ringkasan enam gagasan tentang keinginan berhenti: apa yang dilakukan malam ini, apa yang menunggu pagi, dan kapan sebaiknya langsung mencari bantuan.',
    tags: ['Ringkasan', 'Dukungan'],
    lead: 'Kalau kamu membuka ini larut malam, baca bagian pertama saja. Sisanya ditulis untuk dirimu yang sudah tidur.',
    sections: [
      { id: 'ini', title: 'Untuk malam ini', body:
        checks('Cukup satu atau dua',
          'Makan atau minum sesuatu yang hangat.',
          'Tulis satu kalimat tentang rasanya, dengan tanggal.',
          'Jauhkan laptop kantor dan bisukan grup.',
          'Pilih satu orang untuk dikabari besok.',
          'Jangan memutuskan apa pun soal pekerjaan sebelum pagi.') +
        p(b('Kalau ada pikiran untuk menyakiti diri atau kamu merasa tidak aman, jangan menunggu besok.') + ' Hubungi orang terdekat sekarang, layanan darurat 119 (ekstensi 8 untuk kesehatan jiwa, atau healing119.id), atau datang ke IGD terdekat. Kamu boleh membangunkan orang untuk ini.') },
      { id: 'enam', title: 'Enam gagasan, enam kalimat pengganti', body:
        p('Kepala yang lelah punya kalimat andalan. Ini pasangannya, untuk diucapkan pelan-pelan.') +
        vs('Mengganti kalimat di kepala', 'Yang biasa muncul', 'Yang lebih adil',
          ['“Aku kurang bersyukur.”', '“Aku bersyukur, dan ini berat.”'],
          ['“Semua orang lebih cepat.”', '“Tidak ada yang mengajakku berlomba.”'],
          ['“Hanya aku yang bingung.”', '“Aku cuma melihat kalimat terakhir mereka.”'],
          ['“Aman, kok.”', '“Agak berat. Boleh cerita?”'],
          ['“Berarti aku tidak cocok.”', '“Mungkin lelah, mungkin tidak cocok. Kulihat dulu.”'],
          ['“Harus diputuskan sekarang.”', '“Sabtu pagi, setelah sarapan.”']) },
      { id: 'letak', title: 'Kamu sedang di mana?', body:
        p('Pada siang hari yang lebih tenang, tandai posisimu. Setiap kotak punya pekerjaan yang berbeda.') +
        quad('Dua hal yang perlu dilihat', 'Kotak yang ditandai sebaiknya didahulukan.', ['Sesekali', 'Berulang'], ['Belum ada yang tahu', 'Sudah ada yang tahu'],
          [['Catat', 'Lihat apakah ia datang lagi.'], ['Ceritakan', 'Hubungi satu orang hari ini.'], ['Istirahat', 'Mungkin cukup dengan tidur dan jeda.'], ['Telusuri', 'Pakai dua kolom, ajak tenaga profesional bila tidak reda.']]) +
        p('Perhatikan bahwa kedua sumbunya tidak menanyakan seberapa parah. Kamu tidak perlu mengukur penderitaanmu untuk menentukan langkah.') },
      { id: 'pekan', title: 'Kalau kamu punya sebulan', body:
        story('Urutan yang masuk akal', 'Sesuaikan dengan tenagamu. Boleh melompat, boleh berhenti.',
          { at: 'Pekan 1', title: 'Satu orang tahu', text: '“Aku sedang berat soal kerjaan. Boleh cerita?”', mood: 'up' },
          { at: 'Pekan 1–3', title: 'Dua kolom', text: 'Satu baris berat, satu baris yang masih menyenangkan. Kosong juga boleh.' },
          { at: 'Pekan 3', title: 'Beri tanda', text: 'Pekerjaannya, keadaannya, orangnya, atau di luar kantor.' },
          { at: 'Pekan 4', title: 'Empat pertanyaan', text: 'Dijawab pagi hari, lalu dibicarakan.' },
          { at: 'Setelahnya', title: 'Satu perubahan', text: 'Dengan tanggal untuk memeriksanya lagi.', mood: 'up' }) +
        p('Urutan ini untuk beban yang masih memberi waktu. Kalau kamu diperlakukan buruk atau merasa terancam di tempat kerja, lompati semuanya dan cari bantuan lebih dulu.') },
      { id: 'tiga', title: 'Tiga hal yang mudah tertukar', body:
        table(['Sering dikira', 'Padahal bisa jadi'],
          ['Ingin pergi dari kantor', 'Ingin pergi dari satu keadaan di kantor'],
          ['Istirahatnya kurang lama', 'Tumpukannya tidak ikut berubah'],
          ['Pendengarnya harus paham pekerjaanmu', 'Ia hanya perlu mau duduk sampai ceritamu selesai']) +
        p('Ketiganya layak diperiksa sebelum kamu menulis surat apa pun, sebab masing-masing meminta langkah yang berbeda. Yang pertama meminta percakapan dengan orang yang bisa mengubah keadaan. Yang kedua meminta satu tugas dipindahkan sebelum cuti dimulai. Yang ketiga membuka jauh lebih banyak nama di daftar kontakmu daripada yang kamu kira.',
          'Kadang setelah diperiksa, jawabannya tetap sama: kamu memang ingin pergi. Tidak apa-apa. Sekarang kamu tahu alasannya, dan alasan yang jelas menolongmu memilih tempat berikutnya. Kamu bisa bertanya saat wawancara tentang hal yang dulu membuatmu berat, misalnya bagaimana mereka mengatur giliran jaga atau siapa yang menggantikan ketika seseorang libur.',
          'Kalau jawabannya berubah menjadi ingin tinggal, sebutkan juga syaratnya. Bertahan tanpa ada yang berubah biasanya mengantarmu kembali ke Minggu malam yang sama, dengan kolom pencarian yang masih mengingat kalimatmu.') },
      { id: 'teman', title: 'Kalau halaman ini untuk temanmu', body:
        p('Mungkin kamu membacanya karena seseorang di dekatmu akhir-akhir ini terlalu sering menjawab “aman”.') +
        ul('Tanyakan ketika kalian duduk berdua, lalu tunggu sampai ia selesai.',
          'Tahan sarannya. Mulai dengan “sejak kapan?”.',
          'Tanyakan apakah ia ingin didengar atau dibantu berpikir.',
          'Kabari lagi beberapa hari kemudian, tanpa ia minta.',
          'Kalau bebannya besar atau lama, tawarkan menemaninya ke tenaga profesional.') +
        quote('“Aku nggak punya jawabannya. Tapi aku punya waktu sampai jam sembilan.”') },
      { id: 'tutup', title: 'Yang tidak perlu kamu bawa', body:
        p('Kamu tidak perlu membawa keputusan dari halaman ini. Bertahan dan pergi sama-sama bisa menjadi pilihan yang baik, dan belum tahu juga keadaan yang sah untuk sementara.',
          'Pilih satu langkah sesuai kotakmu tadi, sekecil mengirim pesan enam kata. Kalau malam ini kamu hanya sanggup membaca sampai sini lalu mematikan lampu, itu pun sudah termasuk.',
          'Contoh surat itu masih akan ada besok. Begitu juga orang yang mau mendengarkanmu. Dahulukan yang kedua.') },
    ],
  },
];
