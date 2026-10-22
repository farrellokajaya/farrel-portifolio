# Product Requirements Document — Farrel Portofolio

Versi dokumen: 1.0. Tanggal: 21 Oktober 2026.
Pemilik produk: Farrel Lokajaya.
Baseline source: `main` pada commit `694d004e5ea23bf796e489d5dac2e217b72aa48a`.
Status: dokumentasi baseline dari kode; target pengembangan tetap berupa usulan sampai disetujui pemilik.

## 1. Tujuan produk

Memberikan recruiter, hiring manager, dan calon kolaborator gambaran yang mudah dipindai mengenai profil Farrel, pendidikan, pengalaman, kemampuan, pelatihan, serta contoh aplikasi yang dikembangkan. Pengunjung dapat melihat project, membuka repository atau demo jika tersedia, mengunduh CV, dan menghubungi Farrel.

Keberhasilan produk ditinjau melalui kelengkapan informasi, kejelasan jalur menuju project/CV/kontak, serta kelancaran penggunaan di desktop dan mobile. Belum ada analytics atau data konversi yang dibuktikan dalam source; dokumen ini tidak mengklaim angka traffic atau hasil rekrutmen.

## 2. Pengguna dan kebutuhan

| Pengguna | Kebutuhan | Jalur utama |
|---|---|---|
| Recruiter | Memahami profil dan mengunduh CV | Hero → pengalaman/pendidikan → CV |
| Hiring manager | Melihat bukti kemampuan | Projects → GitHub atau live site |
| Kolaborator | Menilai relevansi dan menghubungi | Skills/Projects → Contact |
| Pemilik | Memperbarui konten secara terkontrol | Edit src/data → periksa → rilis |

## 3. Ruang lingkup baseline

Website publik satu halaman dengan urutan aktual: Hero → About → Education → Projects → Experience → Training → Skills → Contact. Navbar dan footer berada di layout utama. Tema mengikuti sistem dan bisa dipilih pengguna.

| ID | Kebutuhan | Bukti implementasi | Kriteria penerimaan |
|---|---|---|---|
| FR-01 | Menampilkan identitas, headline, ringkasan, lokasi, status, dan CTA | hero-section.tsx, profile.ts, site-config.ts | Isi sesuai data; View Projects menuju #projects; CV menuju file yang benar |
| FR-02 | Menampilkan ringkasan profil dan latar belakang | about-section.tsx | Teks terbaca dan konsisten dengan data yang disetujui |
| FR-03 | Menampilkan pendidikan | education-section.tsx, education.ts | Setiap entri data tampil tanpa kehilangan detail |
| FR-04 | Menampilkan project beserta teknologi dan status | projects-section.tsx, projects.ts | Seluruh entri tampil; GitHub/live site hanya muncul jika URL tersedia |
| FR-05 | Menampilkan pengalaman profesional | experience-section.tsx, experience.ts | Peran, periode, dan deskripsi sesuai sumber; tidak mengarang klaim |
| FR-06 | Menampilkan pelatihan dan tautan kredensial opsional | training-section.tsx, training.ts | View credential hanya tampil untuk entri dengan credentialUrl |
| FR-07 | Menampilkan kategori kemampuan | skills-section.tsx, skills.ts | Kelompok dan item mengikuti data |
| FR-08 | Menyediakan kontak langsung dan sosial | contact-section.tsx, site-config.ts | Email menggunakan mailto; tautan sosial sesuai konfigurasi; tidak menyatakan pesan terkirim melalui server |
| FR-09 | Navigasi desktop/mobile dan penanda section aktif | navigation.ts, navbar, use-active-section.ts | Klik anchor dan scroll memilih section yang sesuai; header tidak menutupi judul |
| FR-10 | Mengganti tema | theme-provider.tsx, theme-toggle.tsx | Kedua tema terbaca; pilihan tetap bekerja setelah reload |
| FR-11 | Mengunduh CV dan kembali ke atas | site-config.ts, back-to-top.tsx | PDF tersedia; tombol kembali ke atas muncul setelah scroll sesuai threshold kode |
| FR-12 | Menjaga URL lama | next.config.ts | /about, /projects, /experience, /skills, /contact mengarah ke anchor homepage |

Keberadaan implementasi di atas dikonfirmasi melalui pembacaan source. Keberhasilan perilaku browser dan URL eksternal harus diverifikasi dengan checklist; bukan hasil pengujian runtime dalam penyusunan dokumen ini.

## 4. Data dan batas sistem

Konten dikelola sebagai modul TypeScript di `src/data`. CV dan foto disimpan di `public`. Tidak ada database, login, dashboard admin, API pengiriman pesan, atau integrasi CMS pada baseline. Next.js digunakan sebagai framework aplikasi; ini tidak berarti repository memiliki backend bisnis terpisah.

Project yang ditampilkan pada snapshot: Soundify, Laravel Ecommerce, Expense & Budget Visualizer, YouTube Sentiment Analysis Dashboard, dan CareerFlow. Status CareerFlow dalam source adalah In development; jangan menyamakannya dengan status aplikasi portofolio atau mengubah status tanpa konfirmasi.

## 5. Kualitas yang dipertahankan

- Responsif: target pemeriksaan manual lebar 360, 768, dan 1440 piksel, termasuk teks panjang. Tidak ada overflow horizontal yang menghambat pembacaan.
- Aksesibilitas: struktur heading masuk akal, nama kontrol jelas, fokus terlihat, navigasi keyboard dapat digunakan. Dialog mobile perlu diperiksa untuk focus containment dan pengembalian fokus; kode ARIA saja belum membuktikannya.
- Tema: teks, tombol, border, dan state aktif dapat dibaca pada light/dark.
- Gerakan: hormati prefers-reduced-motion yang sudah ada.
- SEO baseline: judul dan deskripsi tersedia di layout. Canonical, Open Graph, sitemap, robots, dan structured data adalah kandidat lanjutan, bukan fitur selesai.
- Maintainability: satu sumber konten, komponen section terpisah, lint/typecheck/build berjalan.
- Performa: hindari dependency dan client JavaScript yang tidak diperlukan. Belum ada hasil Lighthouse atau target angka yang disetujui.

## 6. Di luar lingkup saat ini

Database/Prisma, autentikasi, dashboard admin, blog, contact form server, pelacakan pengunjung, multi-bahasa, detail project terpisah, redesign menyeluruh, dan migrasi stack. Penambahan salah satu item memerlukan keputusan produk tersendiri.

## 7. Usulan lanjutan

1. Validasi konsistensi profil, CV, dan link LinkedIn: README dan site-config memuat URL LinkedIn yang berbeda. Pemilik menentukan URL yang benar.
2. Uji keyboard dialog mobile; jika ada temuan, perbaiki fokus dengan lingkup yang disetujui.
3. Lengkapi metadata berbasis domain production setelah domain dipastikan.
4. Pertimbangkan case study project jika bukti pekerjaan dan tujuan pengguna tersedia.

Rincian prioritas ada di [ROADMAP.md](ROADMAP.md). Tidak ada tanggal rilis yang dijanjikan.

## 8. Definisi selesai untuk perubahan

Kriteria tugas yang disetujui terpenuhi; diff hanya mencakup lingkup tersebut; pemeriksaan kode yang relevan lolos; perilaku terdampak diperiksa; data tidak direkayasa; checkpoint diperbarui; keterbatasan verifikasi dilaporkan. Deployment merupakan langkah terpisah yang memerlukan instruksi pemilik.
