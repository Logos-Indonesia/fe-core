# @logos-indonesia/fe-logos

[![npm](https://img.shields.io/npm/v/@logos-indonesia/fe-logos)](https://www.npmjs.com/package/@logos-indonesia/fe-logos)
[![license](https://img.shields.io/npm/l/@logos-indonesia/fe-logos)](./LICENSE)

Komponen React 19 dan token CSS untuk membangun antarmuka produk Logos. Berjalan di Vite, Next.js (App Router), dan setup React lain berbasis ESM. Semua tipe props ikut diekspor untuk TypeScript.

- Tanpa dependensi runtime selain `react` dan `react-dom`
- Styling memakai CSS biasa dan CSS custom properties, jadi tidak butuh Tailwind atau CSS-in-JS
- Komponen presentasional aman dirender di React Server Component

## Daftar isi

- [Instalasi](#instalasi)
- [Setup](#setup)
- [Mulai cepat](#mulai-cepat)
- [Routing (Next.js dan React Router)](#routing)
- [Referensi komponen](#referensi-komponen)
- [Tema dan token](#tema-dan-token)
- [Catatan Server Component](#catatan-server-component)

## Instalasi

```sh
npm install @logos-indonesia/fe-logos
# atau
pnpm add @logos-indonesia/fe-logos
# atau
yarn add @logos-indonesia/fe-logos
```

Butuh `react` dan `react-dom` versi 19 sebagai peer dependency.

## Setup

### 1. Impor stylesheet sekali

Impor di entry aplikasi:

- **Vite / CRA:** di `src/main.tsx`
- **Next.js App Router:** di `app/layout.tsx`

```tsx
import "@logos-indonesia/fe-logos/styles.css";
```

`styles.css` sudah memuat token. Kalau Anda hanya butuh variabel CSS-nya (misalnya untuk styling komponen sendiri), impor `@logos-indonesia/fe-logos/tokens.css` saja.

### 2. Muat font (opsional, disarankan)

Paket ini tidak menyertakan file font. Token default mengarah ke **Plus Jakarta Sans** (teks) dan **Fraunces** (judul), dengan fallback ke font sistem.

Dengan Fontsource (Vite):

```sh
npm install @fontsource-variable/plus-jakarta-sans @fontsource-variable/fraunces
```

```tsx
import "@fontsource-variable/plus-jakarta-sans/wght.css";
import "@fontsource-variable/fraunces/wght.css";
```

Dengan `next/font` (Next.js):

```tsx
// app/layout.tsx
import { Plus_Jakarta_Sans, Fraunces } from "next/font/google";
import "@logos-indonesia/fe-logos/styles.css";
import "./globals.css"; // setelah styles.css agar override token berlaku

const body = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-body" });
const display = Fraunces({ subsets: ["latin"], variable: "--font-display" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${body.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```

```css
/* app/globals.css */
:root {
  --logos-font-body: var(--font-body), system-ui, sans-serif;
  --logos-font-display: var(--font-display), Georgia, serif;
}
```

## Mulai cepat

```tsx
import { Button, FormField, Input } from "@logos-indonesia/fe-logos";

export function FormLogin() {
  return (
    <form>
      <FormField id="email" label="Email" hint="Gunakan email kantor">
        <Input type="email" name="email" required />
      </FormField>
      <Button type="submit">Masuk</Button>
    </form>
  );
}
```

Portal pengguna lengkap dalam satu komponen:

```tsx
import { UserDashboard } from "@logos-indonesia/fe-logos";

export default function Page() {
  return (
    <UserDashboard
      brand="Portal Logos"
      items={[
        { label: "Beranda", href: "/", active: true },
        { label: "Layanan", href: "/layanan" },
      ]}
      title="Selamat pagi, Rani"
      subtitle="Berikut ringkasan hari ini"
      profile={{ name: "Rani Putri" }}
      agenda={[
        {
          id: "a1",
          title: "Kelas Desain",
          dateLabel: "Sen, 3 Des 09.00",
          dateTime: "2026-12-03T09:00",
          detail: "Ruang 2A",
        },
      ]}
      services={[
        {
          title: "Konsultasi",
          description: "Jadwalkan sesi dengan mentor.",
          category: "Layanan",
          href: "/layanan/konsultasi",
        },
      ]}
      activities={[{ id: "x1", title: "Mendaftar kelas", detail: "Kemarin" }]}
    />
  );
}
```

Urutkan `agenda` dan `activities` sesuai urutan tampil sebelum dikirim lewat props, karena komponen tidak mengurutkan ulang. Array kosong otomatis menampilkan empty state.

<h2 id="routing">Routing (Next.js dan React Router)</h2>

`NavItem`, `ServiceCard`, `Sidebar`, `DashboardShell`, dan `UserDashboard` menerima prop `linkComponent`. Defaultnya `<a>` biasa. Komponen yang dipasang harus menerima `href`.

**Next.js:**

```tsx
import Link from "next/link";

<UserDashboard linkComponent={Link} {...props} />;
```

**React Router** (pakai `to`, jadi perlu adapter kecil):

```tsx
import { Link } from "react-router";
import type { AnchorHTMLAttributes } from "react";

function RouterLink({ href, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return <Link to={href} {...props} />;
}

<Sidebar brand="Portal" items={items} linkComponent={RouterLink} />;
```

## Referensi komponen

Semua komponen dan tipe props (`ButtonProps`, `SidebarProps`, dan seterusnya) diekspor dari entry utama `@logos-indonesia/fe-logos`.

### Atom

| Komponen | Props utama | Catatan |
|---|---|---|
| `Button` | `variant?: "primary" \| "secondary" \| "quiet" \| "danger"`, `size?: "sm" \| "md" \| "lg"`, `loading?`, `block?`, `leadingIcon?`, `trailingIcon?`, dan semua atribut `<button>` | `type` default `"button"`. `loading` menampilkan spinner, memasang `aria-busy`, dan menonaktifkan tombol |
| `IconButton` | sama seperti `Button`, `aria-label` **wajib** | Untuk tombol berisi ikon saja |
| `Input` | semua atribut `<input>` | |
| `Select` | semua atribut `<select>` | |
| `Checkbox` | semua atribut `<input>` kecuali `type`, `label?` | Dengan `label`, checkbox dibungkus `<label>` yang bisa diklik |
| `PasswordInput` | semua atribut `<input>` kecuali `type`, `showLabel?`, `hideLabel?` | Client component. Tombol tampilkan/sembunyikan dengan `aria-pressed` |
| `OtpInput` | `length?` (6), `value?`, `defaultValue?`, `onChange?`, `onComplete?`, `name?`, `id?`, `disabled?`, `digitLabel?` | Client component. Satu kotak per digit, mendukung tempel, panah, dan backspace. `name` menambah input tersembunyi berisi kode lengkap |
| `Badge` | `children`, `tone?: "neutral" \| "success" \| "info" \| "warning" \| "danger"`, `dot?`, `className?` | |
| `Avatar` | `name: string`, `src?: string`, `size?: "sm" \| "md" \| "lg"` | Tanpa `src`, menampilkan inisial dua kata pertama |
| `Spinner` | `label?`, `size?: "sm" \| "md"` | Dekoratif kecuali diberi `label` |
| `Divider` | `label?` | Dengan `label` (misalnya "atau") tampil sebagai pemisah bertulisan |

### Blok

| Komponen | Props | Catatan |
|---|---|---|
| `FormField` | `id`, `label`, `hint?`, `error?`, `required?`, `labelAction?`, `children` (satu kontrol) | Otomatis memasang `id`, `required`, `aria-describedby`, dan `aria-invalid` ke kontrol anak. `labelAction` tampil di ujung baris label, misalnya tautan "Lupa password?" |
| `NavItem` | `label`, `href`, `active?`, `icon?`, `badge?`, `linkComponent?` | `active` memasang `aria-current="page"`. `icon` dekoratif (sekitar 20px) |
| `Alert` | `tone?: "info" \| "success" \| "warning" \| "danger"`, `title?`, `children?`, `action?`, `announce?` | `announce` memasang `role="alert"` untuk pesan yang muncul setelah aksi |
| `Card` | `title?`, `description?`, `actions?`, `footer?`, `flush?`, `headingLevel?`, `className?`, `children?` | `flush` menghapus padding isi, untuk tabel atau daftar |
| `PageHeader` | `title`, `description?`, `eyebrow?`, `actions?` | Judul halaman aplikasi, lebih ringkas dari `DashboardHeader` |
| `ProfileSummary` | `name`, `detail?`, `src?`, `action?` | Avatar + nama, pas untuk footer sidebar |
| `ServiceCard` | `title`, `description`, `category`, `href`, `linkComponent?` | |
| `AgendaItem` | `title`, `dateLabel`, `dateTime` (ISO), `detail` | |
| `EmptyState` | `title`, `description`, `icon?`, `action?` | Dengan `icon` atau `action`, tampil terpusat dengan garis putus-putus |
| `LiveClock` | `zone?: "WIB" \| "WITA" \| "WIT"` (default `"WITA"`) | Client component, berdetak tiap detik |

### Tata letak dan dasbor

| Komponen | Props | Catatan |
|---|---|---|
| `Sidebar` | `brand` (teks atau elemen logo), `items?` atau `sections?: { label?, items }[]`, `header?`, `footer?`, `navLabel?`, `linkComponent?` | Di layar kecil berubah jadi bar atas dengan tombol **Menu** yang membuka drawer `<dialog>` dari kiri. Drawer memuat header, menu, dan footer yang sama |
| `DashboardShell` | `sidebar: SidebarProps`, `children`, `layout?: "flow" \| "app"`, `topbar?` | `app`: shell setinggi layar, sidebar diam, hanya konten yang di-scroll |
| `DashboardHeader` | `title`, `subtitle?`, `profile: { name, src? }` | |
| `AgendaList` | `agenda: (AgendaItemProps & { id })[]` | |
| `ServiceGrid` | `services: ServiceCardProps[]` | Key memakai `href`, jadi `href` harus unik |
| `ActivityList` | `activities: { id, title, detail }[]` | |
| `UserDashboard` | gabungan props `Sidebar`, `DashboardHeader`, `AgendaList`, `ServiceGrid`, `ActivityList` | Portal siap pakai |

Kalau butuh tata letak sendiri, rakit dari bagian-bagiannya:

```tsx
<DashboardShell sidebar={{ brand: "Portal", items }}>
  <DashboardHeader title="Laporan" profile={{ name: "Rani" }} />
  <section>
    <h2>Agenda</h2>
    <AgendaList agenda={agenda} />
  </section>
</DashboardShell>
```

## Tema dan token

Semua warna, spasi, dan font diatur lewat CSS custom properties berawalan `--logos-`. Timpa di `:root` untuk seluruh aplikasi, atau di kontainer tertentu untuk satu area:

```css
.portal-institusi {
  --logos-color-action-primary: #284fae;
  --logos-color-on-primary: white;
  --logos-radius: 0.25rem;
}
```

| Token | Default | Kegunaan |
|---|---|---|
| `--logos-color-page` | `#f8f7f2` | Latar halaman |
| `--logos-color-surface` | `#fff` | Latar kartu dan panel |
| `--logos-color-text` | `#17212b` | Teks utama |
| `--logos-color-muted` | `#53606b` | Teks sekunder |
| `--logos-color-border` | `#c7cdd1` | Garis tepi |
| `--logos-color-action-primary` | `#17212b` | Tombol primary |
| `--logos-color-on-primary` | `#fff` | Teks di atas warna primary |
| `--logos-color-focus` | `#3763e6` | Outline fokus |
| `--logos-color-info` / `-info-bg` | `#284fae` / `#eaf0ff` | Badge info |
| `--logos-color-success` / `-success-bg` | `#075c53` / `#dff4ee` | Badge sukses |
| `--logos-color-surface-muted` | `#f1f2ee` | Latar hover dan panel redup |
| `--logos-color-border-subtle` | `#e2e5e7` | Pemisah di dalam kartu |
| `--logos-color-warning` / `-warning-bg` | `#8a4b00` / `#fff3dc` | Badge dan alert peringatan |
| `--logos-color-danger` / `-danger-bg` | `#ab3039` / `#fdecec` | Pesan error, tombol `danger` |
| `--logos-font-body` | Plus Jakarta Sans, system-ui | Font teks |
| `--logos-font-display` | Fraunces, Georgia | Font judul |
| `--logos-space-1` … `--logos-space-10` | `0.25rem` … `2.5rem` | Skala spasi |
| `--logos-radius` (`-sm`, `-lg`, `-full`) | `0.65rem` | Sudut membulat |
| `--logos-shadow` (`-sm`, `-lg`) | bayangan lembut | Elevasi kartu, tombol, drawer |
| `--logos-sidebar-width` | `15rem` | Lebar sidebar |
| `--logos-sidebar-bg`, `-border`, `-text`, `-hover-bg`, `-active-bg`, `-active-text`, `-section-text` | turunan token warna | Tema sidebar tanpa mengubah halaman |
| `--logos-content-padding` | `clamp(1rem, 4vw, 4rem)` | Padding area konten dan topbar |
| `--logos-motion` | `160ms` | Durasi transisi |

`Button`, `IconButton`, `Input`, `Select`, dan `Checkbox` juga menerima `className`. Komponen lain bisa ditarget lewat kelas `logos-*` bila perlu penyesuaian lebih jauh.

## Catatan Server Component

- Sebagian besar komponen tidak memakai state, jadi bisa dirender langsung di Server Component.
- `LiveClock`, `PasswordInput`, `OtpInput`, dan drawer menu mobile di dalam `Sidebar` sudah ditandai `"use client"`, jadi Anda tidak perlu menambahkan apa pun.
- Event handler (`onClick`, `onChange`, dan sejenisnya) tetap harus ditulis di Client Component Anda sendiri, sesuai aturan React.

## Lisensi

[MIT](./LICENSE) © Logos Indonesia
