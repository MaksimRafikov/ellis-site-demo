"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "./Icon";
import styles from "./Dialog.module.css";

type DialogProps = {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  children: ReactNode;
  variant?: "panel" | "media";
  className?: string;
};

const CLOSE_MS = 420;

/** Native <dialog> (focus trap + Escape for free) with enter/exit animation and scroll lock. */
export function Dialog({ open, onClose, labelledBy, children, variant = "panel", className }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const returnFocus = useRef<Element | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    let timer: number | undefined;
    let raf = 0;
    if (open && !dialog.open) {
      returnFocus.current = document.activeElement;
      dialog.showModal();
      document.documentElement.classList.add("is-locked");
      raf = requestAnimationFrame(() => setShown(true));
    } else if (!open && dialog.open) {
      raf = requestAnimationFrame(() => setShown(false));
      timer = window.setTimeout(() => {
        dialog.close();
        document.documentElement.classList.remove("is-locked");
        if (returnFocus.current instanceof HTMLElement) returnFocus.current.focus({ preventScroll: true });
      }, CLOSE_MS);
    }
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [open]);

  useEffect(() => () => document.documentElement.classList.remove("is-locked"), []);

  return (
    <dialog
      ref={ref}
      className={[styles.dialog, styles[variant], shown ? styles.isOpen : "", className].filter(Boolean).join(" ")}
      aria-labelledby={labelledBy}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.surface}>
        <button type="button" className={styles.close} onClick={onClose} aria-label="Закрыть">
          <Icon name="close" />
        </button>
        {children}
      </div>
    </dialog>
  );
}
