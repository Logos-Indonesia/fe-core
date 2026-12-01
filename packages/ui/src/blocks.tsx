import type { ComponentType, AnchorHTMLAttributes, ReactElement } from "react";
import { cloneElement } from "react";
import { Badge } from "./atoms.js";

type ControlAttributes = {
  id?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean | "true" | "false" | "grammar" | "spelling";
};
export type FormFieldProps = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: ReactElement<ControlAttributes>;
};
export function FormField({
  id,
  label,
  hint,
  error,
  children,
}: FormFieldProps) {
  const description = [
    children.props["aria-describedby"],
    hint && id + "-hint",
    error && id + "-error",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <div className="logos-field">
      <label htmlFor={id}>{label}</label>
      {cloneElement(children, {
        id,
        "aria-describedby": description || undefined,
        "aria-invalid": error ? true : children.props["aria-invalid"],
      })}
      {hint && <small id={id + "-hint"}>{hint}</small>}
      {error && (
        <small className="logos-error" id={id + "-error"}>
          {error}
        </small>
      )}
    </div>
  );
}

export type NavigationLink =
  | "a"
  | ComponentType<AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }>;
export type NavItemProps = {
  label: string;
  href: string;
  active?: boolean;
  linkComponent?: NavigationLink;
};
export function NavItem({
  label,
  href,
  active,
  linkComponent: Link = "a",
}: NavItemProps) {
  return (
    <Link
      href={href}
      className="logos-nav-item"
      aria-current={active ? "page" : undefined}
    >
      {label}
    </Link>
  );
}

export type ServiceCardProps = {
  title: string;
  description: string;
  href: string;
  category: string;
  linkComponent?: NavigationLink;
};
export function ServiceCard({
  title,
  description,
  category,
  href,
  linkComponent: Link = "a",
}: ServiceCardProps) {
  return (
    <article className="logos-service">
      <Badge tone="info">{category}</Badge>
      <h3>
        <Link href={href}>{title}</Link>
      </h3>
      <p>{description}</p>
    </article>
  );
}

export type AgendaItemProps = {
  title: string;
  dateLabel: string;
  dateTime: string;
  detail: string;
};
export function AgendaItem({
  title,
  dateLabel,
  dateTime,
  detail,
}: AgendaItemProps) {
  return (
    <div className="logos-agenda-item">
      <time dateTime={dateTime}>{dateLabel}</time>
      <div>
        <strong>{title}</strong>
        <p>{detail}</p>
      </div>
    </div>
  );
}

export type EmptyStateProps = { title: string; description: string };
export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="logos-empty">
      <strong>{title}</strong>
      <p>{description}</p>
    </div>
  );
}
