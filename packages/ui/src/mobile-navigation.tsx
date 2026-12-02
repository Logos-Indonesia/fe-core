"use client";
import { useRef } from "react";
import type { ReactNode } from "react";
import { CloseIcon, MenuIcon } from "./icons.js";

export type MobileNavigationProps = {
  children: ReactNode;
  brand?: ReactNode;
  footer?: ReactNode;
  navLabel?: string;
};
/** Drawer used by Sidebar below 48rem. Closes on Escape, backdrop click, or link click. */
export function MobileNavigation({
  children,
  brand,
  footer,
  navLabel = "Navigasi portal",
}: MobileNavigationProps) {
  const panel = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <button
        type="button"
        className="logos-mobile-trigger logos-button logos-button-secondary logos-icon-button"
        ref={trigger}
        aria-label="Menu"
        aria-haspopup="dialog"
        onClick={() => panel.current?.showModal()}
      >
        <MenuIcon />
      </button>
      <dialog
        className="logos-drawer"
        aria-label="Menu portal"
        ref={panel}
        onClose={() => trigger.current?.focus()}
        onClick={(event) => {
          // A click on the dialog element itself (not its content) is the backdrop.
          if (event.target === panel.current) panel.current?.close();
        }}
      >
        <div className="logos-drawer-inner">
          <div className="logos-drawer-head">
            <div className="logos-drawer-brand">{brand}</div>
            <button
              type="button"
              className="logos-button logos-button-quiet logos-icon-button"
              aria-label="Tutup menu"
              onClick={() => panel.current?.close()}
            >
              <CloseIcon />
            </button>
          </div>
          <nav
            aria-label={navLabel}
            onClick={(event) => {
              if (event.target instanceof Element && event.target.closest("a"))
                panel.current?.close();
            }}
          >
            {children}
          </nav>
          {footer && <div className="logos-side-footer">{footer}</div>}
        </div>
      </dialog>
    </>
  );
}
