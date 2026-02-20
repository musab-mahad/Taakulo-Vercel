"use client";

import { AlertTriangle, UserX } from "lucide-react";

export default function DeleteAccountPanel({
  onDelete,
}: {
  onDelete?: () => void;
}) {
  return (
    <div>
      <div className="flex items-center gap-3 border-b border-border px-6 py-5">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15">
          <UserX className="h-5 w-5" />
        </span>
        <div className="text-lg font-semibold">Delete Account</div>
      </div>

      <div className="p-6">
        <div className="rounded-2xl bg-orange-500 px-6 py-4 text-white">
          <div className="flex items-center gap-3 font-semibold">
            <AlertTriangle className="h-5 w-5" />
            Once you delete your account you will no longer can access it again.
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => {
              const ok = confirm("Delete your account? (demo: clears auth)");
              if (ok) onDelete?.();
            }}
            className="rounded-2xl bg-rose-500 px-10 py-3 text-sm font-semibold text-white hover:opacity-95"
          >
            Delete My Account
          </button>
        </div>

        <div className="mt-6 flex items-start justify-center gap-2 text-sm text-fg-muted">
          <span className="mt-0.5 inline-block h-5 w-5 rounded-full border border-border bg-bg text-center text-xs leading-5">
            i
          </span>
          Deleting your account will remove all of your activity and
          Fundraisers, and you will no longer be able to sign in with this
          account.
        </div>
      </div>
    </div>
  );
}
