import Link from "next/link";
import { Badge, UserDashboard } from "@logos-indonesia/fe-logos";
export default function Page() {
  return (
    <main>
      <Badge>Contoh Next.js</Badge>
      <UserDashboard
        brand="Portal Logos"
        title="Agenda Anda"
        profile={{ name: "Rani" }}
        items={[{ href: "#agenda", label: "Agenda" }]}
        linkComponent={Link}
        services={[]}
        activities={[]}
        agenda={[]}
      />
    </main>
  );
}
