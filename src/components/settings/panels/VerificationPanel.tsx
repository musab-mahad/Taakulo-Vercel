"use client";

import { useState } from "react";
import { BadgeCheck, Camera } from "lucide-react";

const cx = (...a: Array<string | false | null | undefined>) =>
  a.filter(Boolean).join(" ");

export default function VerificationPanel() {
  const [tab, setTab] = useState<"photo" | "id">("photo");
  const [note, setNote] = useState("");

  function submit() {
    alert("Submitted verification (demo). Stored later in backend.");
  }

  return (
    <div>
      <div className="flex items-center gap-3 border-b border-border px-6 py-5">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15">
          <BadgeCheck className="h-5 w-5" />
        </span>
        <div className="text-lg font-semibold">Verification</div>
      </div>

      <div className="p-6">
        <div className="text-sm font-semibold">Verification Documents</div>

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setTab("photo")}
            className={cx(
              "rounded-xl border px-4 py-2 text-sm font-semibold transition",
              tab === "photo"
                ? "border-primary bg-primary-50 text-primary"
                : "border-border bg-bg hover:bg-muted",
            )}
          >
            Your Photo
          </button>
          <button
            type="button"
            onClick={() => setTab("id")}
            className={cx(
              "rounded-xl border px-4 py-2 text-sm font-semibold transition",
              tab === "id"
                ? "border-primary bg-primary-50 text-primary"
                : "border-border bg-bg hover:bg-muted",
            )}
          >
            Passport or National ID
          </button>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <UploadBox label={tab === "photo" ? "Your Photo" : "Passport / ID"} />
          <UploadBox label="Passport or National ID" />
        </div>

        <div className="mt-6">
          <div className="text-sm font-semibold">Additional Information</div>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="mt-3 min-h-[120px] w-full rounded-2xl border border-border bg-bg p-4 text-sm outline-none focus:border-primary"
            placeholder="Please share why your account should be verified."
          />
          <div className="mt-2 text-xs text-fg-muted">
            Please attach your photo and your Passport or National ID.
          </div>

          <div className="mt-5 flex justify-end">
            <button
              type="button"
              onClick={submit}
              className="rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-white hover:opacity-95"
            >
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function UploadBox({ label }: { label: string }) {
  return (
    <div className="rounded-2xl border border-border bg-bg p-5">
      <div className="text-sm font-semibold">{label}</div>
      <div className="mt-4 grid h-40 place-items-center rounded-2xl bg-muted">
        <div className="grid place-items-center text-fg-muted">
          <Camera className="h-7 w-7" />
        </div>
      </div>
      <div className="mt-3 text-xs text-fg-muted">
        Upload UI will be wired later.
      </div>
    </div>
  );
}
