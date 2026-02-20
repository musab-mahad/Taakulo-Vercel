"use client";

import { Eye } from "lucide-react";

function money(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(Number(n || 0));
}

const rows = [
  {
    date: "15 May 2024",
    amount: 300,
    method: "Premier Bank",
    status: "Processing",
  },
  { date: "10 March 2024", amount: 300, method: "EVC Plus", status: "Failed" },
  {
    date: "10 January 2024",
    amount: 300,
    method: "Paypal",
    status: "Completed",
  },
];

export default function ManageWithdrawals() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">Withdrawals</h1>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-fg-muted font-semibold">Balance</div>
          <div className="text-4xl font-semibold">{money(5440)}</div>
        </div>

        <button className="rounded-full bg-black px-8 py-3 text-sm font-semibold text-white">
          Withdraw
        </button>
      </div>

      <div>
        <div className="text-xl font-semibold">Withdrawals history</div>

        <div className="mt-4 overflow-hidden rounded-2xl border border-border bg-surface">
          <div className="overflow-x-auto">
            <table className="min-w-[720px] w-full text-sm">
              <thead className="bg-muted/60">
                <tr className="text-left">
                  <th className="px-6 py-4 font-semibold">DATE</th>
                  <th className="px-6 py-4 font-semibold">AMOUNT</th>
                  <th className="px-6 py-4 font-semibold">METHOD</th>
                  <th className="px-6 py-4 font-semibold">STATUS</th>
                  <th className="px-6 py-4 font-semibold"></th>
                </tr>
              </thead>

              <tbody>
                {rows.map((r, i) => (
                  <tr key={i} className="border-t border-border">
                    <td className="px-6 py-4">{r.date}</td>
                    <td className="px-6 py-4 font-semibold">
                      {money(r.amount)}
                    </td>
                    <td className="px-6 py-4">{r.method}</td>
                    <td className="px-6 py-4">{r.status}</td>
                    <td className="px-6 py-4">
                      {r.status === "Failed" ? (
                        <button className="rounded-lg border border-amber-500 bg-amber-100 px-5 py-2 text-sm font-semibold text-amber-700">
                          Try again
                        </button>
                      ) : (
                        <button className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-5 py-2 text-sm font-semibold hover:bg-muted">
                          <Eye className="h-4 w-4" />
                          View details
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
