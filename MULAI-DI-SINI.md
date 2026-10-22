# Paket dokumentasi Farrel Portofolio

Tanggal: 21 Oktober 2026. Bahasa panduan: Indonesia; konten website mengikuti bahasa Inggris yang sudah digunakan.

Disusun dari pembacaan source repository [farrellokajaya/farrel-portofolio](https://github.com/farrellokajaya/farrel-portofolio), branch `main`, commit `694d004e5ea23bf796e489d5dac2e217b72aa48a`. Ini paket dokumentasi tambahan, bukan salinan aplikasi. Source dan pengaturan GitHub belum diubah oleh pembuatan paket ini.

## Isi dan penempatan

Salin isi folder paket ini ke root repository, sejajar dengan `package.json`. Gabungkan folder `docs` dengan folder yang sudah ada. README aplikasi tetap digunakan.

| File | Kegunaan |
|---|---|
| [AGENTS.md](AGENTS.md) | Instruksi utama yang dikenali Codex |
| [PRD.md](docs/codex/PRD.md) | Kebutuhan produk dan kriteria penerimaan |
| [ARCHITECTURE.md](docs/codex/ARCHITECTURE.md) | Struktur source dan alur rendering |
| [SETUP.md](docs/codex/SETUP.md) | Clone, dependency, environment, dan menjalankan aplikasi |
| [CODEX_SETUP.md](docs/codex/CODEX_SETUP.md) | Instalasi dan penggunaan Codex di Windows |
| [GUIDED_CODING.md](docs/codex/GUIDED_CODING.md) | Belajar sambil mengimplementasikan langkah kecil |
| [FULL_VIBE_CODING.md](docs/codex/FULL_VIBE_CODING.md) | Codex mengimplementasikan lingkup yang kamu setujui |
| [UI_GUIDELINES.md](docs/codex/UI_GUIDELINES.md) | Menjaga tampilan yang sudah ada |
| [TESTING.md](docs/codex/TESTING.md) | Pemeriksaan kode dan perilaku |
| [ROADMAP.md](docs/codex/ROADMAP.md) | Usulan urutan pengembangan |
| [CHECKPOINT.md](docs/codex/CHECKPOINT.md) | Konteks untuk melanjutkan sesi |
| [.codex/config.toml](.codex/config.toml) | Pengaturan izin lokal project |

## Cara memasang paket

1. Jika repository belum ada di komputer, ikuti SETUP.md terlebih dahulu.
2. Dari root repository jalankan `git status --short`. Simpan pekerjaan yang belum selesai dengan cara yang biasa kamu gunakan.
3. Buat branch dokumentasi: `git switch -c docs/add-codex-project-guide`.
4. Salin `AGENTS.md`, `MULAI-DI-SINI.md`, folder `docs/codex`, dan folder `.codex` dari paket ke repository. Jika file bernama sama sudah ada, bandingkan dan gabungkan isinya.
5. Periksa perubahan menggunakan `git diff` dan `git status --short`. File baru terlihat di status; buka isinya untuk review karena `git diff` biasa belum menampilkan file yang belum dilacak.
6. Ikuti CODEX_SETUP.md, kemudian jalankan Codex dari root repository.

Paket ini tidak memasang aplikasi secara otomatis di komputer kamu. Perintah instalasi dijalankan di terminal lokal kamu.

## Prompt awal

```text
Baca AGENTS.md, docs/codex/PRD.md, docs/codex/ARCHITECTURE.md,
dan docs/codex/CHECKPOINT.md. Gunakan mode GUIDED_CODING.
Periksa kecocokannya dengan source saat ini. Jelaskan kondisi project
serta satu langkah kecil yang kamu sarankan. Jangan ubah file dahulu.
```

File Markdown pendukung dibaca melalui arahan AGENTS.md atau prompt. Nama mode tersebut adalah kesepakatan kerja project, bukan slash command bawaan Codex. Tidak diperlukan file `.agent` khusus.
