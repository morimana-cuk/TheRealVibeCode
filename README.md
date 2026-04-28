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

## 2. Tutorial Bikin App Menggunakan Prompt `.agents`

Bagian ini mengikuti workflow yang sudah Anda siapkan di folder `.agents`.

Referensi file prompt/workflow:
- `.agents/agents.md`
- `.agents/workflows/startcycle.md`
- `.agents/skills/write_specs.md`
- `.agents/skills/generate_code.md`
- `.agents/skills/audit_code.md`
- `.agents/skills/deploy_app.md`

### 2.1 Isi Prompt/Role yang Digunakan

Di `.agents/agents.md` ada 4 peran:
- `@pm` (Product Manager): menyusun spesifikasi teknis
- `@engineer` (Full-Stack Engineer): generate kode berdasarkan spec
- `@qa` (QA Engineer): audit dan perbaiki issue
- `@devops` (DevOps Master): jalankan app di lokal

Dan di `.agents/workflows/startcycle.md` urutannya:
1. PM jalankan `write_specs.md` dari `<idea>`
2. Tunggu approval user (`Approved`)
3. Engineer jalankan `generate_code.md`
4. QA jalankan `audit_code.md`
5. DevOps jalankan `deploy_app.md`

### 2.2 Cara Menjalankan Pipeline Prompt (Praktik)

1. Siapkan ide aplikasi (contoh: "Buat live chat customer-agent realtime").
2. Jalankan workflow `startcycle`.
3. Biarkan agent `@pm` membuat `production_artifacts/Technical_Specification.md`.
4. Review spec, lalu beri revisi jika perlu.
5. Ketik `Approved` saat spec final.
6. Agent `@engineer` akan generate source code ke folder `app_build/`.
7. Agent `@qa` akan audit code dan memperbaiki bug/ketidaksesuaian.
8. Agent `@devops` akan install dependency dan menjalankan aplikasi lokal.
9. Buka URL lokal yang diberikan pada akhir step DevOps.

### 2.3 Output Artifact dari Prompt

Sesuai aturan skill:
- Spesifikasi teknis: `production_artifacts/Technical_Specification.md`
- Hasil kode mentah: `app_build/`

Catatan: pada repo ini, implementasi aktif yang sedang dipakai ada di `client/` dan `server/`.

## 3. Struktur Folder

```text
tes1/
  .agents/                 # Prompt, roles, workflow, skills
  app_build/               # Output kode dari pipeline agent
  production_artifacts/    # Dokumen spesifikasi
  client/                  # Frontend aktif (React + Vite)
  server/                  # Backend aktif (Express + Socket.IO)
```

## 4. Install Dependency (Project Saat Ini)

Jika ingin menjalankan implementasi yang ada sekarang (`client/` + `server/`):

```bash
cd server
npm install

cd ../client
npm install
```

## 5. Menjalankan Aplikasi (Development)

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

## 6. Cara Penggunaan Dari Awal Sampai Akhir

1. Buka browser ke `http://localhost:5173`.
2. Anda akan melihat halaman storefront + tombol chat di kanan bawah.
3. Klik tombol chat, lalu kirim pesan sebagai **customer**.
4. Klik tombol **Agent Dashboard ->** (pojok kiri atas) untuk masuk ke halaman agent (`/support`).
5. Balas pesan dari dashboard sebagai **agent**.
6. Pindah kembali ke halaman utama (tombol **<- Back to Store**) untuk melihat pesan agent masuk real-time.
7. Ulangi kirim-balas untuk simulasi percakapan dua arah.

## 7. Cara Tes Cepat Real-Time

- Buka 2 tab browser:
- Tab A: `http://localhost:5173` (customer)
- Tab B: `http://localhost:5173/support` (agent)
- Kirim pesan dari salah satu tab, pastikan langsung muncul di tab lain.

## 8. Konfigurasi Port

- Server default: `3001`
- Client (Vite) default: `5173`
- URL socket client: `http://localhost:3001`

Jika port server diubah, update koneksi socket di:
- `client/src/components/ChatWidget.jsx`
- `client/src/components/SupportDashboard.jsx`

## 9. Build Production (Opsional)

```bash
cd D:\kerjaan\belajar\ucgdg2026\tes1\client
npm run build
```

Output build: `client/dist`.

## 10. Troubleshooting

### Port 3001 sudah dipakai

```bash
# PowerShell
$env:PORT=3002
node index.js
```

Lalu ubah URL socket di client ke `http://localhost:3002`.

### Socket gagal konek

Pastikan:
- server sudah berjalan
- URL socket sesuai port server
- `http://localhost:3001` menampilkan `Chat server is running.`
