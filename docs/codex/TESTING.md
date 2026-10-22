# Pemeriksaan kualitas

## Script baseline

| Command | Yang diperiksa |
|---|---|
| npm run lint | ESLint |
| npm run typecheck | TypeScript tanpa emit |
| npm run build | Build production |
| npm run check | Ketiga pemeriksaan di atas secara berurutan |

Belum ditemukan script unit test atau E2E test di package.json. Jangan menjalankan npm test sebagai langkah wajib atau mengklaim coverage tersedia. Penambahan framework test merupakan keputusan tersendiri.

Perubahan dokumentasi saja: periksa tautan lokal, nama file, contoh command, dan kesesuaian fakta source. Tidak perlu menjalankan build aplikasi untuk membuktikan teks Markdown.

Perubahan source: jalankan check yang relevan selama pengerjaan; jalankan npm run check sebelum menyatakan perubahan siap direview. Jika command gagal karena lingkungan, pisahkan kendala lingkungan dari kegagalan kode dan laporkan hasil yang belum diketahui.

## Checklist perilaku sesuai lingkup

| Area | Skenario | Hasil yang diharapkan |
|---|---|---|
| Homepage | Buka pada 360, 768, 1440 px | Konten terbaca dan tidak meluber horizontal |
| Navigasi | Klik anchor, scroll, back/forward | Section dan penanda aktif sesuai; heading terlihat |
| Menu mobile | Buka, Tab/Shift+Tab, Escape, pilih section, overlay | Fokus terkontrol, menu tertutup sesuai aksi, scroll kembali normal |
| Tema | Toggle, reload, periksa light/dark | Tema terpakai dan kontras tetap terbaca |
| Project | Periksa entri dengan/tanpa liveUrl | Tombol hanya tampil jika URL tersedia |
| CV | Klik Download CV | File PDF dapat diambil dan merupakan versi yang disetujui |
| Kontak | Klik email dan tautan sosial | mailto/URL benar; tidak ada klaim pesan terkirim otomatis |
| Training | Entri dengan/tanpa credentialUrl | Link hanya tersedia bila datanya ada |
| Back-to-top | Scroll melewati 480 px lalu klik | Kontrol muncul dan kembali ke atas |
| Reduced motion | Aktifkan preferensi reduced motion | Gerakan mengikuti preferensi |
| Redirect | Buka /about dan URL lama lain | Browser menuju anchor homepage terkait |

Periksa console browser untuk error dan hydration warning saat area terkait diuji. Link eksternal perlu dicek terpisah; tersimpannya URL tidak menjamin layanan tujuan selalu aktif.

## Catatan hasil

Catat tanggal, commit/branch, command, status, ringkasan error, browser/viewport, serta skenario yang diuji. Gunakan status LULUS, GAGAL, BELUM DIJALANKAN, atau TERBLOKIR. Keberhasilan build tidak membuktikan pengujian keyboard, performa, atau aksesibilitas telah selesai.
