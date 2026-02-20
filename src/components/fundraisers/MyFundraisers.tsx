"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus, Pencil, Trash2, Eye, Gauge, Lock } from "lucide-react";

import { getAuth } from "@/store/auth";
import {
  deleteFundraiser,
  getAllFundraisers,
  getFundraisersByOwnerEmail,
  getOtherFundraisers,
  patchFundraiser,
  isSeedFundraiser,
} from "@/store/fundraisers.store";

const cx = (...a: Array<string | false | null | undefined>) =>
  a.filter(Boolean).join(" ");

function money(n: any) {
  const num = Number(n || 0);
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(num);
}

function statusBadge(status: string) {
  if (status === "DRAFT") return "bg-slate-700";
  if (status === "PENDING") return "bg-amber-500";
  if (status === "ACTIVE") return "bg-emerald-600";
  return "bg-slate-700";
}

export default function MyFundraisers() {
  const router = useRouter();

  const auth = getAuth();
  const isAdmin = auth?.user?.role === "ADMIN";
  const meEmail = String(auth?.user?.email || "").toLowerCase();

  const [mine, setMine] = useState<any[]>([]);
  const [others, setOthers] = useState<any[]>([]);

  function reload() {
    const seed = getAllFundraisers().filter((x: any) => isSeedFundraiser(x.id));
    const myLocal = meEmail ? getFundraisersByOwnerEmail(meEmail) : [];
    setMine([...seed, ...myLocal]);

    if (isAdmin) setOthers(getOtherFundraisers(meEmail));
    else setOthers([]);
  }

  useEffect(() => {
    reload();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const hasAnyMine = useMemo(() => mine.length > 0, [mine]);
  const hasAnyOthers = useMemo(() => others.length > 0, [others]);

  return (
    <section className="space-y-8">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">My fundraisers</h1>
          <div className="mt-1 text-sm text-fg-muted">
            Only your fundraisings appear here (plus the sample).
          </div>
        </div>

        <button
          type="button"
          onClick={() => router.push("/o/fundraisers/new")}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white hover:opacity-95"
        >
          <Plus className="h-5 w-5" />
          New fundraiser
        </button>
      </div>

      <div className="space-y-5">
        {mine.map((x) => (
          <FundraiserRow key={x.id} x={x} isAdmin={isAdmin} onReload={reload} />
        ))}

        {!hasAnyMine && (
          <div className="rounded-2xl border border-border bg-surface p-10 text-center text-fg-muted">
            No fundraisers yet. Click{" "}
            <span className="font-semibold text-fg">New fundraiser</span> to
            create one.
          </div>
        )}
      </div>

      {isAdmin && (
        <section className="space-y-5 pt-2">
          <div>
            <h2 className="text-xl font-semibold">Manage fundraisings</h2>
            <div className="mt-1 text-sm text-fg-muted">
              Review and activate other organizers’ fundraising.
            </div>
          </div>

          <div className="space-y-5">
            {others.map((x) => (
              <AdminRow key={x.id} x={x} onReload={reload} />
            ))}

            {!hasAnyOthers && (
              <div className="rounded-2xl border border-border bg-surface p-10 text-center text-fg-muted">
                No other fundraising found.
              </div>
            )}
          </div>
        </section>
      )}
    </section>
  );
}

function FundraiserRow({
  x,
  isAdmin,
  onReload,
}: {
  x: any;
  isAdmin: boolean;
  onReload: () => void;
}) {
  const router = useRouter();
  const seed = isSeedFundraiser(x.id);

  const goal = Number(x.goalUsd || 0);
  const raised = Number(x.raisedUsd || 0);
  const percent =
    goal > 0 ? Math.min(100, Math.round((raised / goal) * 100)) : 0;

  return (
    <div className="rounded-2xl border border-border bg-surface p-4 sm:p-6">
      <div className="grid gap-5 lg:grid-cols-[260px_1fr_180px] lg:items-center">
        <div className="relative overflow-hidden rounded-xl bg-muted">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={x.coverDataUrl || x.media?.[0] || "/"}
            alt={x.title}
            className="h-[150px] w-full object-cover"
          />

          <div className="absolute left-3 top-3 flex items-center gap-2">
            <span
              className={cx(
                "rounded-lg px-3 py-1 text-xs font-semibold text-white",
                statusBadge(x.status),
              )}
            >
              {x.status === "DRAFT"
                ? "Draft"
                : x.status === "PENDING"
                  ? "Pending"
                  : "Active"}
            </span>

            {seed && (
              <span className="inline-flex items-center gap-1 rounded-lg bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                <Lock className="h-3.5 w-3.5" />
                Sample
              </span>
            )}
          </div>
        </div>

        <div className="space-y-3">
          <div className="text-xl font-semibold">{x.title}</div>

          <div className="text-fg-muted font-semibold">
            {money(raised)} raised of {money(goal)} Goal
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {x.status === "ACTIVE" ? (
              <>
                {!seed && (
                  <button
                    type="button"
                    onClick={() => router.push(`/o/fundraisers/${x.id}/manage`)}
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-5 py-2 text-sm font-semibold hover:bg-muted"
                  >
                    <Gauge className="h-4 w-4" />
                    Manage
                  </button>
                )}

                <Link
                  href={`/fundraisers/${x.id}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-5 py-2 text-sm font-semibold hover:bg-muted"
                >
                  <Eye className="h-4 w-4" />
                  View
                </Link>

                {!seed && (
                  <button
                    type="button"
                    onClick={() => {
                      deleteFundraiser(x.id);
                      onReload();
                    }}
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-5 py-2 text-sm font-semibold hover:bg-muted"
                  >
                    <Trash2 className="h-4 w-4 text-red-500" />
                    <span className="text-red-500">Delete</span>
                  </button>
                )}
              </>
            ) : (
              <>
                {!seed && (
                  <button
                    type="button"
                    onClick={() => router.push(`/o/fundraisers/${x.id}/edit`)}
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-5 py-2 text-sm font-semibold hover:bg-muted"
                  >
                    <Pencil className="h-4 w-4 text-primary" />
                    <span className="text-primary">Edit</span>
                  </button>
                )}

                {!seed && (
                  <button
                    type="button"
                    onClick={() => {
                      patchFundraiser(x.id, { status: "PENDING" });
                      onReload();
                    }}
                    className={cx(
                      "inline-flex items-center gap-2 rounded-lg px-5 py-2 text-sm font-semibold",
                      x.status === "PENDING"
                        ? "cursor-not-allowed bg-slate-500 text-white opacity-60"
                        : "bg-primary text-white hover:opacity-95",
                    )}
                    disabled={x.status === "PENDING"}
                  >
                    Publish
                  </button>
                )}

                {!seed && x.status === "PENDING" && isAdmin && (
                  <button
                    type="button"
                    onClick={() => {
                      patchFundraiser(x.id, { status: "ACTIVE" });
                      onReload();
                    }}
                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:opacity-95"
                  >
                    Make Active
                  </button>
                )}

                {!seed && (
                  <button
                    type="button"
                    onClick={() => {
                      deleteFundraiser(x.id);
                      onReload();
                    }}
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-5 py-2 text-sm font-semibold hover:bg-muted"
                  >
                    <Trash2 className="h-4 w-4 text-red-500" />
                    <span className="text-red-500">Delete</span>
                  </button>
                )}

                {seed && (
                  <Link
                    href={`/fundraisers/${x.id}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-5 py-2 text-sm font-semibold hover:bg-muted"
                  >
                    <Eye className="h-4 w-4" />
                    View
                  </Link>
                )}
              </>
            )}
          </div>
        </div>

        <div className="flex justify-start lg:justify-end">
          <ProgressRing value={percent} />
        </div>
      </div>
    </div>
  );
}

function AdminRow({ x, onReload }: { x: any; onReload: () => void }) {
  const goal = Number(x.goalUsd || 0);
  const raised = Number(x.raisedUsd || 0);
  const percent =
    goal > 0 ? Math.min(100, Math.round((raised / goal) * 100)) : 0;

  return (
    <div className="rounded-2xl border border-border bg-surface p-4 sm:p-6">
      <div className="grid gap-5 lg:grid-cols-[260px_1fr_180px] lg:items-center">
        <div className="relative overflow-hidden rounded-xl bg-muted">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={x.coverDataUrl || x.media?.[0] || "/"}
            alt={x.title}
            className="h-[150px] w-full object-cover"
          />
          <div className="absolute left-3 top-3 flex items-center gap-2">
            <span
              className={cx(
                "rounded-lg px-3 py-1 text-xs font-semibold text-white",
                statusBadge(x.status),
              )}
            >
              {x.status === "DRAFT"
                ? "Draft"
                : x.status === "PENDING"
                  ? "Pending"
                  : "Active"}
            </span>
          </div>
        </div>

        <div className="space-y-3">
          <div className="text-xl font-semibold">{x.title}</div>

          <div className="text-sm text-fg-muted">
            Organizer:{" "}
            <span className="font-semibold text-fg">
              {x.createdByName || x.createdBy}
            </span>
          </div>

          <div className="text-fg-muted font-semibold">
            {money(raised)} raised of {money(goal)} Goal
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href={`/fundraisers/${x.id}`}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-5 py-2 text-sm font-semibold hover:bg-muted"
            >
              <Eye className="h-4 w-4" />
              View
            </Link>

            {x.status === "PENDING" && (
              <button
                type="button"
                onClick={() => {
                  patchFundraiser(x.id, { status: "ACTIVE" });
                  onReload();
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:opacity-95"
              >
                Make Active
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                deleteFundraiser(x.id);
                onReload();
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-5 py-2 text-sm font-semibold hover:bg-muted"
            >
              <Trash2 className="h-4 w-4 text-red-500" />
              <span className="text-red-500">Delete</span>
            </button>
          </div>
        </div>

        <div className="flex justify-start lg:justify-end">
          <ProgressRing value={percent} />
        </div>
      </div>
    </div>
  );
}

function ProgressRing({ value = 0 }: { value: number }) {
  const size = 120;
  const stroke = 10;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;

  return (
    <div className="relative h-[120px] w-[120px]">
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
        <div className="text-lg font-semibold text-fg-muted">{value}%</div>
      </div>
    </div>
  );
}
