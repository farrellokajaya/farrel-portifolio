# Instalasi dan konfigurasi Codex

Disiapkan 21 Oktober 2026 berdasarkan dokumentasi resmi OpenAI. Panduan ini memasang CLI sebagai alat pengembangan, bukan dependency runtime website. Instalasi dan login belum dijalankan di komputer pengguna.

## 1. Instal CLI

Buka PowerShell dan jalankan:

```powershell
npm install -g @openai/codex@latest
codex --version
```

Perintah npm tersebut didokumentasikan oleh OpenAI. Jika PowerShell memblokir shim .ps1, gunakan npm.cmd dan codex.cmd atau terminal Command Prompt sesuai kebijakan perangkat. Jika CLI belum ditemukan setelah instalasi, buka terminal baru dan periksa PATH instalasi global npm.

## 2. Siapkan project

Ikuti SETUP.md dan salin paket dokumentasi ke root repository. Masuk ke folder yang memiliki package.json:

```powershell
cd C:\path\ke\farrel-portofolio
git status --short
codex
```

Ganti path contoh dengan lokasi sebenarnya. Pada penggunaan pertama pilih Sign in with ChatGPT atau metode login lain yang tersedia. Ikuti instruksi terminal. Login CLI terpisah dari environment website; jangan menaruh kredensial Codex ke .env.local atau source.

Jika Codex meminta kepercayaan terhadap project, tinjau folder dan file konfigurasi yang dimuat. Project .codex/config.toml hanya dibaca sebagai konfigurasi project tepercaya.

## 3. Konfigurasi dalam paket

File .codex/config.toml berisi:

```toml
approval_policy = "on-request"
sandbox_mode = "workspace-write"
```

Konfigurasi tersebut mengatur izin eksekusi. Ia tidak menjamin setiap edit file akan memunculkan tombol approval. Persetujuan lingkup implementasi diatur melalui AGENTS.md dan percakapan. Untuk audit yang harus benar-benar tanpa penulisan, gunakan sesi read-only melalui pilihan izin yang tersedia di versi CLI kamu; periksa /permissions dan /status.

Paket tidak mengunci model, reasoning, hook, atau integrasi tambahan. Gunakan /model untuk memilih model yang tersedia pada akun. Kebijakan organisasi dan pengaturan CLI dapat membatasi konfigurasi lokal.

## 4. Verifikasi pembacaan instruksi

Di sesi Codex kirim:

```text
Sebutkan file instruksi yang aktif. Baca AGENTS.md dan
 docs/codex/CHECKPOINT.md, lalu jelaskan stack, lokasi data,
mode kerja awal, dan pemeriksaan yang tersedia. Jangan ubah file.
```

Hasil yang diharapkan: mengenali Next.js, konten di src/data, mode GUIDED_CODING, dan npm run check. Jika tidak sesuai, pastikan working directory benar dan periksa AGENTS.override.md atau instruksi global yang dapat memengaruhi sesi. Mulai sesi baru setelah memperbarui AGENTS.md.

## 5. Memilih mode kerja

Untuk guided coding:

```text
Gunakan GUIDED_CODING. Baca docs/codex/GUIDED_CODING.md.
Saya ingin memeriksa konsistensi informasi profil. Berikan satu
langkah kecil beserta alasannya dan tunggu hasil saya.
```

Untuk implementasi oleh Codex:

```text
Gunakan FULL_VIBE_CODING. Baca docs/codex/FULL_VIBE_CODING.md.
Audit aksesibilitas menu mobile dan usulkan perbaikan berdasarkan
temuan. Tampilkan file terdampak dan cara mengujinya. Tunggu
persetujuan saya sebelum implementasi.
```

AGENTS.md dikenali otomatis sebagai instruksi. File .md lainnya dirujuk dari instruksi atau prompt; nama GUIDED_CODING dan FULL_VIBE_CODING bukan fitur CLI bawaan. Tidak ada keharusan membuat file .agent.

## 6. Siklus harian

Mulai dari checkpoint → tentukan satu tujuan → setujui lingkup → kerjakan sesuai mode → verifikasi → review diff → perbarui checkpoint. Commit/push/deploy dilakukan ketika kamu meminta. Gunakan /review untuk meminta review perubahan yang tersedia; periksa /status dan /permissions jika ragu terhadap konfigurasi sesi.

## Rujukan resmi

- [Codex CLI dan login](https://learn.chatgpt.com/docs/codex/cli)
- [Perintah instalasi npm](https://developers.openai.com/cookbook/examples/codex/using_goals_in_codex)
- [AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md)
- [Konfigurasi dasar](https://learn.chatgpt.com/docs/config-file/config-basic)

Tidak perlu mengaktifkan Goals untuk mengikuti panduan ini; rujukan cookbook digunakan untuk memverifikasi perintah instalasi npm.
