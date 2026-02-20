"use client";

import { Link2 } from "lucide-react";

export default function AffiliatePanel() {
  return (
    <div>
      <div className="flex items-center gap-3 border-b border-border px-4 py-4 sm:px-6 sm:py-5">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15">
          <Link2 className="h-5 w-5" />
        </span>
        <div className="text-lg font-semibold">Affiliate Program</div>
      </div>

      <div className="p-4 sm:p-6 max-h-[calc(100dvh-120px)] overflow-auto">
        <div className="rounded-2xl bg-primary px-6 py-5 text-white">
          <div className="text-sm font-semibold">
            Affiliates Program Benefits
          </div>
          <div className="mt-2 text-sm leading-relaxed">
            Earn up to 1% for each user you will refer.
            <br />
            You will be paid while helping others.
            <br />
            You can withdraw your money.
          </div>
        </div>
      </div>
    </div>
  );
}
