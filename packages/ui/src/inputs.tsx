"use client";
import { useRef, useState } from "react";
import type { ClipboardEvent, KeyboardEvent } from "react";
import { classes, type InputProps } from "./atoms.js";
import { EyeIcon, EyeOffIcon } from "./icons.js";

export type PasswordInputProps = Omit<InputProps, "type"> & {
  /** Accessible label of the toggle while the password is hidden. */
  showLabel?: string;
  /** Accessible label of the toggle while the password is visible. */
  hideLabel?: string;
};
/** Password field with a show/hide toggle. Works inside FormField. */
export function PasswordInput({
  className,
  showLabel = "Tampilkan password",
  hideLabel = "Sembunyikan password",
  disabled,
  ...props
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);
  return (
    <div className={classes("logos-input-group", className)}>
      <input
        className="logos-input"
        type={visible ? "text" : "password"}
        disabled={disabled}
        {...props}
      />
      <button
        type="button"
        className="logos-input-addon-button"
        aria-label={visible ? hideLabel : showLabel}
        aria-pressed={visible}
        disabled={disabled}
        onClick={() => setVisible((v) => !v)}
      >
        {visible ? <EyeOffIcon /> : <EyeIcon />}
      </button>
    </div>
  );
}

export type OtpInputProps = {
  /** Number of digits. Defaults to 6. */
  length?: number;
  /** Controlled value (digits only). */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Called once every box is filled. */
  onComplete?: (value: string) => void;
  /** Name of a hidden input carrying the full code, for plain form posts. */
  name?: string;
  /** Applied to the first box, so a FormField label points at it. */
  id?: string;
  disabled?: boolean;
  autoFocus?: boolean;
  required?: boolean;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean | "true" | "false" | "grammar" | "spelling";
  /** Accessible name pattern for each box; `{n}` and `{total}` are replaced. */
  digitLabel?: string;
};
/** One box per digit, with paste, arrow keys, and backspace handling. */
export function OtpInput({
  length = 6,
  value,
  defaultValue = "",
  onChange,
  onComplete,
  name,
  id,
  disabled,
  autoFocus,
  required,
  digitLabel = "Digit {n} dari {total}",
  ...aria
}: OtpInputProps) {
  const [inner, setInner] = useState(defaultValue);
  const code = (value ?? inner).replace(/\D/g, "").slice(0, length);
  const boxes = useRef<(HTMLInputElement | null)[]>([]);

  function commit(next: string) {
    const clean = next.replace(/\D/g, "").slice(0, length);
    if (value === undefined) setInner(clean);
    onChange?.(clean);
    if (clean.length === length && code.length !== length) onComplete?.(clean);
  }
  function focus(index: number) {
    boxes.current[Math.max(0, Math.min(length - 1, index))]?.focus();
  }
  function setDigit(index: number, digit: string) {
    const chars = code.padEnd(length, " ").split("");
    chars[index] = digit || " ";
    commit(chars.join("").replace(/\s+$/, "").replace(/\s/g, ""));
  }
  function onKeyDown(index: number, event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Backspace" && !code[index]) {
      event.preventDefault();
      setDigit(index - 1, "");
      focus(index - 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      focus(index - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      focus(index + 1);
    }
  }
  function onPaste(event: ClipboardEvent<HTMLInputElement>) {
    const digits = event.clipboardData.getData("text").replace(/\D/g, "");
    if (!digits) return;
    event.preventDefault();
    commit(digits);
    focus(digits.length);
  }

  return (
    <div className="logos-otp" role="group">
      {Array.from({ length }, (_, index) => (
        <input
          key={index}
          ref={(el) => {
            boxes.current[index] = el;
          }}
          id={index === 0 ? id : undefined}
          className="logos-input logos-otp-box"
          inputMode="numeric"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          pattern="[0-9]*"
          maxLength={1}
          value={code[index] ?? ""}
          disabled={disabled}
          autoFocus={autoFocus && index === 0}
          required={required}
          aria-label={digitLabel
            .replace("{n}", String(index + 1))
            .replace("{total}", String(length))}
          aria-describedby={aria["aria-describedby"]}
          aria-invalid={aria["aria-invalid"]}
          onChange={(event) => {
            const digit = event.target.value.replace(/\D/g, "").slice(-1);
            setDigit(index, digit);
            if (digit) focus(index + 1);
          }}
          onKeyDown={(event) => onKeyDown(index, event)}
          onPaste={onPaste}
          onFocus={(event) => event.target.select()}
        />
      ))}
      {name && <input type="hidden" name={name} value={code} />}
    </div>
  );
}
