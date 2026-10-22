# Panduan menjaga UI existing

Baseline berasal dari source, bukan redesign baru. Lihat docs/screenshots pada repository sebagai referensi tambahan; screenshot belum dirender ulang saat paket ini disusun.

- Pertahankan halaman tunggal, urutan section, pola daftar project, dan pemisahan data dari tampilan.
- Gunakan token globals.css: background, foreground, muted-foreground, surface, border, accent, focus-ring. Warna latar light putih dan dark hampir hitam; aksen biru. Jangan mengganti palette secara global untuk kebutuhan lokal.
- Gunakan RootContainer, HomeSection, SectionHeading, ContentRow, dan helper link yang tersedia.
- Pertahankan responsive spacing dan tipografi dari section sejenis. Konten panjang harus membungkus tanpa meluber.
- Navigasi desktop dan mobile harus konsisten dengan navigation.ts dan id section. Breakpoint navigasi yang dipakai source adalah xl; jangan menyamakan dengan semua perangkat tablet tanpa memeriksa ukuran aktual.
- Jaga label aksesibel, fokus terlihat, semantik link/button, dan perilaku prefers-reduced-motion.
- Uji focus containment, Escape, penutupan overlay, serta pengembalian fokus pada dialog mobile. Tulis sebagai hasil pemeriksaan, bukan klaim otomatis dari aria-modal.
- Konten UI tetap bahasa Inggris; penjelasan kepada pemilik memakai bahasa Indonesia.
- Jangan mengarang informasi profesional, mengganti CV, atau menambahkan credential link tanpa sumber yang disetujui.

Untuk redesign: jelaskan bagian yang ingin diubah, tujuannya, dan konsekuensinya terlebih dahulu. Tampilkan usulan yang dapat direview dan tunggu persetujuan lingkup sebelum mengimplementasikan.
