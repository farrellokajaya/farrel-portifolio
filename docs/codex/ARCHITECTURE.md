# Arsitektur dan hubungan file

Baseline dibaca pada 21 Oktober 2026, commit `694d004e5ea23bf796e489d5dac2e217b72aa48a`.

## Stack yang dibuktikan package.json

| Komponen | Deklarasi versi |
|---|---|
| Next.js / eslint-config-next | 16.2.10 |
| React / React DOM | 19.2.4 |
| TypeScript | ^5 |
| Tailwind CSS / @tailwindcss/postcss | ^4 |
| next-themes | ^0.4.6 |
| lucide-react | ^1.23.0 |
| react-icons | ^5.7.0 |
| ESLint | ^9 |

Rentang versi adalah deklarasi, bukan kepastian versi terpasang. Gunakan package-lock.json dan npm ci untuk instalasi reproducible. Nama package adalah farrel-portfolio, sedangkan nama repository farrel-portofolio; perbedaan ejaan ini sudah ada.

## Peta folder

| Lokasi | Tanggung jawab |
|---|---|
| src/app/layout.tsx | HTML lang=en, metadata dasar, ThemeProvider, Navbar, Footer, BackToTop |
| src/app/page.tsx | Menyusun delapan section homepage |
| src/app/globals.css | Token light/dark, mapping Tailwind, base style, reduced motion |
| src/components/home | Section konten; section-layout dan content-row sebagai pola reusable |
| src/components/layout | Navigasi desktop/mobile, container, footer |
| src/components/providers | Pembungkus next-themes |
| src/components/ui | Tombol tema, back-to-top, helper style link |
| src/data | Data profil, konfigurasi, navigasi, pengalaman, pendidikan, project, skills, training |
| src/hooks/use-active-section.ts | Sinkronisasi section aktif dengan scroll, resize, hash, history |
| src/lib/section-navigation.ts | Helper perilaku klik section yang sama |
| public/documents | PDF CV yang dilayani melalui /documents/... |
| public/images/profile | Aset profil lokal |
| docs/screenshots | Referensi screenshot yang sudah berada di repository |
| next.config.ts | Redirect URL halaman lama menuju anchor |

## Alur rendering

1. Next.js memuat root layout beserta metadata dan provider tema.
2. Homepage menyusun Hero, About, Education, Projects, Experience, Training, Skills, Contact.
3. Komponen membaca modul src/data yang relevan dan merender konten.
4. Komponen client mengelola interaksi tema, menu mobile, section aktif, dan back-to-top.
5. Klik CV mengambil file publik. Klik email membuka aplikasi email; klik project membuka URL yang disimpan pada data.

Tidak ada alur query database atau penyimpanan formulir. Nama teknologi PostgreSQL dan Prisma di projects.ts menjelaskan CareerFlow sebagai karya yang ditampilkan, bukan dependency aplikasi portofolio.

## Tempat melakukan perubahan

| Keperluan | Mulai dari |
|---|---|
| Identitas, kontak, URL CV, sosial | src/data/site-config.ts |
| Paragraf profil dan hero summary | src/data/profile.ts |
| Entri project atau statusnya | src/data/projects.ts |
| Pengalaman/pendidikan/training/skills | File sesuai nama di src/data |
| Anchor atau urutan menu | src/data/navigation.ts; cocokkan dengan page.tsx dan id section |
| Warna global | src/app/globals.css |
| Metadata SEO | src/app/layout.tsx |
| Menu mobile | src/components/layout/mobile-navigation.tsx |

NEXT_PUBLIC_SITE_URL ada di .env.example sebagai rencana untuk metadata lanjutan. Layout yang dibaca belum menggunakan variabel tersebut. Mengisinya saja tidak otomatis membuat canonical atau sitemap.
