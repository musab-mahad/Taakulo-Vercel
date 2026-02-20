"use client";

import { Shield } from "lucide-react";

export default function SecurityPanel() {
  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-border px-6 py-5">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15">
          <Shield className="h-5 w-5" />
        </span>
        <div className="text-lg font-semibold">Security</div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="rounded-2xl border border-border bg-bg p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="text-sm font-semibold">Password</div>

              <div className="mt-2 flex gap-1">
                {Array.from({ length: 8 }).map((_, i) => (
                  <span
                    key={i}
                    className="h-2.5 w-2.5 rounded-full bg-primary"
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => alert("Change password (demo)")}
              className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95"
            >
              Change Password
            </button>
          </div>
        </div>

        <div className="mt-5 text-sm text-fg-muted">
          Password management will be connected to a real backend later.
        </div>
      </div>
    </div>
  );
}
