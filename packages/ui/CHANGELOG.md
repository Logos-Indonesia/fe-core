# Changelog

## 0.2.0

Semua perubahan kompatibel dengan 0.1.0: props lama tetap berlaku dan default token lama tidak berubah.

### Baru
- `Alert`, `Card`, `PageHeader`, `ProfileSummary`, `Divider`, `Spinner`.
- `PasswordInput` dan `OtpInput` (client component).
- `Sidebar`: `brand` kini menerima elemen (misalnya logo), menu bisa dikelompokkan lewat `sections`, slot `header` dan `footer`, `navLabel`.
- `DashboardShell`: `layout="app"` (sidebar diam, konten di-scroll) dan slot `topbar`.
- `Button`: varian `danger`, `size`, `loading`, `block`, `leadingIcon`, `trailingIcon`.
- `Badge`: tone `warning` dan `danger`, `dot`, `className`. `Avatar`: `size`. `Checkbox`: `label`.
- `FormField`: `required` dan `labelAction`. `NavItem`: `icon` dan `badge`. `EmptyState`: `icon` dan `action`.
- Token: `surface-muted`, `border-subtle`, `warning`/`warning-bg`, `danger-bg`, skala radius dan bayangan, `space-5`/`space-10`, token tema sidebar, `--logos-content-padding`.

### Diubah
- Hover tombol memakai perubahan warna latar, bukan ring `currentColor`.
- Fokus `Input`/`Select` memakai warna border + ring lembut.
- Hover `NavItem` memakai latar, bukan garis bawah. Item aktif di sidebar bergrup diberi garis penanda di kiri.
- Drawer mobile terbuka dari kiri, tombolnya berupa ikon (nama aksesibel tetap "Menu" dan "Tutup menu"), dan bisa ditutup dengan klik backdrop.
