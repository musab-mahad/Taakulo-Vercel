"use client";

import { X } from "lucide-react";
import { useMemo } from "react";
import { useRouter } from "next/navigation";
import ModalShell from "./ModalShell";

type Donation = { name: string; amount: number; note?: string };
type SortMode = "recent" | "top";

const money = (n: number) =>
  "$" +
  new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(
    Number(n || 0),
  );

export default function DonationsModal({
  open,
  onClose,
  donations = [],
  fundraiser,
  sort = "recent",
  donateHref, // ✅ optional override (recommended)
}: {
  open: boolean;
  onClose: () => void;
  donations?: Donation[];
  fundraiser?: { id: string };
  sort?: SortMode;
  donateHref?: string;
}) {
  const router = useRouter();

  function handleDonate() {
    if (donateHref) return router.push(donateHref);
    if (!fundraiser?.id) return;
    router.push(`/v2/fundraisers/${fundraiser.id}/donate`);
  }

  const list = useMemo(() => {
    const arr = Array.isArray(donations) ? [...donations] : [];
    if (sort === "top") {
      arr.sort((a, b) => Number(b?.amount || 0) - Number(a?.amount || 0));
    }
    return arr;
  }, [donations, sort]);

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      contentClassName="w-full max-w-md"
    >
      <div className="w-full rounded-2xl bg-surface shadow-xl">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="font-semibold">
            {sort === "top" ? "Top donations" : "Donations"} ({list.length})
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-muted"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto px-5 py-4">
          <div className="space-y-4">
            {list.map((d, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border text-xs text-fg-muted">
                  🤝
                </div>

                <div className="flex-1">
                  <div className="text-sm font-medium">{d.name}</div>
                  <div className="mt-1 flex items-center justify-between gap-3 text-xs text-fg-muted">
                    <span className="font-semibold text-fg">
                      {money(d.amount)}
                    </span>
                    <span className="truncate max-w-[180px]">
                      {d.note || ""}
                    </span>
                  </div>
                </div>
              </div>
            ))}

            {list.length === 0 && (
              <div className="py-6 text-center text-sm text-fg-muted">
                No donations yet.
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-border p-5">
          <button
            type="button"
            onClick={handleDonate}
            className="w-full rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-white hover:opacity-95"
          >
            Donate now
          </button>
        </div>
      </div>
    </ModalShell>
  );
}
