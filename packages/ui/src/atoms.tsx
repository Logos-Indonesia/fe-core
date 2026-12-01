import type { ComponentProps, ReactNode } from "react";

function classes(...names: (string | undefined | false)[]) {
  return names.filter(Boolean).join(" ");
}

export type ButtonProps = ComponentProps<"button"> & {
  variant?: "primary" | "secondary" | "quiet";
};
export function Button({
  type = "button",
  variant = "primary",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={classes("logos-button", "logos-button-" + variant, className)}
      {...props}
    />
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

export type CheckboxProps = Omit<InputProps, "type">;
export function Checkbox({ className, ...props }: CheckboxProps) {
  return (
    <input
      type="checkbox"
      className={classes("logos-checkbox", className)}
      {...props}
    />
  );
}

export type BadgeProps = {
  children: ReactNode;
  tone?: "neutral" | "success" | "info";
};
export function Badge({ children, tone = "neutral" }: BadgeProps) {
  return <span className={"logos-badge logos-tone-" + tone}>{children}</span>;
}

export type AvatarProps = { name: string; src?: string };
export function Avatar({ name, src }: AvatarProps) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("");
  return src ? (
    <img className="logos-avatar" src={src} alt={name} />
  ) : (
    <span className="logos-avatar" role="img" aria-label={name}>
      {initials}
    </span>
  );
}
