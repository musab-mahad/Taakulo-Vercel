"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { getAuth } from "@/store/auth";
import {
  getDonationsByEmail,
  onDonationsChange,
} from "@/store/donations.store";
import { getPublicFundraiserById } from "@/store/fundraisers.store";

type Donation = {
  id: string;
  fundraiserId: string;
  amountUsd: number;
  createdAt: number;
  title: string;
  img: string;
};

function money(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Number(n || 0));
}

function timeAgo(ms?: number) {
  if (!ms) return "";
  const diff = Date.now() - ms;
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} hr ago`;
  const days = Math.floor(hrs / 24);
  return `${days} days ago`;
}

export default function MyDonationsPage() {
  const router = useRouter();
  const auth = getAuth();
  const me = auth?.user ?? null;

  const [list, setList] = useState<any[]>([]);

  function reload() {
    setList(getDonationsByEmail(me?.email));
  }

  useEffect(() => {
    reload();
    const off = onDonationsChange?.(() => reload());
    return () => off?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const rows: Donation[] = useMemo(() => {
    return list.map((d) => {
      const f = getPublicFundraiserById(d.fundraiserId);
      return {
        ...d,
        title: f?.title || "Fundraiser",
        img:
          f?.coverDataUrl || f?.media?.[0] || "https://picsum.photos/1200/700",
      };
    });
  }, [list]);

  // 🔐 auth guard
  useEffect(() => {
    if (!me) router.replace("/login?from=/donations");
  }, [me, router]);

  if (!me) return null;

  return (
    <section className="space-y-6">
      <div className="flex items-end justify-between gap-3">
        <h1 className="text-3xl font-semibold tracking-tight">
          Donations you’ve made
        </h1>

        <button
          onClick={() => router.push("/search")}
          className="rounded-xl border border-border bg-surface px-4 py-2 text-sm font-semibold hover:bg-muted"
        >
          Explore Fundraisings
        </button>
      </div>

      {rows.length === 0 ? (
        <div className="rounded-2xl border border-border bg-surface p-10 text-center">
          <div className="text-lg font-semibold">No donations yet</div>
          <div className="mt-2 text-sm text-fg-muted">
            Donate to a fundraising and it will appear here.
          </div>

          <button
            onClick={() => router.push("/search")}
            className="mt-6 rounded-xl bg-primary px-7 py-3 text-sm font-semibold text-white hover:opacity-95"
          >
            Find a Fundraising
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map((d) => (
            <div
              key={d.id}
              className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm"
            >
              <div className="relative h-44 bg-muted">
                <img
                  src={d.img}
                  alt={d.title}
                  className="h-full w-full object-cover"
                  draggable={false}
                />
              </div>

              <div className="space-y-2 p-5">
                <div className="text-sm font-semibold">{d.title}</div>

                <div className="text-xs text-fg-muted">
                  {money(d.amountUsd)} donated • {timeAgo(d.createdAt)}
                </div>

                <div className="pt-3">
                  <Link
                    href={`/fundraisers/${d.fundraiserId}`}
                    className="inline-flex w-full items-center justify-center rounded-xl border border-border bg-bg px-4 py-2 text-sm font-semibold hover:bg-muted"
                  >
                    View
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
