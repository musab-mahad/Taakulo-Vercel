"use client";

import { useState } from "react";
import { Eye, EyeOff, X } from "lucide-react";
import ModalShell from "@/components/ui/ModalShell";

export default function PublishFundraiserModal({
  open,
  onClose,
  onSave,
}: {
  open: boolean;
  onClose: () => void;
  onSave?: (payload: { password: string }) => void;
}) {
  const [show, setShow] = useState(false);
  const [pwd, setPwd] = useState("");

  return (
    <ModalShell
      open={open}
      onClose={() => {
        onClose();
      }}
    >
      <div className="w-full max-w-xl rounded-2xl bg-surface shadow-2xl">
        <div className="flex items-center justify-between px-6 py-5">
          <div className="text-xl font-semibold">Publish fundraiser</div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-muted"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-6 pb-6">
          <div className="text-sm font-semibold text-amber-600">
            Are you sure you want to publish this fundraiser?
          </div>

          <div className="mt-4 relative">
            <input
              value={pwd}
              onChange={(e) => setPwd(e.target.value)}
              type={show ? "text" : "password"}
              placeholder="Enter your password"
              className="h-12 w-full rounded-xl border border-border bg-bg pl-4 pr-12 outline-none focus:border-primary"
            />

            <button
              type="button"
              onClick={() => setShow((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 hover:bg-muted"
              aria-label="Toggle password"
            >
              {show ? (
                <EyeOff className="h-5 w-5 text-fg-muted" />
              ) : (
                <Eye className="h-5 w-5 text-fg-muted" />
              )}
            </button>
          </div>

          <div className="mt-6 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-border bg-bg px-6 py-2 text-sm font-semibold hover:bg-muted"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={() => onSave?.({ password: pwd })}
              className="rounded-lg bg-primary px-6 py-2 text-sm font-semibold text-white hover:opacity-95"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </ModalShell>
  );
}
