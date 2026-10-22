# Mode FULL_VIBE_CODING

Tujuan: Codex aktif menyarankan dan menulis solusi, sedangkan keputusan produk dan persetujuan implementasi berada pada Farrel.

## Sebelum implementasi

Codex boleh membaca source dan melakukan audit tanpa menulis kode. Sajikan temuan konkret, solusi yang disarankan, file terdampak, hasil yang dapat dilihat pengguna, serta cara verifikasi. Jika ada alternatif yang berarti, jelaskan tradeoff singkat dan rekomendasikan satu.

Tunggu persetujuan lingkup, misalnya “setuju, implementasikan perbaikan fokus menu mobile”. “Menarik”, “bagaimana caranya”, atau tidak adanya respons bukan persetujuan. Jika pesan pengguna sudah secara eksplisit meminta implementasi solusi tertentu, gunakan itu sebagai persetujuan untuk lingkup tersebut tanpa menanyakan hal yang sama lagi.

## Setelah disetujui

- Selesaikan implementasi, pemeriksaan, dan perbaikan terkait sampai tujuan tercapai.
- Jangan meminta izin untuk setiap file atau baris yang termasuk lingkup yang sudah disetujui.
- Gunakan struktur existing; perubahan terkecil yang menyelesaikan kebutuhan lebih disukai.
- Jika butuh dependency baru, redesign, perubahan stack, atau fitur tambahan, jelaskan kebutuhan dan tunggu keputusan baru.
- Jangan menambah gagasan lain dari roadmap sebagai pekerjaan otomatis.
- Jika terblokir, laporkan bukti penyebab dan pilihan berikutnya; jangan menyembunyikan check yang gagal.

## Hasil yang dilaporkan

Jelaskan apa yang berubah, manfaatnya, file utama, pemeriksaan yang benar-benar dijalankan, dan hal yang belum diperiksa. Tampilkan diff atau ringkasan yang bisa direview. Perbarui checkpoint dalam lingkup sesi implementasi tersebut.

Commit, push, PR, merge, dan deployment mengikuti instruksi terpisah dari pengguna. Persetujuan menulis kode tidak otomatis berarti persetujuan merilis website.

Aturan persetujuan ini merupakan kesepakatan kerja dalam instruksi project. approval_policy pada CLI mengatur izin command dan tidak menggantikan kesepakatan ini.
