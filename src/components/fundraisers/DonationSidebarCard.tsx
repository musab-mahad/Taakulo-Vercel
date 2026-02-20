"use client";

import { HandIcon as HandCoins, Star } from "lucide-react";
import { useMemo } from "react";
import { useRouter, useParams } from "next/navigation";

const money = (n: number) =>
  "$" + new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(n);

export default function DonationSidebarCard({
  raised = 0,
  goal = 0,
  donationsCount = 0,
  recent = [],
  fundraiser, // must include { id }
  onShare,
  onSeeAll,
  onSeeTop,
}: {
  raised?: number;
  goal?: number;
  donationsCount?: number;
  recent?: Array<{ name: string; amount: number; note?: string }>;
  fundraiser?: { id: string | number };
  onShare?: () => void;
  onSeeAll?: () => void;
  onSeeTop?: () => void;
}) {
  const router = useRouter();
  const params = useParams<{ locale?: string }>();
  const locale = params?.locale || "en";

  const pct = useMemo(() => {
    const r = Number(raised || 0);
    const g = Number(goal || 0);
    if (g <= 0) return 0;
    return Math.min(Math.round((r / g) * 100), 100);
  }, [raised, goal]);

  function handleDonate() {
    if (!fundraiser?.id) return;
    router.push(`/${locale}/fundraisers/${fundraiser.id}/donate`);
  }

  return (
    <aside className="rounded-2xl bg-surface lg:p-5 lg:shadow-sm lg:border lg:border-border">
      <div className="flex flex-col gap-3 lg:gap-3">
        <div className="order-1 lg:order-none mt-0 lg:mt-3 h-[5px] w-full rounded-full bg-primary-100">
          <div
            className="h-[5px] rounded-full bg-primary"
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="order-3 lg:order-none flex items-center justify-between text-sm text-fg-muted">
          <span className="font-semibold">
            {money(raised)} raised of {money(goal)} goal
          </span>
          <span>{donationsCount} donations</span>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-1">
        <button
          type="button"
          onClick={onShare}
          className="w-full rounded-lg bg-[#F6D06D] px-4 py-3 text-sm font-semibold text-black hover:opacity-95"
        >
          Share
        </button>

        <button
          type="button"
          onClick={handleDonate}
          className="w-full rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-white hover:opacity-95"
        >
          Donate now
        </button>
      </div>

      <div className="mt-5 space-y-4">
        {recent.map((d, i) => (
          <div key={i} className="flex items-start gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-full border border-border">
              <HandCoins className="h-4 w-4 text-fg-muted" />
            </div>
            <div className="flex-1 text-sm">
              <div className="font-medium">{d.name}</div>
              <div className="flex items-center justify-between text-xs text-fg-muted">
                <span>{money(d.amount)}</span>
                <span>{d.note}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={onSeeAll}
          className="rounded-lg border border-border bg-bg px-3 py-2 text-sm font-medium hover:bg-muted"
        >
          See all
        </button>

        <button
          type="button"
          onClick={onSeeTop}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-bg px-3 py-2 text-sm font-medium hover:bg-muted"
        >
          <Star className="h-4 w-4" />
          See top
        </button>
      </div>
    </aside>
  );
}
