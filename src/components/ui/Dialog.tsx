"use client";

import { useEffect, useRef, type ReactNode } from "react";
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

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    let timer: number | undefined;
    if (open && !dialog.open) {
      returnFocus.current = document.activeElement;
      dialog.showModal();
      document.documentElement.classList.add("is-locked");
      requestAnimationFrame(() => dialog.classList.add(styles.isOpen));
    } else if (!open && dialog.open) {
      dialog.classList.remove(styles.isOpen);
      timer = window.setTimeout(() => {
        dialog.close();
        document.documentElement.classList.remove("is-locked");
        if (returnFocus.current instanceof HTMLElement) returnFocus.current.focus({ preventScroll: true });
      }, CLOSE_MS);
    }
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => () => document.documentElement.classList.remove("is-locked"), []);

  return (
    <dialog
      ref={ref}
      className={[styles.dialog, styles[variant], className].filter(Boolean).join(" ")}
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
