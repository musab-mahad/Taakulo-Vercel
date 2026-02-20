"use client";

import Link from "next/link";
import { Eye, Pencil } from "lucide-react";
import { useManage } from "./ManageContext";

function money(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Number(n || 0));
}

export default function ManageOverview() {
  const { id, fundraiser } = useManage();

  const goal = Number(fundraiser.goalUsd || 0);
  const raised = Number(fundraiser.raisedUsd || 0);
  const percent =
    goal > 0 ? Math.min(100, Math.round((raised / goal) * 100)) : 0;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">{fundraiser.title}</h1>

      {/* Top card */}
      <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
        <div className="grid gap-6 lg:grid-cols-[280px_1fr_170px] lg:items-center">
          {/* image */}
          <div className="overflow-hidden rounded-2xl bg-muted">
            <img
              src={fundraiser.coverDataUrl || fundraiser.media?.[0] || "/"}
              alt={fundraiser.title}
              className="h-[180px] w-full object-cover"
              draggable={false}
            />
          </div>

          {/* details */}
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <span className="rounded-xl bg-primary px-5 py-2 text-sm font-semibold text-white">
                {fundraiser.status === "ACTIVE"
                  ? "Active"
                  : fundraiser.status === "PENDING"
                    ? "Pending"
                    : "Draft"}
              </span>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <div className="text-2xl font-semibold">{money(goal)}</div>
                <div className="text-fg-muted">Goal</div>
              </div>

              <div>
                <div className="text-2xl font-semibold">
                  {fundraiser.category || "—"}
                </div>
                <div className="text-fg-muted">Category</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={`/o/fundraisers/${id}/manage/edit`}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-bg px-6 py-3 text-sm font-semibold hover:bg-muted"
              >
                <Pencil className="h-4 w-4" />
                Edit
              </Link>

              <Link
                href={`/fundraisers/${id}`}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-bg px-6 py-3 text-sm font-semibold hover:bg-muted"
              >
                <Eye className="h-4 w-4" />
                View
              </Link>
            </div>
          </div>

          {/* progress ring */}
          <div className="flex justify-start lg:justify-end">
            <ProgressRing value={percent} />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-6 lg:grid-cols-3">
        <StatCard
          top={`+ ${money(2440)} USD`}
          value={`${money(raised)} USD`}
          label="Total Raised"
          foot="24Hrs"
        />
        <StatCard
          top="+ 3"
          value={`${fundraiser.donationsCount || 0}`}
          label="Donations"
          foot="24Hrs"
        />
        <StatCard
          top={`- ${money(6880)} USD`}
          value={`${money(Math.max(0, raised - 6880))} USD`}
          label="Balance"
          foot="24Hrs"
        />
      </div>
    </div>
  );
}

function StatCard({
  top,
  value,
  label,
  foot,
}: {
  top: string;
  value: string;
  label: string;
  foot: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-6">
      <div className="text-right text-sm font-semibold text-primary">{top}</div>
      <div className="mt-6 text-3xl font-semibold">{value}</div>
      <div className="mt-6 flex items-center justify-between text-sm text-fg-muted">
        <span className="font-semibold">{label}</span>
        <span className="font-semibold">{foot}</span>
      </div>
    </div>
  );
}

function ProgressRing({ value = 0 }: { value?: number }) {
  const size = 140;
  const stroke = 10;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;

  return (
    <div className="relative h-[140px] w-[140px]">
      <svg width={size} height={size}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="rgb(var(--border))"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="rgb(var(--primary))"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div className="text-xl font-semibold text-fg-muted">{value}%</div>
      </div>
    </div>
  );
}
