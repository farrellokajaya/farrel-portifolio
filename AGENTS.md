# Farrel Portofolio — instruksi Codex

## Orientasi

Website portofolio pribadi Farrel Lokajaya. Gunakan bahasa Indonesia untuk penjelasan; pertahankan bahasa Inggris pada UI kecuali diminta mengubahnya. Jawab jelas, konkret, bertahap, dan jelaskan alasan perubahan dengan bahasa yang mudah dipahami.

Stack dasar: Next.js App Router, React, TypeScript, Tailwind CSS v4, next-themes, Lucide React, React Icons. Konten ada di `src/data`; tidak ada kebutuhan database, autentikasi, atau backend terpisah pada baseline ini.

Mulai dengan membaca `package.json`, `docs/codex/CHECKPOINT.md`, serta file yang terkait tugas. Untuk keputusan produk baca `docs/codex/PRD.md`; struktur ada di `docs/codex/ARCHITECTURE.md`. Source terbaru menentukan fakta implementasi jika dokumen tertinggal. Laporkan perbedaannya dan perbarui dokumentasi dalam lingkup yang disetujui.

## Cara bekerja

Mode awal: GUIDED_CODING. Baca `docs/codex/GUIDED_CODING.md`.
Jika pengguna memilih FULL_VIBE_CODING, baca `docs/codex/FULL_VIBE_CODING.md`.

- Boleh membaca source dan menganalisis masalah sebelum meminta persetujuan implementasi.
- GUIDED_CODING: berikan satu langkah kecil, lokasi file, penjelasan, dan cara verifikasi; pengguna mengerjakan. Jangan mengedit langsung kecuali pengguna secara eksplisit meminta Codex mengerjakannya.
- FULL_VIBE_CODING: usulkan solusi, file terdampak, hasil yang diharapkan, dan verifikasi. Tunggu persetujuan lingkup sebelum mulai menulis kode. Setelah disetujui, selesaikan implementasi dan perbaikan terkait tanpa meminta persetujuan ulang untuk setiap baris.
- Persetujuan yang sudah diberikan berlaku untuk lingkup tersebut. Perluasan fitur, perombakan desain, penambahan dependency, atau penggantian stack memerlukan keputusan baru.
- Review, audit, dan penjelasan tidak memberi izin mengubah kode. Roadmap juga bukan izin eksekusi.
- Commit, push, pembuatan PR, merge, dan deployment hanya dilakukan jika diminta. Perhatikan bahwa push ke branch production dapat memicu deployment Vercel menurut README.

## Konvensi implementasi

- Pertahankan desain, urutan section, token warna, dan komponen yang ada; baca `docs/codex/UI_GUIDELINES.md` untuk pekerjaan UI.
- Data biografi dan project berada di `src/data`; jangan menduplikasi data ke komponen.
- Jangan mengarang pengalaman, tanggal, pencapaian, status project, tautan, atau kredensial. Minta sumber jika data belum tersedia.
- Ikuti nama file kebab-case dan ekspor komponen PascalCase yang sudah digunakan.
- Gunakan alias `@/`, tipe eksplisit untuk struktur data, dan pola existing sebelum membuat abstraksi baru.
- Gunakan Server Components secara default; tambahkan `use client` hanya untuk state, efek, atau browser API yang diperlukan.
- Pakai token semantik dari `src/app/globals.css`. Pastikan light/dark, keyboard, reduced motion, dan mobile tetap berfungsi.
- Jangan menambah Prisma, database, API kontak, CMS, analytics, atau dependensi baru untuk perubahan konten biasa.
- Gunakan npm dan pertahankan package-lock.json. Jangan mengubah versi dependency sebagai efek samping.
- Jangan membaca atau menampilkan nilai rahasia untuk menjelaskan konfigurasi; gunakan nama variabel dan placeholder. File environment lokal tidak di-commit.
- Jangan menimpa pekerjaan pengguna, melakukan reset destruktif, atau membuang perubahan yang tidak terkait.

## Verifikasi dan pelaporan

Script tersedia: `npm run dev`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm run start`, `npm run check`.
`npm run check` menjalankan lint, typecheck, lalu build. Baseline belum memiliki script unit/E2E test; jangan mengklaim `npm test` tersedia.

Pilih pemeriksaan sesuai perubahan, ikuti `docs/codex/TESTING.md`, lalu laporkan hasil aktual. Jangan menyebut lolos jika belum dijalankan. Akhiri pekerjaan implementasi dengan ringkasan perubahan, alasan, verifikasi, dan bagian yang belum diperiksa. Perbarui CHECKPOINT.md setelah sesi implementasi yang disetujui.

## Code Review Rules

Tandai perubahan yang merusak anchor navigasi, unduhan CV, link kondisional project, tema, akses keyboard, atau kesesuaian data. Jangan menyatakan aksesibilitas atau performa sudah memenuhi standar hanya karena kode memiliki atribut ARIA atau build berhasil.
