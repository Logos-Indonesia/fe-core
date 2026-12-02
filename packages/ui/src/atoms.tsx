import type { ComponentProps, ReactNode } from "react";

export function classes(...names: (string | undefined | false | null)[]) {
  return names.filter(Boolean).join(" ");
}

export type SpinnerProps = { label?: string; size?: "sm" | "md" };
/** Decorative by default. Pass `label` when the spinner is the only progress cue. */
export function Spinner({ label, size = "md" }: SpinnerProps) {
  return (
    <span
      className={classes("logos-spinner", size === "sm" && "logos-spinner-sm")}
      role={label ? "status" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}

export type ButtonProps = ComponentProps<"button"> & {
  variant?: "primary" | "secondary" | "quiet" | "danger";
  size?: "sm" | "md" | "lg";
  /** Shows a spinner, sets `aria-busy`, and disables the button. */
  loading?: boolean;
  /** Stretches the button to the width of its container. */
  block?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
};
export function Button({
  type = "button",
  variant = "primary",
  size = "md",
  loading = false,
  block = false,
  leadingIcon,
  trailingIcon,
  className,
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={classes(
        "logos-button",
        "logos-button-" + variant,
        size !== "md" && "logos-button-" + size,
        block && "logos-button-block",
        className,
      )}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? (
        <Spinner size="sm" />
      ) : (
        leadingIcon && (
          <span className="logos-button-icon" aria-hidden="true">
            {leadingIcon}
          </span>
        )
      )}
      {children}
      {trailingIcon && (
        <span className="logos-button-icon" aria-hidden="true">
          {trailingIcon}
        </span>
      )}
    </button>
  );
}

export type IconButtonProps = ButtonProps & { "aria-label": string };
export function IconButton({ className, ...props }: IconButtonProps) {
  return (
    <Button className={classes("logos-icon-button", className)} {...props} />
  );
}

export type InputProps = ComponentProps<"input">;
export function Input({ className, ...props }: InputProps) {
  return <input className={classes("logos-input", className)} {...props} />;
}

export type SelectProps = ComponentProps<"select">;
export function Select({ className, ...props }: SelectProps) {
  return <select className={classes("logos-select", className)} {...props} />;
}

export type CheckboxProps = Omit<InputProps, "type"> & {
  /** When set, the checkbox is wrapped in a clickable label. */
  label?: ReactNode;
};
export function Checkbox({ className, label, ...props }: CheckboxProps) {
  const box = (
    <input
      type="checkbox"
      className={classes("logos-checkbox", !label && className)}
      {...props}
    />
  );
  if (!label) return box;
  return (
    <label className={classes("logos-check", className)}>
      {box}
      <span>{label}</span>
    </label>
  );
}

export type BadgeTone = "neutral" | "success" | "info" | "warning" | "danger";
export type BadgeProps = {
  children: ReactNode;
  tone?: BadgeTone;
  /** Small coloured dot before the text, useful for statuses. */
  dot?: boolean;
  className?: string;
};
export function Badge({
  children,
  tone = "neutral",
  dot = false,
  className,
}: BadgeProps) {
  return (
    <span className={classes("logos-badge", "logos-tone-" + tone, className)}>
      {dot && <span className="logos-badge-dot" aria-hidden="true" />}
      {children}
    </span>
  );
}

export type AvatarProps = {
  name: string;
  src?: string;
  size?: "sm" | "md" | "lg";
};
export function Avatar({ name, src, size = "md" }: AvatarProps) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
  const className = classes(
    "logos-avatar",
    size !== "md" && "logos-avatar-" + size,
  );
  return src ? (
    <img className={className} src={src} alt={name} />
  ) : (
    <span className={className} role="img" aria-label={name}>
      {initials}
    </span>
  );
}

export type DividerProps = { label?: string };
/** Horizontal rule. With `label`, renders "—— label ——" (e.g. "atau"). */
export function Divider({ label }: DividerProps) {
  return label ? (
    <div className="logos-divider logos-divider-label" role="separator">
      <span>{label}</span>
    </div>
  ) : (
    <hr className="logos-divider" />
  );
}
