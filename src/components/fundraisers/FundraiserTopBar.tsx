"use client";

import { Globe } from "lucide-react";

export default function FundraiserTopBar({
  onManage,
}: {
  onManage?: () => void;
}) {
  return (
    <div className="flex flex-col gap-4 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-2 text-sm text-fg-muted sm:items-center">
        <Globe className="mt-0.5 h-4 w-4 shrink-0 sm:mt-0" />
        <span className="leading-snug">
          This is how your fundraiser looks to the public.
        </span>
      </div>

      <button
        type="button"
        onClick={onManage}
        className="w-full rounded-lg bg-primary px-6 py-2 text-sm font-semibold text-white transition hover:opacity-95 sm:w-auto"
      >
        Manage
      </button>
    </div>
  );
}
