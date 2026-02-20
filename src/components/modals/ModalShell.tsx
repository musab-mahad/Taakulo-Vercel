"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function ModalShell({
  open,
  onClose,
  children,
  contentClassName = "w-full max-w-lg",
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  contentClassName?: string;
}) {
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }

    document.addEventListener("keydown", onKey);

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev || "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      onMouseDown={(e) => {
        const t = e.target as Node;
        if (contentRef.current && !contentRef.current.contains(t)) onClose();
      }}
    >
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" />

      <div className="flex min-h-full items-center justify-center p-4">
        <div ref={contentRef} className={`relative z-10 ${contentClassName}`}>
          {children}
        </div>
      </div>
    </div>
  );
}
