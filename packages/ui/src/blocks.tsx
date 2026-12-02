import type {
  ComponentType,
  AnchorHTMLAttributes,
  ReactElement,
  ReactNode,
} from "react";
import { cloneElement } from "react";
import { Avatar, Badge, classes } from "./atoms.js";
import { DangerIcon, InfoIcon, SuccessIcon, WarningIcon } from "./icons.js";

type ControlAttributes = {
  id?: string;
  required?: boolean;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean | "true" | "false" | "grammar" | "spelling";
};
export type FormFieldProps = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  /** Marks the label visually and sets `required` on the control. */
  required?: boolean;
  /** Shown at the end of the label row, e.g. a "Lupa password?" link. */
  labelAction?: ReactNode;
  children: ReactElement<ControlAttributes>;
};
export function FormField({
  id,
  label,
  hint,
  error,
  required,
  labelAction,
  children,
}: FormFieldProps) {
  const description = [
    children.props["aria-describedby"],
    hint && id + "-hint",
    error && id + "-error",
  ]
    .filter(Boolean)
    .join(" ");
  const labelNode = (
    <label htmlFor={id}>
      {label}
      {required && (
        <span className="logos-required" aria-hidden="true">
          *
        </span>
      )}
    </label>
  );
  return (
    <div className="logos-field">
      {labelAction ? (
        <div className="logos-field-label-row">
          {labelNode}
          {labelAction}
        </div>
      ) : (
        labelNode
      )}
      {cloneElement(children, {
        id,
        required: required || children.props.required,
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
  /** Decorative icon (about 20px) shown before the label. */
  icon?: ReactNode;
  /** Short trailing text such as a count ("3") or "Baru". */
  badge?: ReactNode;
  linkComponent?: NavigationLink;
};
export function NavItem({
  label,
  href,
  active,
  icon,
  badge,
  linkComponent: Link = "a",
}: NavItemProps) {
  return (
    <Link
      href={href}
      className="logos-nav-item"
      aria-current={active ? "page" : undefined}
    >
      {icon && (
        <span className="logos-nav-icon" aria-hidden="true">
          {icon}
        </span>
      )}
      {icon || badge ? <span className="logos-nav-label">{label}</span> : label}
      {badge !== undefined && badge !== null && (
        <span className="logos-nav-badge">{badge}</span>
      )}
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

export type EmptyStateProps = {
  title: string;
  description: string;
  /** Decorative icon or illustration above the title. */
  icon?: ReactNode;
  /** Call to action below the description, e.g. a Button or link. */
  action?: ReactNode;
};
export function EmptyState({ title, description, icon, action }: EmptyStateProps) {
  return (
    <div className={classes("logos-empty", Boolean(icon || action) && "logos-empty-rich")}>
      {icon && (
        <span className="logos-empty-icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <strong>{title}</strong>
      <p>{description}</p>
      {action && <div className="logos-empty-action">{action}</div>}
    </div>
  );
}

export type AlertTone = "info" | "success" | "warning" | "danger";
export type AlertProps = {
  tone?: AlertTone;
  title?: string;
  children?: ReactNode;
  /**
   * Announce the message to screen readers when it appears (role="alert").
   * Leave off for messages that are present when the page loads.
   */
  announce?: boolean;
  /** Optional trailing action, e.g. a quiet Button. */
  action?: ReactNode;
};
const alertIcons = {
  info: InfoIcon,
  success: SuccessIcon,
  warning: WarningIcon,
  danger: DangerIcon,
};
export function Alert({
  tone = "info",
  title,
  children,
  announce = false,
  action,
}: AlertProps) {
  const Icon = alertIcons[tone];
  return (
    <div
      className={"logos-alert logos-alert-" + tone}
      role={announce ? "alert" : undefined}
    >
      <Icon />
      <div className="logos-alert-body">
        {title && <strong>{title}</strong>}
        {children && <div>{children}</div>}
      </div>
      {action && <div className="logos-alert-action">{action}</div>}
    </div>
  );
}

export type CardProps = {
  title?: string;
  description?: string;
  /** Rendered at the end of the card header, e.g. a button or link. */
  actions?: ReactNode;
  footer?: ReactNode;
  /** Remove body padding, e.g. for tables and lists that run edge to edge. */
  flush?: boolean;
  /** Heading level for `title`; defaults to h2. */
  headingLevel?: 2 | 3 | 4;
  className?: string;
  children?: ReactNode;
};
export function Card({
  title,
  description,
  actions,
  footer,
  flush = false,
  headingLevel = 2,
  className,
  children,
}: CardProps) {
  const Heading = ("h" + headingLevel) as "h2" | "h3" | "h4";
  return (
    <section className={classes("logos-card", className)}>
      {(title || actions) && (
        <header className="logos-card-header">
          <div>
            {title && <Heading className="logos-card-title">{title}</Heading>}
            {description && <p>{description}</p>}
          </div>
          {actions && <div className="logos-card-actions">{actions}</div>}
        </header>
      )}
      {children !== undefined && (
        <div className={classes("logos-card-body", flush && "logos-card-flush")}>
          {children}
        </div>
      )}
      {footer && <footer className="logos-card-footer">{footer}</footer>}
    </section>
  );
}

export type PageHeaderProps = {
  title: string;
  description?: ReactNode;
  /** Small text above the title, e.g. a section name or breadcrumb. */
  eyebrow?: ReactNode;
  actions?: ReactNode;
};
/** Page title block for application screens (smaller than DashboardHeader). */
export function PageHeader({ title, description, eyebrow, actions }: PageHeaderProps) {
  return (
    <header className="logos-page-header">
      <div>
        {eyebrow && <div className="logos-page-eyebrow">{eyebrow}</div>}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {actions && <div className="logos-page-actions">{actions}</div>}
    </header>
  );
}

export type ProfileSummaryProps = {
  name: string;
  /** Second line, e.g. email or role. */
  detail?: string;
  src?: string;
  /** Trailing action, e.g. an IconButton to sign out. */
  action?: ReactNode;
};
/** Compact avatar + name block, sized for a sidebar footer or a menu. */
export function ProfileSummary({ name, detail, src, action }: ProfileSummaryProps) {
  return (
    <div className="logos-profile">
      <Avatar name={name} src={src} size="sm" />
      <div className="logos-profile-text">
        <strong>{name}</strong>
        {detail && <span>{detail}</span>}
      </div>
      {action && <div className="logos-profile-action">{action}</div>}
    </div>
  );
}
