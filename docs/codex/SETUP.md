# Instalasi dan menjalankan project

Panduan PowerShell Windows. Perintah dijalankan sendiri di komputer tempat repository akan dikembangkan.

## 1. Prasyarat

Pasang Git serta Node.js/npm. Untuk lingkungan pengembangan, gunakan Node.js 22.x atau 24.x yang kompatibel dengan dependency terkunci. Ini pilihan lingkungan panduan; package.json snapshot tidak menetapkan engines.

```powershell
git --version
node --version
npm --version
```

Jika command tidak ditemukan, selesaikan pemasangan aplikasi terkait dan buka terminal baru.

## 2. Clone dan dependency

```powershell
git clone https://github.com/farrellokajaya/farrel-portofolio.git
cd farrel-portofolio
npm ci
```

Jika sudah clone, masuk ke folder tersebut; tidak perlu clone ulang. npm ci menggunakan package-lock.json dan mengganti folder node_modules. Jika lockfile tidak cocok dengan package.json, periksa perbedaannya; jangan langsung menghapus lockfile atau memakai force.

## 3. Environment

Versi yang diperiksa dapat berjalan tanpa environment wajib. Jika ingin menyiapkan file lokal, salin hanya ketika .env.local belum ada:

```powershell
if (!(Test-Path .env.local)) {
    Copy-Item .env.example .env.local
}
```

Contoh variabel yang sudah ada:

```dotenv
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Pada snapshot, variabel ini belum dikonsumsi untuk metadata. Semua variabel NEXT_PUBLIC_ dapat terekspos ke browser; jangan masukkan rahasia. Periksa aturan .gitignore sebelum commit file environment.

## 4. Database

Tidak perlu memasang SQL Server, PostgreSQL, MongoDB, Prisma, migration, atau seed untuk aplikasi ini. Konten berasal dari src/data. Teknologi database dalam daftar karya tidak menjadi kebutuhan runtime portofolio.

## 5. Development

```powershell
npm run dev
```

Buka http://localhost:3000. Hentikan dengan Ctrl+C. Jika port digunakan proses lain:

```powershell
npm run dev -- --port 3001
```

## 6. Pemeriksaan dan mode production lokal

Hentikan dev server jika ingin menghindari penggunaan resource bersamaan, lalu jalankan:

```powershell
npm run check
```

Perintah ini menjalankan lint, typecheck, dan build secara berurutan. Untuk menjalankan hasil build yang sudah berhasil:

```powershell
npm run start
```

Buka alamat yang tercetak pada terminal. start memerlukan hasil build terlebih dahulu.

## 7. Troubleshooting

| Kondisi | Tindakan |
|---|---|
| npm.ps1 diblokir kebijakan PowerShell | Coba npm.cmd ci atau Command Prompt; ikuti kebijakan perangkat |
| npm ci gagal | Baca error pertama: versi Node, jaringan registry, atau ketidakcocokan lockfile |
| CV tidak terbuka | Periksa public/documents/Farrel-Lokajaya-CV.pdf dan cvUrl |
| Tema atau menu bermasalah | Periksa console browser dan bandingkan kedua tema; gunakan TESTING.md |
| Build gagal | Catat pesan dan file terkait; perbaiki sebabnya tanpa menonaktifkan check |

README menyebut deployment Vercel terhubung ke GitHub. Konfigurasi akun/branch deployment belum diperiksa dari dashboard Vercel. Jangan push perubahan dengan asumsi tidak ada efek deployment.
