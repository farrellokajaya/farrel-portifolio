# Usulan roadmap

Semua item di bawah adalah usulan, belum disetujui untuk implementasi. Prioritas bukan jadwal rilis.

| Tahap | Usulan | Alasan | Syarat selesai |
|---|---|---|---|
| 1 | Pasang dokumentasi dan verifikasi instruksi Codex | Menyamakan konteks kerja | Codex menjelaskan stack dan mode kerja secara tepat |
| 2 | Audit profil, CV, status project, dan tautan | Menjaga informasi profesional akurat | Farrel menyetujui data dan URL yang digunakan |
| 3 | Audit keyboard dan tampilan mobile | Memastikan pengunjung bisa menavigasi | Temuan direproduksi dan perbaikan terverifikasi |
| 4 | Lengkapi metadata SEO | Memperjelas identitas website pada hasil pencarian/share | Domain production disepakati; metadata diperiksa pada output |
| 5 | Pertimbangkan case study project | Menampilkan proses dan kontribusi | Konten serta desain disetujui; manfaat jelas bagi pembaca |

Catatan audit awal dari pembacaan kode:

- URL LinkedIn README dan site-config berbeda; jangan memilih salah satu tanpa validasi pemilik.
- Dialog mobile telah menggunakan dialog native untuk pembatasan fokus dan pengembalian fokus ke tombol pembuka. Pengguna mengonfirmasi resize aman pada 21 Oktober 2026 dan fokus keyboard aman pada 22 Oktober 2026; Codex belum menguji perilaku tersebut di browser. Detail ada di CHECKPOINT.md.
- NEXT_PUBLIC_SITE_URL belum digunakan pada metadata yang diperiksa. Menambah nilai environment saja belum menyelesaikan SEO.

Database, admin panel, contact form, analytics, atau multi-bahasa hanya dipertimbangkan jika kebutuhan baru dinyatakan. Roadmap ini tidak memberikan izin untuk mengimplementasikan semuanya sekaligus.
