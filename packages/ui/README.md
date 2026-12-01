# @logos-indonesia/fe-logos

Komponen React 19 dan token CSS untuk Vite dan Next.js. Pilih registry yang memuat versi rilis Anda.

## Instalasi

Untuk npm publik, jalankan `npm install @logos-indonesia/fe-logos`. Untuk GitHub Packages, petakan scope di .npmrc aplikasi, sediakan token dengan izin baca paket melalui environment, kemudian jalankan perintah instalasi yang sama.

```ini
@logos-indonesia:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

## Vite dan Next.js

Impor stylesheet sekali dari main.tsx (Vite) atau app/layout.tsx (Next.js App Router).

```tsx
import "@logos-indonesia/fe-logos/styles.css";
import { Button } from "@logos-indonesia/fe-logos";

export function Simpan() {
  return <Button type="submit">Simpan</Button>;
}
```

Komponen presentasional bisa dirender di Server Component. Letakkan event handler dan adapter router yang menggunakan hooks di Client Component. NavItem dan Sidebar menerima href serta linkComponent opsional. Gunakan next/link secara langsung atau adapter yang memetakan href ke properti to pada React Router.

## Tema

Untuk menggunakan token saja, impor `@logos-indonesia/fe-logos/tokens.css`. Atur variabel pada kontainer produk. Font mengikuti token --logos-font-body dan --logos-font-display.

```css
.portal-institute {
  --logos-color-action-primary: #284fae;
  --logos-color-on-primary: white;
}
```

Gunakan DashboardShell untuk menyusun halaman atau UserDashboard untuk portal siap pakai. Urutkan agenda dan aktivitas sesuai urutan tampilan sebelum memberikannya lewat props. Seluruh tipe props diekspor dari entry utama.
