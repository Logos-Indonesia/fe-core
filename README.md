# fe-logos

[![npm](https://img.shields.io/npm/v/@logos-indonesia/fe-logos)](https://www.npmjs.com/package/@logos-indonesia/fe-logos)
[![CI](https://github.com/Logos-Indonesia/fe-core/actions/workflows/ci.yml/badge.svg)](https://github.com/Logos-Indonesia/fe-core/actions/workflows/ci.yml)
[![license](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

Design system React untuk produk Logos. Repo ini berisi library komponen yang dipublikasikan ke npm, dan katalog yang dipakai untuk mengembangkan serta mendemokan komponennya.

## Memakai library

```sh
npm install @logos-indonesia/fe-logos
```

```tsx
import "@logos-indonesia/fe-logos/styles.css";
import { Button } from "@logos-indonesia/fe-logos";

export function Simpan() {
  return <Button type="submit">Simpan</Button>;
}
```

Panduan lengkap (setup, font, routing, referensi komponen, dan tema) ada di **[packages/ui/README.md](packages/ui/README.md)**.

## Struktur repo

| Folder | Isi |
|---|---|
| [packages/ui](packages/ui) | Library `@logos-indonesia/fe-logos` yang dipublikasikan |
| [apps/catalog](apps/catalog) | Katalog komponen (Vite) dan contoh portal di `/contoh/dasbor` |
| [fixtures/next](fixtures/next) | Konsumen Next.js untuk menguji paket hasil `npm pack` |
| [scripts](scripts) | Skrip uji rilis |

## Pengembangan

Butuh Node.js 24 dan pnpm (versinya dikunci lewat `packageManager`, jadi aktifkan dengan `corepack enable`).

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Buka URL Vite untuk katalog, atau `/contoh/dasbor` untuk portal pengguna. Setelah mengubah library, jalankan `pnpm --filter @logos-indonesia/fe-logos build` untuk memperbarui distribusi lokal.

- `pnpm build` memeriksa tipe serta membangun paket dan katalog statis. Bila menghosting katalog, arahkan semua permintaan halaman ke `index.html` agar URL dasbor bisa dibuka langsung.
- `pnpm test:pack` memasang arsip rilis ke workspace uji sementara, membangun katalog Vite dan konsumen Next.js, lalu menguji keduanya di Chromium. Jalankan `pnpm exec playwright install chromium` dulu bila browser belum ada.

CI menjalankan `pnpm build` dan `pnpm test:pack` di setiap pull request dan push ke `main`.

## Rilis

Paket dipublikasikan ke npm publik dengan [provenance](https://docs.npmjs.com/generating-provenance-statements), sehingga siapa pun bisa memasangnya tanpa token.

1. Naikkan `version` di [packages/ui/package.json](packages/ui/package.json) sesuai [semver](https://semver.org/lang/id/), commit, lalu push ke `main`.
2. Jalankan workflow **Rilis fe-logos** secara manual dari tab Actions, pilih `npm`.
3. Buat tag dan GitHub Release untuk versi tersebut, misalnya `v0.1.1`.

Syarat satu kali: organisasi npm `logos-indonesia` sudah ada, dan secret `NPM_TOKEN` (granular token dengan hak tulis ke scope tersebut) tersimpan di repo. Setelah rilis pertama, Anda bisa mengatur *Trusted Publishing* di halaman paket npm untuk workflow ini lalu menghapus `NPM_TOKEN`.

Opsi `github` dan `both` di workflow masih tersedia untuk GitHub Packages. Ingat, paket npm di GitHub Packages tetap butuh token untuk dipasang walaupun publik. Saat memilih `both`, workflow mengirim arsip yang sama ke kedua registry. Jika registry kedua gagal, ulangi hanya untuk registry itu dengan versi dan commit yang sama.

## Lisensi

[MIT](LICENSE) © Logos Indonesia
