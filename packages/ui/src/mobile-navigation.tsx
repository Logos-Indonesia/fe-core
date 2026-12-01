"use client";
import { useRef } from "react";
import { Button } from "./atoms.js";
import type { ReactNode } from "react";

export function MobileNavigation({ children }: { children: ReactNode }) {
  const panel = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <button
        type="button"
        className="logos-mobile-trigger logos-button logos-button-secondary"
        ref={trigger}
        aria-haspopup="dialog"
        onClick={() => panel.current?.showModal()}
      >
        Menu
      </button>
      <dialog
        className="logos-drawer"
        aria-label="Menu portal"
        ref={panel}
        onClose={() => trigger.current?.focus()}
      >
        <Button variant="secondary" onClick={() => panel.current?.close()}>
          Tutup menu
        </Button>
        <nav
          aria-label="Navigasi portal"
          onClick={(event) => {
            if (event.target instanceof Element && event.target.closest("a"))
              panel.current?.close();
          }}
        >
          {children}
        </nav>
      </dialog>
    </>
  );
}
