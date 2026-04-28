# Live Chat Demo (React + Socket.IO)

Proyek ini adalah demo **live chat** sederhana antara:
- **Customer** (widget chat di halaman storefront)
- **Agent support** (dashboard `/support`)

Komunikasi real-time menggunakan **Socket.IO** dengan arsitektur:
- `client/` = React + Vite
- `server/` = Express + Socket.IO

## 1. Prasyarat

Pastikan sudah terpasang:
- Node.js 18+ (disarankan Node.js 20 LTS)
- npm 9+

Cek versi:

```bash
node -v
npm -v
```

## 2. Struktur Folder

```text
tes1/
  client/   # Frontend React (Vite)
  server/   # Backend Express + Socket.IO
```

## 3. Install Dependency

Jalankan dari root project (`D:\kerjaan\belajar\ucgdg2026\tes1`):

```bash
cd server
npm install

cd ../client
npm install
```

## 4. Menjalankan Aplikasi (Development)

Aplikasi butuh **2 terminal** berjalan bersamaan.

### Terminal 1 - Jalankan Server

```bash
cd D:\kerjaan\belajar\ucgdg2026\tes1\server
node index.js
```

Jika sukses, muncul log:

```text
Server listening on port 3001
```

### Terminal 2 - Jalankan Client

```bash
cd D:\kerjaan\belajar\ucgdg2026\tes1\client
npm run dev
```

Vite biasanya tampil di:
- `http://localhost:5173`

## 5. Cara Penggunaan Dari Awal Sampai Akhir

1. Buka browser ke `http://localhost:5173`.
2. Anda akan melihat halaman storefront + tombol chat di kanan bawah.
3. Klik tombol chat, lalu kirim pesan sebagai **customer**.
4. Klik tombol **Agent Dashboard ->** (pojok kiri atas) untuk masuk ke halaman agent (`/support`).
5. Balas pesan dari dashboard sebagai **agent**.
6. Pindah kembali ke halaman utama (tombol **<- Back to Store**) untuk melihat pesan agent masuk real-time.
7. Ulangi kirim-balas untuk simulasi percakapan dua arah.

## 6. Cara Tes Cepat Real-Time

Untuk verifikasi realtime paling jelas:
- Buka 2 tab browser:
  - Tab A: `http://localhost:5173` (customer)
  - Tab B: `http://localhost:5173/support` (agent)
- Kirim pesan dari salah satu tab, pastikan langsung muncul di tab lain.

## 7. Konfigurasi Port

- Server default: `3001` (dari `server/index.js`)
- Client (Vite) default: `5173`
- URL socket pada client saat ini hardcoded ke:
  - `http://localhost:3001`

Jika port server diubah, update juga koneksi socket di:
- `client/src/components/ChatWidget.jsx`
- `client/src/components/SupportDashboard.jsx`

## 8. Build Production (Opsional)

Build frontend:

```bash
cd D:\kerjaan\belajar\ucgdg2026\tes1\client
npm run build
```

Hasil build ada di folder `client/dist`.

Catatan: backend Express/Socket.IO tetap perlu dijalankan terpisah.

## 9. Troubleshooting

### Port 3001 sudah dipakai
Ganti port server:

```bash
# PowerShell
$env:PORT=3002
node index.js
```

Lalu ubah URL socket di file client ke `http://localhost:3002`.

### CORS / koneksi socket gagal
Pastikan:
- server berjalan dulu
- URL socket di client sesuai port server
- akses dari browser ke `http://localhost:3001` menampilkan `Chat server is running.`

### Pesan tidak muncul
- Pastikan kedua halaman memakai server yang sama (`localhost:3001`)
- Restart server dan client
- Cek error di console browser (DevTools)

---

Jika Anda mau, saya bisa lanjutkan dengan menambahkan script npm root (`npm run dev`) supaya server dan client bisa jalan sekaligus dengan satu command.
