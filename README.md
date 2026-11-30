# HSK 3 Study Space

Website belajar Mandarin HSK 3 berbasis HTML, CSS, dan JavaScript. Data kosakata berasal dari file Excel yang kamu unggah. Materi grammar berasal dari HSK3 Grammar Clarity Guide.

## Isi project
- 527 kosakata unik dari gabungan dua sumber.
- Lesson 1 sampai 18 mengikuti pembagian lesson pada daftar gambar.
- Lesson 19 berisi 48 kosakata yang hanya ada di Vocab Growth Tracker.
- 86 pola grammar dari Grammar Clarity Guide.
- Flashcard acak, status New, Learning, Mastered.
- Timer 45 menit, input durasi manual, kuis, kalender, streak, dan grafik.
- Tema light dan dark.
- PWA dan layout responsif.
- Integrasi Supabase siap dikonfigurasi.

## Catatan sumber
Workbook mencatat 479 kosakata pada daftar gambar, 500 kosakata pada tracker, 452 kata yang sama, 27 kata khusus gambar, dan 48 kata khusus tracker. Total gabungan adalah 527 kata unik.

PDF grammar berisi 86 entri. PDF tidak menyediakan pemetaan grammar ke lesson buku. Karena itu aplikasi mengelompokkan urutan grammar ke 18 kelompok aplikasi, sekitar lima entri per kelompok. Pengelompokan tersebut adalah susunan belajar aplikasi, bukan pemetaan resmi dari buku.

Flashcard memakai Hanzi di depan. Bagian belakang menampilkan pinyin, arti, jenis kata, sumber, dan contoh. Workbook kosakata tidak menyediakan contoh kalimat. Untuk menjaga akurasi, contoh kosakata belum dibuat otomatis. Contoh kalimat grammar diambil dari PDF.

## Menjalankan secara lokal
Jangan membuka index.html langsung dari file manager karena aplikasi mengambil data.json dan service worker. Jalankan server lokal dari folder project:

```bash
python -m http.server 8000
```

Buka http://localhost:8000.

## Mengaktifkan Supabase
1. Buat project di https://supabase.com.
2. Buka SQL Editor dan jalankan isi file `supabase-schema.sql`.
3. Buka Project Settings, API. Salin Project URL dan anon public key.
4. Salin `config.js.example` menjadi `config.js`.
5. Isi `url` dan `anonKey` di `config.js`.
6. Di Supabase Authentication, aktifkan Email provider dan Google provider.
7. Atur URL callback Google OAuth sesuai instruksi Supabase dan Google Cloud Console.
8. Deploy folder ini ke layanan static hosting seperti Netlify, Vercel, atau Cloudflare Pages.
9. Tambahkan domain website ke Supabase Authentication URL Configuration.

Jangan masukkan service_role key ke browser. Gunakan anon public key saja. Row Level Security membatasi setiap akun agar hanya dapat membaca dan mengubah progress miliknya sendiri.

## Catatan sinkronisasi
Aplikasi berjalan dalam local preview sebelum Supabase dikonfigurasi. Setelah konfigurasi selesai, login akan mengaktifkan cloud sync. Data lokal dan cloud tidak otomatis digabungkan saat login pertama. Ekspor progress lokal terlebih dahulu jika sudah mengisi data sebelum cloud aktif.

## Batasan versi awal
- Contoh kalimat kosakata tidak tersedia di workbook. Kartu menyediakan kolom untuk menambahkan kalimat, pinyin, dan arti secara manual.
- Grammar dibagi berdasarkan urutan dokumen, bukan pemetaan lesson resmi.
- Audio tidak disertakan sesuai pilihan pengguna.
- Supabase memerlukan project dan OAuth credentials milik pengguna sebelum login cloud aktif.


Contoh kalimat: batch pertama mencakup 27 kosakata Lesson 1. Setiap entri berisi kalimat Mandarin, pinyin kalimat, dan terjemahan bahasa Indonesia. Entri lain dapat ditambahkan melalui tombol Edit contoh pada sisi belakang flashcard.


## Perbaikan versi ini
- Memperbaiki konflik nama variabel Supabase pada JavaScript.
- Menambahkan `config.js` kosong sebagai konfigurasi default agar mode lokal tidak menghasilkan error 404.
- Cloud sync tetap opsional dan baru aktif setelah konfigurasi Supabase diisi.


## HSK 4
HSK 4 tersedia melalui menu HSK 4. Materi kosakata berasal dari workbook HSK4_Kosakata_Per_Lesson.xlsx:
- 20 lesson dengan total 837 entri kosakata.
- 296 kosakata tambahan dari sheet Tidak Ada di Gambar. Dua kosakata muncul pada kedua kelompok, sehingga totalnya 1.133 entri dan 1.123 kosakata unik.
- Setiap lesson dan kosakata tambahan dibagi menjadi tepat 2 part (Part 1 dan Part 2). Kosakata dibagi rata dengan urutan asli dipertahankan. Jika jumlahnya ganjil, Part 1 memiliki satu kata lebih banyak.
- 108 materi grammar dan 108 soal latihan diambil dari HSK4 Grammar Clarity Guide.

Catatan: Workbook kosakata tidak menyediakan contoh kalimat untuk setiap kata. Kolom contoh kalimat, pinyin, dan terjemahan sudah tersedia pada flashcard, tetapi perlu diisi secara bertahap. Kamu dapat memakai tombol Edit contoh.

Grammar dikelompokkan menjadi 20 kelompok belajar secara merata untuk navigasi. Dokumen sumber tidak menetapkan hubungan grammar dengan lesson kosakata tertentu. Setiap materi mempertahankan urutan aslinya dari dokumen.

## Menjalankan
Jalankan index.html dengan Live Server. Pastikan file hsk4-data.json berada di folder yang sama dengan index.html.

Catatan contoh kalimat HSK 4: file workbook hanya menyediakan Hanzi, pinyin, arti, jenis kata, kategori, sumber, dan catatan. Contoh kalimat HSK 4 belum diisi otomatis agar tidak membuat contoh yang tidak akurat. Struktur flashcard sudah menampilkan kolom contoh, pinyin, dan terjemahan serta mendukung pengisian melalui Edit contoh.


## Revisi: contoh kalimat di depan flashcard dan 2 part HSK 4
- Bagian depan flashcard (HSK 3 dan HSK 4) kini menampilkan satu contoh kalimat dalam Hanzi saja, di bawah kosakata utama. Pinyin dan terjemahan hanya muncul di bagian belakang. Jika contoh belum tersedia, bagian depan hanya menampilkan Hanzi tanpa teks placeholder.
- Contoh yang diisi lewat tombol Edit contoh langsung muncul di bagian depan kartu.
- Contoh kalimat HSK 4 belum diisi di workbook, sehingga kartu HSK 4 hanya menampilkan Hanzi sampai contoh ditambahkan.
- Setiap lesson HSK 4 dan kosakata tambahan dibagi menjadi Part 1 dan Part 2 (fungsi hsk4Parts di app.js).
- Cache service worker dinaikkan ke hsk3-hsk4-v4 agar browser memuat versi terbaru.

## Revisi: contoh kalimat HSK 3
- Seluruh 527 contoh kalimat HSK 3 (termasuk 48 kata tambahan Lesson 19 yang sebelumnya kosong) ditulis ulang dengan konteks sehari-hari yang natural: kampus, restoran, supermarket, transportasi, kantor, rumah, perjalanan, dan pertemanan.
- Setiap entri memiliki contoh Hanzi, pinyin lengkap dengan tanda nada, dan terjemahan Indonesia (field example, examplePinyin, exampleMeaning).
- Sandhi nada 不/一, nada netral, erhua, dan kata polifon (得 děi/dé/de, 还 hái/huán, 长 cháng/zhǎng, 只 zhǐ/zhī) sudah diperiksa.
- Catatan: contoh yang pernah Anda ubah lewat tombol Edit contoh tersimpan terpisah dan tetap menimpa data bawaan.
- Cache service worker dinaikkan ke hsk3-hsk4-v5.

## Revisi: contoh kalimat HSK 4
- Seluruh 1.133 kosakata HSK 4 (837 kata dalam lesson dan 296 kata tambahan) kini memiliki contoh kalimat Hanzi, pinyin lengkap dengan tanda nada, dan terjemahan Indonesia (field example, examplePinyin, exampleMeaning di hsk4-data.json).
- Contoh ditulis dalam konteks sehari-hari yang realistis (kampus, kantor, restoran, transportasi, perjalanan, kesehatan, dan lain-lain) pada level HSK 4, dengan variasi struktur dan kolokasi yang lazim. Kata bermakna ganda memakai makna yang sesuai dengan arti pada kartu.
- Bagian depan flashcard HSK 4 menampilkan contoh dalam Hanzi saja; pinyin dan terjemahan tampil di bagian belakang.
- Pinyin diperiksa untuk kata polifon (重 zhòng/chóng, 长 cháng/zhǎng, 得 děi/de/dé, 还 hái/huán, 弹 tán, 系 jì, 睡着 zháo, dan lain-lain), sandhi 不/一, nada netral, erhua, apostrof (Hā'ěrbīn, jiāo'ào), serta huruf kapital nama diri.
- Cache service worker dinaikkan ke hsk3-hsk4-v6.

## Catatan: service worker (v7)
- sw.js kini memakai strategi network-first (cache hanya untuk mode offline), langsung aktif (skipWaiting + clients.claim), dan menghapus cache lama. Ini mencegah browser menampilkan data lama setelah file diganti.
- Jika setelah mengganti file halaman masih menampilkan data lama: buka DevTools > Application > Service Workers > Unregister, lalu Clear site data dan muat ulang (Ctrl+Shift+R).
