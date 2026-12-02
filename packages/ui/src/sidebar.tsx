import type { ReactNode } from "react";
import { classes } from "./atoms.js";
import { MobileNavigation } from "./mobile-navigation.js";
import { NavItem, type NavItemProps, type NavigationLink } from "./blocks.js";

export type SidebarSection = {
  /** Small uppercase heading above the group, e.g. "Akun". */
  label?: string;
  items: readonly NavItemProps[];
};
export type SidebarProps = {
  /** Product name or a logo element. */
  brand: ReactNode;
  /** Flat list of links. Use `sections` instead to group links. */
  items?: readonly NavItemProps[];
  sections?: readonly SidebarSection[];
  /** Content between the brand and the links, e.g. a workspace switcher. */
  header?: ReactNode;
  /** Content pinned to the bottom, e.g. ProfileSummary. */
  footer?: ReactNode;
  linkComponent?: NavigationLink;
  /** Accessible name of the navigation landmark. */
  navLabel?: string;
};
export function Sidebar({
  brand,
  items = [],
  sections,
  header,
  footer,
  linkComponent,
  navLabel = "Navigasi portal",
}: SidebarProps) {
  const link = (item: NavItemProps) => (
    <NavItem linkComponent={linkComponent} key={item.href} {...item} />
  );
  const links = sections
    ? sections.map((section, index) => (
        <div
          className="logos-side-section"
          role="group"
          aria-label={section.label}
          key={section.label ?? index}
        >
          {section.label && (
            <span className="logos-side-section-label" aria-hidden="true">
              {section.label}
            </span>
          )}
          {section.items.map(link)}
        </div>
      ))
    : items.map(link);
  const rich = Boolean(sections || header || footer);
  return (
    <aside className={classes("logos-sidebar", rich && "logos-sidebar-rich")}>
      <div className="logos-side-brand">{brand}</div>
      {header && <div className="logos-side-header">{header}</div>}
      <nav aria-label={navLabel} className="logos-side-links">
        {links}
      </nav>
      {footer && <div className="logos-side-footer">{footer}</div>}
      <MobileNavigation brand={brand} navLabel={navLabel} footer={footer}>
        {header && <div className="logos-side-header">{header}</div>}
        {links}
      </MobileNavigation>
    </aside>
  );
}
