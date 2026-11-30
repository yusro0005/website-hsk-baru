# Cara menjalankan HSK 3 & HSK 4 Study Space di VS Code

## Cara 1: Live Server (disarankan)
1. Ekstrak zip, lalu di VS Code pilih **File > Open Folder** dan buka folder `HSK_Study_Space` (folder yang langsung berisi `index.html`).
2. Jika VS Code menawarkan rekomendasi ekstensi, klik **Install** untuk *Live Server*. (Atau cari "Live Server" oleh Ritwick Dey di tab Extensions.)
3. Klik kanan `index.html` > **Open with Live Server**, atau klik **Go Live** di pojok kanan bawah.
4. Halaman terbuka di `http://127.0.0.1:5500/index.html`.

## Cara 2: Tanpa ekstensi (butuh Python)
- Windows: klik dua kali `jalankan-server.bat`.
- Mac/Linux: jalankan `./jalankan-server.sh` di terminal.

## Jangan membuka dengan klik dua kali pada index.html
Data dimuat lewat `fetch`, yang diblokir browser pada alamat `file://`. Selalu jalankan lewat server lokal (cara 1 atau 2).

## Jika yang tampil masih data lama
- Di localhost, service worker dimatikan otomatis dan cache lama dihapus saat halaman dibuka. Cukup tekan **Ctrl+Shift+R** satu kali.
- Cek `hsk4-data.json`: harus berisi teks `本科学的是经济`.

## Isi folder
- `index.html`, `app.js`, `styles.css`: aplikasi
- `data.json`: kosakata HSK 3 (527 kata, semua berisi contoh kalimat)
- `hsk4-data.json`: kosakata HSK 4 (1.133 kata, semua berisi contoh kalimat)
- `config.js`: pengaturan Supabase (opsional untuk login/sync; lihat `config.js.example`)
- `sw.js`, `manifest.json`, `icon.svg`: fitur PWA/offline (aktif hanya saat di-hosting, bukan di localhost)
