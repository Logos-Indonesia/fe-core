# fe-logos

Design system React untuk produk Logos. Library dan katalog dikembangkan bersama dalam workspace pnpm.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Buka URL Vite untuk katalog, atau /contoh/dasbor untuk portal pengguna. Setelah mengubah library, jalankan `pnpm --filter @logos-indonesia/fe-logos build` untuk memperbarui distribusi lokal.

- [Rencana dan kriteria penerimaan](docs/fe-logos.plan.md)
- [Instalasi, API, dan tema](packages/ui/README.md)
- `pnpm build` memeriksa tipe dan membangun paket serta katalog statis. Bila menghosting katalog, arahkan permintaan halaman ke index.html agar URL dasbor dapat dibuka langsung.
- `pnpm test:pack` memasang arsip rilis ke workspace uji sementara, membangun katalog Vite dan konsumen Next.js, lalu menguji kedua aplikasi di Chromium. Jalankan `pnpm exec playwright install chromium` terlebih dahulu bila browser belum tersedia.

## Rilis

Perbarui version pada packages/ui/package.json dan jalankan workflow **Rilis fe-logos** secara manual dari GitHub. Pilih npm, github, atau keduanya. Untuk npm, siapkan secret NPM_TOKEN dengan hak publikasi scope. Untuk GitHub Packages, berikan workflow akses packages:write pada organisasi Logos-Indonesia. Saat memilih keduanya workflow mengirim arsip yang sama. Jika registry kedua gagal, ulangi hanya untuk registry tersebut dengan versi dan commit yang sama.
