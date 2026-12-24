// "Tebak Bug": one short snippet, one wrong line. Each puzzle leads to the article that explains it.
// Keep code to 6 lines of 40 characters: it has to fit the console screen on a phone.
export type Bug = { lang: string; symptom: string; code: string[]; bug: number; why: string; slug: string };

export const BUGS: Bug[] = [
  { lang: 'JavaScript', slug: 'promise-all-vs-allsettled', symptom: 'Satu API gagal, semua hasil ikut hilang.',
    code: ['const calls = urls.map(load);', 'const res = await Promise.all(calls);', 'render(res);'], bug: 1,
    why: 'Promise.all langsung gagal begitu satu promise gagal. Promise.allSettled menunggu semuanya.' },
  { lang: 'JavaScript', slug: 'sql-injection-terus-ditulis', symptom: 'Orang asing bisa membaca seluruh tabel.',
    code: ['const id = req.query.id;', 'const sql = "SELECT * FROM users"', '  + " WHERE id = " + id;', 'const rows = await db.query(sql);'], bug: 2,
    why: 'Input pengguna disambung menjadi perintah SQL. Kirim lewat parameter, bukan digabung ke teksnya.' },
  { lang: 'JavaScript', slug: 'debugging-bukan-bakat', symptom: 'Selalu error di putaran terakhir.',
    code: ['let total = 0;', 'for (let i=0; i<=cart.length; i++) {', '  total += cart[i].price;', '}'], bug: 1,
    why: 'Indeks terakhir adalah length - 1. Dengan <=, putaran terakhir membaca item yang tidak ada.' },
  { lang: 'JavaScript', slug: 'md5-plus-salt-tetap-salah', symptom: 'Database bocor, password cepat tertebak.',
    code: ['const salt = randomBytes(16);', 'const hash = md5(salt + password);', 'await saveUser(email, salt, hash);'], bug: 1,
    why: 'MD5 terlalu cepat, penyerang bisa mencoba miliaran tebakan per detik. Pakai hash khusus password seperti Argon2id.' },
  { lang: 'JavaScript', slug: 'jwt-bukan-pengganti-sesi', symptom: 'Siapa pun bisa mengaku jadi admin.',
    code: ['const token = getToken(req);', 'const user = jwt.decode(token);', 'if (user.role === "admin") {', '  showAdminPage();', '}'], bug: 1,
    why: 'decode hanya membaca isi token. Yang memeriksa tanda tangannya adalah verify.' },
  { lang: 'Dockerfile', slug: 'di-laptop-jalan-bukan-alasan', symptom: 'Kemarin jalan, hari ini build-nya gagal.',
    code: ['FROM node:latest', 'WORKDIR /app', 'COPY . .', 'RUN npm ci', 'CMD ["node", "server.js"]'], bug: 0,
    why: 'latest bisa menunjuk versi berbeda setiap hari. Kunci versinya supaya tidak berubah tiba-tiba.' },
  { lang: 'Kotlin', slug: 'globalscope-jalan-pintas-bocor', symptom: 'Layar sudah ditutup, request tetap jalan.',
    code: ['fun load() {', '  GlobalScope.launch {', '    user.value = api.getUser()', '  }', '}'], bug: 1,
    why: 'GlobalScope hidup selama aplikasi hidup. viewModelScope berhenti bersama layarnya.' },
  { lang: 'JavaScript', slug: 'javascript-tidak-boleh-rusak', symptom: 'isObject(null) menjawab true.',
    code: ['function isObject(x) {', '  return typeof x === "object";', '}'], bug: 1,
    why: 'typeof null memang "object" sejak JavaScript lahir. Tambahkan pemeriksaan x !== null.' },
  { lang: 'TypeScript', slug: 'typescript-tidak-memeriksa-data', symptom: 'Tipenya benar, tapi tetap crash.',
    code: ['type User = { name: string };', 'const res = await fetch("/api/me");', 'const me = await res.json() as User;', 'show(me.name.toUpperCase());'], bug: 2,
    why: '"as User" hanya janji ke compiler. Data dari luar harus divalidasi saat program berjalan.' },
  { lang: 'JavaScript', slug: 'xss-masalah-konteks', symptom: 'Komentar bisa menjalankan script.',
    code: ['const text = input.value;', 'const el = document.createElement("p");', 'el.innerHTML = text;', 'list.append(el);'], bug: 2,
    why: 'innerHTML membaca teks sebagai HTML. textContent menampilkannya sebagai teks biasa.' },
  { lang: 'Swift', slug: 'jebakan-nilai-awal-state-swiftui', symptom: 'Data induk berubah, tampilannya tidak.',
    code: ['struct Row: View {', '  @State var name: String', '  var body: some View {', '    Text(name)', '  }', '}'], bug: 1,
    why: 'Nilai awal @State hanya dipakai saat view pertama dibuat. Untuk sekadar menampilkan, cukup let.' },
  { lang: 'JavaScript', slug: 'regex-dibaca-bukan-dihafal', symptom: 'Kode pos "55281abc" tetap lolos.',
    code: ['const kodePos = /[0-9]{5}/;', 'if (kodePos.test(input)) {', '  save(input);', '}'], bug: 0,
    why: 'Polanya hanya mencari lima angka di mana saja. Kunci awal dan akhirnya: /^[0-9]{5}$/.' },
  { lang: 'JavaScript', slug: 'rekursi-dan-call-stack', symptom: 'faktorial(3) berakhir stack overflow.',
    code: ['function faktorial(n) {', '  if (n === 0) return 1;', '  return n * faktorial(n);', '}'], bug: 2,
    why: 'n tidak pernah mengecil, jadi tidak pernah sampai ke 0. Seharusnya faktorial(n - 1).' },
  { lang: 'JavaScript', slug: 'teks-rusak-bukan-sihir', symptom: 'File UTF-8, tapi "é" tampil jadi "Ã©".',
    code: ['const bytes = await file.arrayBuffer();', 'const dec = new TextDecoder("latin1");', 'show(dec.decode(bytes));'], bug: 1,
    why: 'Byte UTF-8 dibaca dengan aturan latin1. Pembaca dan penulis harus memakai encoding yang sama.' }
];

/** Puzzle #1 was published on this day; the reader's own calendar decides which one is today's. */
const START = Date.UTC(2026, 11, 24);
export const dayNumber = (d = new Date()) => Math.max(0, Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - START) / 864e5));

const KEY = 'kl-bugs';
export function solvedBugs(): string[] {
  try { const v = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? v.filter((s) => BUGS.some((b) => b.slug === s)) : []; } catch { return []; }
}
export function markSolved(slug: string): string[] {
  const next = [...new Set([...solvedBugs(), slug])];
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
  return next;
}
