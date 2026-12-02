import {
  ActivityList,
  AgendaItem,
  AgendaList,
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  Checkbox,
  DashboardHeader,
  DashboardShell,
  Divider,
  EmptyState,
  FormField,
  IconButton,
  Input,
  LiveClock,
  NavItem,
  OtpInput,
  PageHeader,
  PasswordInput,
  ProfileSummary,
  Select,
  ServiceCard,
  ServiceGrid,
  Sidebar,
  Spinner,
  UserDashboard,
} from "@logos-indonesia/fe-logos";
import { demo } from "./demo";

// Each expression also supplies the copyable source shown beside its preview.
export const examples = {
  Button: (
    <>
      <Button>Simpan</Button>
      <Button variant="secondary">Batal</Button>
      <Button variant="quiet">Lihat detail</Button>
      <Button variant="danger">Hapus</Button>
      <Button size="sm">Kecil</Button>
      <Button size="lg">Besar</Button>
      <Button loading>Menyimpan</Button>
      <Button disabled>Nonaktif</Button>
    </>
  ),
  IconButton: (
    <IconButton aria-label="Cetak halaman" onClick={() => window.print()}>
      ⎙
    </IconButton>
  ),
  Input: <Input aria-label="Nama pengguna" placeholder="Nama pengguna" />,
  PasswordInput: (
    <PasswordInput aria-label="Password" defaultValue="rahasia123" />
  ),
  OtpInput: <OtpInput defaultValue="482" digitLabel="Kode {n} dari {total}" />,
  Select: (
    <Select aria-label="Pilih layanan">
      <option>Semua layanan</option>
      <option>DeepTalk</option>
    </Select>
  ),
  Checkbox: (
    <Checkbox defaultChecked label="Ingat pilihan saya" />
  ),
  Badge: (
    <>
      <Badge>Terjadwal</Badge>
      <Badge tone="success">Selesai</Badge>
      <Badge tone="info">Sedang berjalan</Badge>
      <Badge tone="warning" dot>
        Menunggu
      </Badge>
      <Badge tone="danger" dot>
        Dibatalkan
      </Badge>
    </>
  ),
  Avatar: (
    <>
      <Avatar name="Rani Putri" size="sm" />
      <Avatar name="Rani Putri" />
      <Avatar name="Rani Putri" size="lg" />
    </>
  ),
  Spinner: <Spinner label="Memuat data" />,
  Divider: <Divider label="atau" />,
  LiveClock: <LiveClock zone="WITA" />,
  FormField: (
    <FormField
      id="contoh-email"
      label="Email"
      error="Masukkan alamat email lengkap."
      hint="Gunakan email kerja Anda."
    >
      <Input type="email" defaultValue="rani@" />
    </FormField>
  ),
  Alert: (
    <>
      <Alert title="Email verifikasi terkirim">
        Periksa kotak masuk Anda dalam 10 menit.
      </Alert>
      <Alert tone="success" title="Perusahaan berhasil didaftarkan" />
      <Alert tone="warning" title="Kuota hari ini habis">
        Anda bisa mendaftarkan perusahaan lagi besok pukul 00.00 WIB.
      </Alert>
      <Alert tone="danger" title="Kode OTP salah">
        Sisa 2 percobaan.
      </Alert>
    </>
  ),
  ProfileSummary: (
    <ProfileSummary
      name="Rani Putri"
      detail="rani@contoh.co.id"
      action={<Button variant="quiet" size="sm">Keluar</Button>}
    />
  ),
  NavItem: <NavItem href="/contoh/dasbor" label="Portal pengguna" active />,
  ServiceCard: (
    <ServiceCard
      title="Konseling individu"
      category="DeepTalk"
      description="Buka portal untuk melihat jadwal sesi Anda."
      href="/contoh/dasbor#agenda"
    />
  ),
  AgendaItem: (
    <AgendaItem
      title="Konseling individu"
      dateTime="2026-11-24"
      dateLabel="24 Nov"
      detail="10.00 WITA · Daring"
    />
  ),
  EmptyState: (
    <EmptyState
      title="Belum ada agenda"
      description="Jadwal berikutnya akan muncul di sini."
    />
  ),
  Card: (
    <Card
      title="Anggota tim"
      description="Orang yang bisa mengelola perusahaan ini."
      actions={<Button size="sm">Undang</Button>}
      footer="3 anggota aktif"
    >
      <ProfileSummary name="Rani Putri" detail="Owner" />
    </Card>
  ),
  PageHeader: (
    <PageHeader
      eyebrow="Perusahaan"
      title="PT Contoh Sejahtera"
      description="Profil, anggota, dan undangan perusahaan."
      actions={<Button>Undang anggota</Button>}
    />
  ),
  Sidebar: (
    <Sidebar
      brand="Portal Logos"
      sections={[
        {
          label: "Menu utama",
          items: [
            { href: "/contoh/dasbor", label: "Ringkasan", active: true },
            { href: "/contoh/dasbor#agenda", label: "Agenda", badge: 2 },
          ],
        },
        {
          label: "Akun",
          items: [{ href: "/contoh/dasbor#profil", label: "Profil" }],
        },
      ]}
      footer={<ProfileSummary name="Rani Putri" detail="rani@contoh.co.id" />}
    />
  ),
  DashboardHeader: (
    <DashboardHeader title="Ringkasan Anda" profile={{ name: "Rani Putri" }} />
  ),
  ServiceGrid: (
    <ServiceGrid
      services={demo.services.map((service) => ({
        ...service,
        href: "/contoh/dasbor" + service.href,
      }))}
    />
  ),
  AgendaList: <AgendaList agenda={demo.agenda} />,
  ActivityList: <ActivityList activities={demo.activities} />,
  DashboardShell: (
    <DashboardShell
      sidebar={{
        brand: "Portal Logos",
        items: [{ href: "/contoh/dasbor", label: "Ringkasan" }],
      }}
    >
      <p>Konten halaman Anda</p>
    </DashboardShell>
  ),
  UserDashboard: <UserDashboard {...demo} />,
};
