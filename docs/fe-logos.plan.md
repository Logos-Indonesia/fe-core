# fe-logos — Design system React untuk produk Logos

Bangun fe-logos langsung di root fe-core sebagai workspace pnpm dengan satu library TypeScript, @logos-indonesia/fe-logos, dan satu aplikasi katalog berbasis Vite. Tim produk bisa mengimpor satu tombol, menyusun halaman dari beberapa komponen, atau memakai template dasbor pengguna yang sudah responsif.

## Identitas visual dan token CSS

- Gunakan branch v2-light dari logos-website sebagai referensi. Itu nama branch yang tersedia untuk referensi light-v2 yang disebutkan. Ikuti tampilan halaman aktualnya, termasuk latar kertas #F8F7F2, teks dan tombol utama #17212B, biru #3763E6 untuk sorotan, serta teal #0E8C7F untuk aksen sekunder.
- Gunakan Fraunces pada judul halaman dan Plus Jakarta Sans pada navigasi, formulir, dan tabel. Katalog memuat kedua font secara lokal. Library menyediakan token keluarga font dan fallback agar aplikasi konsumen dapat mengatur pemuatan font sendiri.
- Susun token dalam tiga tingkat: nilai dasar, peran semantik seperti --logos-color-action-primary, lalu token komponen bila diperlukan. Cakup warna, tipografi, spasi, radius, bayangan, fokus, dan durasi transisi. Tema terang Logos menjadi bawaan. Produk dapat mengganti token pada satu kontainer, dan katalog memperagakan hasilnya secara langsung.
- Kirim CSS siap pakai dengan kelas dan variabel berawalan logos-. Batasi aturan dasar pada komponen library agar impor stylesheet aman untuk aplikasi yang sudah memiliki reset, Tailwind, atau design system lain.

## Komponen dan halaman contoh

| Lapisan atomic design | Isi rilis pertama |
|---|---|
| Atoms | Button, IconButton, Input, Select, Checkbox, Badge, Avatar |
| Molecules | FormField dengan label, bantuan, dan pesan kesalahan; NavItem, ServiceCard, AgendaItem, EmptyState |
| Organisms | Sidebar responsif, DashboardHeader, ServiceGrid, AgendaList, ActivityList |
| Templates | DashboardShell untuk susunan bebas dan UserDashboard untuk portal siap pakai yang menerima profil, navigasi, layanan, agenda, dan aktivitas melalui props |

- Di /, tampilkan indeks yang bisa dicari, fondasi token, contoh hidup setiap komponen publik beserta variasi, state yang relevan, dan cuplikan impor serta JSX yang dapat disalin.
- Di /contoh/dasbor, susun portal dari ekspor publik library. Utamakan agenda terdekat, lalu layanan dan aktivitas terbaru. Gunakan data fiktif berbahasa Indonesia. Sidebar seluler mendukung keyboard dan mengembalikan fokus ke tombol pembukanya.
- Pisahkan data contoh dan navigasi aplikasi dari paket. Produk memasok tujuan tautan atau komponen link miliknya agar sidebar dapat dipakai dengan React Router maupun next/link.

## Kontrak paket dan distribusi

- Ekspor komponen dan tipe props dari @logos-indonesia/fe-logos, stylesheet lengkap dari /styles.css, dan token mandiri dari /tokens.css. Konsumen mengimpor stylesheet sekali di entry Vite atau root layout Next.js.
- Hasilkan modul ESM dan deklarasi TypeScript. Jadikan React dan React DOM 19 sebagai peer dependencies. Pertahankan direktif "use client" pada modul yang memerlukan interaksi agar komponen presentasional dapat dipakai dari Server Components.
- Siapkan alur rilis manual untuk npm dan GitHub Packages dengan scope @logos-indonesia. Bangun dan periksa tarball yang sama untuk kedua tujuan. Sertakan panduan instalasi per registry, quick start Vite dan Next.js, serta contoh override token. Publikasi aktual memerlukan akses ke scope registry tujuan.

## Kriteria penerimaan

- Pasang tarball hasil build ke konsumen uji Vite dan Next.js App Router. Keduanya harus lulus typecheck dan production build, memuat CSS, serta merender dasbor. Verifikasi Server Component dan sidebar interaktif setelah hidrasi.
- Pastikan setiap komponen publik memiliki contoh di katalog. Uji pencarian, salin kode, navigasi ke dasbor, dan override token terisolasi.
- Periksa katalog dan dasbor di 360 px, tablet, dan desktop. Verifikasi label formulir, kontras, fokus keyboard, penutupan sidebar dengan Escape, dan reduced motion.
