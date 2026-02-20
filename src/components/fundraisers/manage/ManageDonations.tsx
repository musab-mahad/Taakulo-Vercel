"use client";

import { Plus } from "lucide-react";
import { useManage } from "./ManageContext";

function money(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Number(n || 0));
}

const rows = [
  {
    date: "28-02-2024",
    donor: "Tamra Mahad",
    amount: 200,
    status: "Processed",
  },
  {
    date: "28-02-2024",
    donor: "Musab Mahad Haji",
    amount: 5500,
    status: "Processing",
  },
  {
    date: "28-02-2024",
    donor: "Anonymous",
    amount: 3150,
    status: "Processing",
  },
  {
    date: "28-02-2024",
    donor: "Ibrahim Omer",
    amount: 2000,
    status: "Processing",
  },
  {
    date: "28-02-2024",
    donor: "Sadia Abdullahi Ibrahim",
    amount: 100,
    status: "Processed",
  },
  { date: "28-02-2024", donor: "Anonymous", amount: 30, status: "Processed" },
  {
    date: "28-02-2024",
    donor: "Salma Jamal Haji",
    amount: 5,
    status: "Processed",
  },
  { date: "28-02-2024", donor: "Anonymous", amount: 300, status: "Processed" },
];

const cx = (...a: Array<string | false | null | undefined>) =>
  a.filter(Boolean).join(" ");

export default function ManageDonations() {
  const { fundraiser } = useManage();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-3xl font-semibold">Donations</h1>

        <button className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white hover:opacity-95">
          <Plus className="h-5 w-5" />
          Add Donation
        </button>
      </div>

      {/* summary */}
      <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
        <div className="grid gap-6 lg:grid-cols-3">
          <Summary
            label="Total"
            sub={`${fundraiser.donationsCount || 53} Donations`}
            value={money(fundraiser.raisedUsd || 12320)}
            ring="primary"
          />
          <Summary
            label="Finished"
            sub="47 Donations"
            value={money(10800)}
            ring="sky"
          />
          <Summary
            label="Processing"
            sub="6 Donations"
            value={money(1520)}
            ring="amber"
          />
        </div>
      </div>

      {/* table */}
      <div className="overflow-hidden rounded-2xl border border-border bg-surface">
        <div className="overflow-x-auto">
          <table className="min-w-[720px] w-full text-sm">
            <thead className="bg-muted/60">
              <tr className="text-left">
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 font-semibold">Donor</th>
                <th className="px-6 py-4 font-semibold">Amount</th>
                <th className="px-6 py-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="border-t border-border">
                  <td className="px-6 py-4">{r.date}</td>
                  <td className="px-6 py-4">{r.donor}</td>
                  <td className="px-6 py-4 font-semibold">{money(r.amount)}</td>
                  <td className="px-6 py-4">
                    <span
                      className={cx(
                        "inline-flex rounded-lg px-4 py-2 text-xs font-semibold",
                        r.status === "Processed"
                          ? "bg-primary text-white"
                          : "bg-amber-500 text-black",
                      )}
                    >
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Summary({
  label,
  sub,
  value,
  ring,
}: {
  label: string;
  sub: string;
  value: string;
  ring: "primary" | "sky" | "amber";
}) {
  const ringClass =
    ring === "primary"
      ? "border-primary text-primary"
      : ring === "sky"
        ? "border-sky-400 text-sky-500"
        : "border-amber-400 text-amber-500";

  return (
    <div className="flex items-center gap-4 rounded-2xl border border-border bg-bg p-5">
      <div
        className={cx(
          "grid h-14 w-14 place-items-center rounded-full border-2",
          ringClass,
        )}
      >
        ●●
      </div>

      <div>
        <div className="text-lg font-semibold">{label}</div>
        <div className="text-sm text-fg-muted">{sub}</div>
        <div className="mt-1 text-sm font-semibold">{value}</div>
      </div>
    </div>
  );
}
