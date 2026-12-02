import type { ReactNode } from "react";
import { Avatar } from "./atoms.js";
import {
  AgendaItem,
  EmptyState,
  ServiceCard,
  type AgendaItemProps,
  type ServiceCardProps,
} from "./blocks.js";
import { Sidebar, type SidebarProps } from "./sidebar.js";

export type DashboardHeaderProps = {
  title: string;
  profile: { name: string; src?: string };
  subtitle?: string;
};
export function DashboardHeader({
  title,
  profile,
  subtitle,
}: DashboardHeaderProps) {
  return (
    <header className="logos-dashboard-header">
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      <Avatar {...profile} />
    </header>
  );
}

export type ServiceGridProps = { services: readonly ServiceCardProps[] };
export function ServiceGrid({ services }: ServiceGridProps) {
  return services.length ? (
    <div className="logos-service-grid">
      {services.map((service) => (
        <ServiceCard key={service.href} {...service} />
      ))}
    </div>
  ) : (
    <EmptyState
      title="Belum ada layanan"
      description="Layanan yang Anda ikuti akan muncul di sini."
    />
  );
}
export type AgendaListProps = {
  agenda: readonly (AgendaItemProps & { id: string })[];
};
export function AgendaList({ agenda }: AgendaListProps) {
  return agenda.length ? (
    <ul className="logos-list">
      {agenda.map((item) => (
        <li key={item.id}>
          <AgendaItem {...item} />
        </li>
      ))}
    </ul>
  ) : (
    <EmptyState
      title="Agenda kosong"
      description="Jadwal berikutnya akan muncul di sini."
    />
  );
}
export type ActivityListProps = {
  activities: readonly { id: string; title: string; detail: string }[];
};
export function ActivityList({ activities }: ActivityListProps) {
  return activities.length ? (
    <ul className="logos-list">
      {activities.map((item) => (
        <li key={item.id}>
          <strong>{item.title}</strong>
          <p>{item.detail}</p>
        </li>
      ))}
    </ul>
  ) : (
    <EmptyState
      title="Belum ada aktivitas"
      description="Riwayat penggunaan layanan akan muncul di sini."
    />
  );
}
export type DashboardShellProps = {
  sidebar: SidebarProps;
  children: ReactNode;
  /**
   * `flow` (default): the whole page scrolls.
   * `app`: the shell fills the viewport, the sidebar stays put, and only the content scrolls.
   */
  layout?: "flow" | "app";
  /** Bar above the content, e.g. breadcrumbs, search, or account actions. */
  topbar?: ReactNode;
};
export function DashboardShell({
  sidebar,
  children,
  layout = "flow",
  topbar,
}: DashboardShellProps) {
  const body = topbar ? (
    <div className="logos-dashboard-main">
      <div className="logos-topbar">{topbar}</div>
      <div className="logos-dashboard-body">{children}</div>
    </div>
  ) : (
    <div className="logos-dashboard-body">{children}</div>
  );
  return (
    <div className={layout === "app" ? "logos-shell logos-shell-app" : "logos-shell"}>
      <Sidebar {...sidebar} />
      {body}
    </div>
  );
}
export type UserDashboardProps = DashboardShellProps["sidebar"] &
  ServiceGridProps &
  ActivityListProps &
  AgendaListProps &
  DashboardHeaderProps;
export function UserDashboard({
  title,
  subtitle,
  profile,
  services,
  activities,
  agenda,
  ...sidebar
}: UserDashboardProps) {
  return (
    <DashboardShell sidebar={sidebar}>
      <DashboardHeader {...{ title, subtitle, profile }} />
      <section id="agenda">
        <h2>Agenda terdekat</h2>
        <AgendaList agenda={agenda} />
      </section>
      <section id="layanan">
        <h2>Layanan saya</h2>
        <ServiceGrid services={services} />
      </section>
      <section id="aktivitas">
        <h2>Aktivitas terbaru</h2>
        <ActivityList activities={activities} />
      </section>
    </DashboardShell>
  );
}
