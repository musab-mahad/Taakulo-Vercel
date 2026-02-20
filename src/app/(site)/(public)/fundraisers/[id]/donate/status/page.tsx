"use client";

import { useMemo } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";

import { getPublicFundraiserById } from "@/store/fundraisers.store";
import { getDonations } from "@/store/donations.store";

const money = (n: number) =>
  "$" +
  new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(
    Number(n || 0),
  );
const PROCESSING_FEE_RATE = 0.03;

function getProcessingFee(d: any) {
  // prefer stored value if exists
  const direct =
    d?.processingFeeUsd ??
    d?.processingFeeUsd ?? // old key
    d?.feeUsd;

  if (direct != null && !Number.isNaN(Number(direct))) return Number(direct);

  // fallback compute: if you stored totalPaidUsd, derive it
  const amount = Number(d?.amountUsd || 0);
  const total = Number(d?.totalPaidUsd || 0);

  // if donor paid fee (coverFee), total should be amount + fee
  if (total > 0 && total >= amount) return Math.max(0, total - amount);

  // else fee is 3% of amount (deducted from fundraiser side)
  return amount * PROCESSING_FEE_RATE;
}
function SuccessAnim() {
  return (
    <div className="relative grid place-items-center">
      <div className="absolute h-28 w-28 animate-[pop_700ms_ease-out_1] rounded-full bg-primary/10" />
      <div className="absolute h-24 w-24 animate-[pulseSoft_1400ms_ease-in-out_infinite] rounded-full bg-primary/10" />

      <div className="pointer-events-none absolute inset-0">
        {Array.from({ length: 10 }).map((_, i) => (
          <span
            key={i}
            className="absolute h-2 w-2 rounded-full bg-primary/25 animate-[floatUp_1600ms_ease-in-out_infinite]"
            style={{
              left: `${10 + i * 8}%`,
              top: `${55 + (i % 3) * 8}%`,
              animationDelay: `${i * 90}ms`,
            }}
          />
        ))}
      </div>

      <div className="grid h-16 w-16 place-items-center rounded-full bg-primary/10 ring-1 ring-primary/20">
        <CheckCircle2 className="h-10 w-10 text-primary" />
      </div>

      <style>{`
        @keyframes pop {
          0% { transform: scale(0.85); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes pulseSoft {
          0%, 100% { transform: scale(1); opacity: 0.55; }
          50% { transform: scale(1.06); opacity: 0.85; }
        }
        @keyframes floatUp {
          0%, 100% { transform: translateY(0); opacity: 0.25; }
          50% { transform: translateY(-10px); opacity: 0.65; }
        }
      `}</style>
    </div>
  );
}

export default function DonateStatusPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const sp = useSearchParams();
  const donationId = sp?.get("d");

  const fundraiser = useMemo(
    () => (id ? getPublicFundraiserById(id) : null),
    [id],
  );

  const donation = useMemo(() => {
    if (!donationId) return null;
    return (
      getDonations().find((x: any) => String(x.id) === String(donationId)) ||
      null
    );
  }, [donationId]);

  if (!id) return null;

  if (!fundraiser) {
    return (
      <section className="rounded-2xl border border-border bg-surface p-10 text-center">
        <div className="text-xl font-semibold">Fundraiser not found</div>
      </section>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="rounded-[28px] border border-border bg-surface shadow-sm overflow-hidden">
        <div className="border-b border-border p-5">
          <div className="text-xs text-fg-muted">Donation</div>
          <div className="mt-1 text-xl font-semibold">{fundraiser.title}</div>
        </div>

        <div className="p-6 text-center space-y-4">
          <div className="flex justify-center">
            <SuccessAnim />
          </div>

          <div className="text-primary text-base font-semibold">
            Donation Pending Approval.
          </div>

          <div className="mx-auto max-w-md text-sm text-fg-muted leading-relaxed">
            You will receive a notification once it has been approved. If
            approved, you’ll receive confirmation. If not, we’ll notify you of
            any issues.
          </div>

          {donation ? (
            <div className="mx-auto mt-2 max-w-sm rounded-2xl border border-border bg-bg p-4 text-left">
              <div className="text-sm font-semibold mb-3">Receipt (demo)</div>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between text-fg-muted">
                  <span>Donation</span>
                  <span className="text-fg">{money(donation.amountUsd)}</span>
                </div>

                <div className="flex items-center justify-between text-fg-muted">
                  <span>Processing fee (3%)</span>
                  <span className="text-fg">
                    {money(getProcessingFee(donation))}
                  </span>
                </div>

                <div className="mt-2 border-t border-border pt-3 flex items-center justify-between">
                  <span className="font-semibold">Total paid</span>
                  <span className="text-lg font-semibold">
                    {money(donation.totalPaidUsd)}
                  </span>
                </div>

                <div className="mt-2 text-xs text-fg-muted">
                  Fundraiser receives:{" "}
                  <span className="font-semibold text-fg">
                    {money(donation.netToFundraiserUsd)}
                  </span>
                </div>
              </div>
            </div>
          ) : null}

          <div className="pt-2 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => router.replace(`/fundraisers/${id}`)}
              className="rounded-2xl bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95"
            >
              Back to fundraiser
            </button>

            <button
              type="button"
              onClick={() => router.replace(`/`)}
              className="rounded-2xl border border-border bg-bg px-5 py-2.5 text-sm font-semibold hover:bg-muted"
            >
              Go home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
