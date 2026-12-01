import type { UserDashboardProps } from "@logos-indonesia/fe-logos";
export const demo: UserDashboardProps = {
  brand: "Portal Logos",
  title: "Selamat pagi, Rani.",
  subtitle: "Berikut agenda dan layanan Anda.",
  profile: { name: "Rani Putri" },
  items: [
    { label: "Agenda", href: "#agenda" },
    { label: "Layanan saya", href: "#layanan" },
    { label: "Aktivitas", href: "#aktivitas" },
  ],
  services: [
    {
      title: "Konseling individu",
      category: "DeepTalk",
      description: "Lihat jadwal sesi Anda bersama psikolog.",
      href: "#agenda",
    },
    {
      title: "Kelas kepemimpinan",
      category: "Logos Institute",
      description: "Lihat perkembangan belajar terakhir Anda.",
      href: "#aktivitas",
    },
  ],
  agenda: [
    {
      id: "sesi",
      title: "Sesi bersama psikolog",
      dateTime: "2026-11-24T10:00:00+08:00",
      dateLabel: "24 Nov · 10.00 WITA",
      detail: "Konseling individu · Daring",
    },
  ],
  activities: [
    {
      id: "kelas",
      title: "Materi komunikasi selesai dipelajari",
      detail: "Kelas kepemimpinan · 21 November",
    },
    {
      id: "janji",
      title: "Jadwal konseling dikonfirmasi",
      detail: "DeepTalk · 20 November",
    },
  ],
};
