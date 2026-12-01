import {
  ActivityList,
  AgendaItem,
  AgendaList,
  Avatar,
  Badge,
  Button,
  Checkbox,
  DashboardHeader,
  DashboardShell,
  EmptyState,
  FormField,
  IconButton,
  Input,
  LiveClock,
  NavItem,
  Select,
  ServiceCard,
  ServiceGrid,
  Sidebar,
  UserDashboard,
} from "@logos-indonesia/fe-logos";
import { demo } from "./demo";

// Each expression also supplies the copyable source shown beside its preview.
export const examples = {
  Button: (
    <>
      <Button>Simpan</Button>
      <Button variant="secondary">Batal</Button>
      <Button disabled>Memproses</Button>
    </>
  ),
  IconButton: (
    <IconButton aria-label="Cetak halaman" onClick={() => window.print()}>
      ⎙
    </IconButton>
  ),
  Input: <Input aria-label="Nama pengguna" placeholder="Nama pengguna" />,
  Select: (
    <Select aria-label="Pilih layanan">
      <option>Semua layanan</option>
      <option>DeepTalk</option>
    </Select>
  ),
  Checkbox: (
    <label>
      <Checkbox defaultChecked /> Ingat pilihan saya
    </label>
  ),
  Badge: (
    <>
      <Badge>Terjadwal</Badge>
      <Badge tone="success">Selesai</Badge>
      <Badge tone="info">Sedang berjalan</Badge>
    </>
  ),
  Avatar: <Avatar name="Rani Putri" />,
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
  Sidebar: (
    <Sidebar
      brand="Portal Logos"
      items={[{ href: "/contoh/dasbor", label: "Ringkasan" }]}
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
