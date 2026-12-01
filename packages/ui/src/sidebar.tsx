import { MobileNavigation } from "./mobile-navigation.js";
import { NavItem, type NavItemProps, type NavigationLink } from "./blocks.js";

export type SidebarProps = {
  brand: string;
  items: readonly NavItemProps[];
  linkComponent?: NavigationLink;
};
export function Sidebar({ brand, items, linkComponent }: SidebarProps) {
  const links = items.map((item) => (
    <NavItem linkComponent={linkComponent} key={item.href} {...item} />
  ));
  return (
    <aside className="logos-sidebar">
      <div className="logos-side-brand">{brand}</div>
      <nav aria-label="Navigasi portal" className="logos-side-links">
        {links}
      </nav>
      <MobileNavigation>{links}</MobileNavigation>
    </aside>
  );
}
