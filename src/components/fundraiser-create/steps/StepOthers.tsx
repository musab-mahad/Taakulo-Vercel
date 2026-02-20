"use client";

import { useState } from "react";
import PublishFundraiserModal from "@/components/organizer/PublishFundraiserModal";

export default function StepOthers({
  data,
  onChange,
  onPrev,
  onSaveDraft,
  onPublish,
}: {
  data: any;
  onChange: (p: any) => void;
  onPrev: () => void;
  onSaveDraft: () => void;
  onPublish: () => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-8">
      <PublishFundraiserModal
        open={open}
        onClose={() => setOpen(false)}
        onSave={() => {
          setOpen(false);
          onPublish?.();
        }}
      />

      <div className="text-sm">
        <span className="font-semibold">Withdrawal Preferences:</span> Select
        your preferred payment method.
      </div>

      <div className="max-w-3xl space-y-6">
        <div>
          <div className="text-sm font-semibold">Preferred payment method</div>
          <select
            value={data.payoutMethod || ""}
            onChange={(e) => onChange({ payoutMethod: e.target.value })}
            className="mt-2 h-12 w-full rounded-lg border border-border bg-bg px-4 outline-none focus:border-primary"
          >
            <option value="">Select your payout method</option>
            <option value="EVC Plus">EVC Plus</option>
            <option value="ZAAD">ZAAD</option>
            <option value="eDahab">eDahab</option>
            <option value="Premier Bank">Premier Bank</option>
          </select>
        </div>

        <div>
          <div className="text-lg font-semibold">Primary Contact Details</div>

          <div className="mt-3 text-sm font-semibold text-fg-muted">
            Phone Number
          </div>

          <div className="mt-2 flex max-w-md gap-3">
            <input
              value={data.phoneCountry || "+254"}
              onChange={(e) => onChange({ phoneCountry: e.target.value })}
              className="h-12 w-24 rounded-lg border border-border bg-bg px-3 text-sm outline-none focus:border-primary"
            />
            <input
              value={data.phoneNumber || ""}
              onChange={(e) =>
                onChange({ phoneNumber: e.target.value.replace(/[^\d]/g, "") })
              }
              className="h-12 flex-1 rounded-lg border border-border bg-bg px-4 text-sm outline-none focus:border-primary"
              placeholder="745467080"
              inputMode="numeric"
            />
          </div>

          <div className="mt-2 text-xs text-fg-muted">
            Ensure your primary contact number is correct; we’ll call you to
            process your withdrawal.
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-4">
        <button
          onClick={onPrev}
          type="button"
          className="rounded-lg border border-primary bg-bg px-10 py-3 text-sm font-semibold text-primary hover:bg-primary-50"
        >
          Previous
        </button>

        <button
          onClick={onSaveDraft}
          type="button"
          className="rounded-lg bg-primary px-10 py-3 text-sm font-semibold text-white hover:opacity-95"
        >
          Save as draft
        </button>

        <button
          onClick={() => setOpen(true)}
          type="button"
          className="rounded-lg bg-primary px-10 py-3 text-sm font-semibold text-white hover:opacity-95"
        >
          Publish
        </button>
      </div>
    </div>
  );
}
