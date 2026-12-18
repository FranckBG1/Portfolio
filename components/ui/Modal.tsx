"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useT } from "@/lib/i18n";

/* <dialog> natif : focus piégé, Échap et fond gérés par le navigateur. */
export function Modal({ open, onClose, label, children }: {
  open: boolean; onClose: () => void; label: string; children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const t = useT(useLanguage().lang);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="modal"
      aria-label={label}
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
    >
      <button
        onClick={onClose}
        aria-label={t("close")}
        className="absolute right-4 top-4 z-20 grid size-11 place-items-center rounded-full bg-ink text-bg transition-transform hover:rotate-90"
      >
        <X className="size-5" />
      </button>
      <div className="max-h-[calc(100dvh-24px)] overflow-y-auto overscroll-contain">{children}</div>
    </dialog>
  );
}
