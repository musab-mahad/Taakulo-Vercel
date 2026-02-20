"use client";

import { useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import { getPublicFundraiserById } from "@/store/fundraisers.store";
import {
  getDonationDraft,
  setDonationDraft,
} from "@/store/donationDraft.store";
import { getAuth } from "@/store/auth";

import { IconWaafiPay } from "@/components/donations/PaymentMethodIcons";

const PROCESSING_FEE_RATE = 0.03;

type Method = "WAAFI";

const money = (n: number) =>
  "$" +
  new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(
    Number(n || 0),
  );

function calc({ amount, coverFee }: { amount: string; coverFee: boolean }) {
  const donationAmount = Math.max(0, Number(amount || 0));
  const processingFee = donationAmount * PROCESSING_FEE_RATE;

  const donorPays = coverFee ? donationAmount + processingFee : donationAmount;
  const netToFundraiser = coverFee
    ? donationAmount
    : Math.max(0, donationAmount - processingFee);

  return { donationAmount, processingFee, donorPays, netToFundraiser };
}

export default function DonateStartPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const fundraiser = useMemo(
    () => (id ? getPublicFundraiserById(id) : null),
    [id],
  );
  useMemo(() => getAuth(), []);

  const saved = useMemo(() => (id ? getDonationDraft(id) : null), [id]);

  const [amount, setAmount] = useState<string>(saved?.amount ?? "5");
  const [coverFee, setCoverFee] = useState<boolean>(
    saved?.coverFee ?? true, // ✅ default checked
  );
  const [anonymous, setAnonymous] = useState<boolean>(!!saved?.anonymous);

  // ✅ Waafi only (always selected)
  const method: Method = "WAAFI";

  const isActive = fundraiser?.status === "ACTIVE";

  const fees = useMemo(() => calc({ amount, coverFee }), [amount, coverFee]);

  if (!id) return null;

  if (!fundraiser) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-6">
        <div className="text-lg font-semibold">Fundraiser not found</div>
      </div>
    );
  }

  if (!isActive) {
    const label =
      fundraiser.status === "PENDING"
        ? "Pending approval"
        : fundraiser.status === "DRAFT"
          ? "Draft"
          : "Not active";

    return (
      <div className="mx-auto max-w-2xl">
        <div className="rounded-[28px] border border-border bg-surface shadow-sm overflow-hidden">
          <div className="border-b border-border p-5">
            <div className="text-xs text-fg-muted">Donation</div>
            <div className="mt-1 text-xl font-semibold">{fundraiser.title}</div>
          </div>

          <div className="p-6 space-y-4">
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-800">
              <div className="font-semibold">
                This fundraiser is not active.
              </div>
              <div className="mt-1 text-sm">
                Status: <span className="font-semibold">{label}</span>
                <br />
                Donations are allowed only when it becomes{" "}
                <span className="font-semibold">Active</span>.
              </div>
            </div>

            <button
              type="button"
              onClick={() => router.replace(`/fundraiser/${id}`)}
              className="w-full rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-white hover:opacity-95"
            >
              Back to fundraiser
            </button>
          </div>
        </div>
      </div>
    );
  }

  function goNext() {
    // ✅ keep tipUsd in draft if other pages expect it, but force to "0"
    setDonationDraft(id, {
      amount,
      tipUsd: "0",
      coverFee,
      anonymous,
      method,
    });
    router.push(`/fundraisers/${id}/donate/pay`);
  }

  const canContinue = fees.donationAmount > 0;

  return (
    <div className="mx-auto max-w-2xl">
      <div className="rounded-[28px] border border-border bg-surface shadow-sm overflow-hidden">
        <div className="border-b border-border p-5">
          <div className="text-xs text-fg-muted">You’re supporting</div>
          <div className="mt-1 text-xl font-semibold">{fundraiser.title}</div>
        </div>

        <div className="p-5 space-y-6">
          {/* Amount */}
          <div>
            <div className="text-sm font-semibold">Enter your donation</div>
            <div className="mt-2 flex items-stretch gap-3 rounded-2xl border border-border bg-bg px-4 py-3">
              <div className="flex flex-col justify-center leading-tight">
                <div className="text-lg font-semibold">$</div>
                <div className="text-xs font-semibold text-fg-muted">USD</div>
              </div>

              <input
                value={amount}
                onChange={(e) =>
                  setAmount(e.target.value.replace(/[^\d.]/g, ""))
                }
                inputMode="decimal"
                className="ml-auto w-44 bg-transparent text-right text-3xl font-semibold outline-none"
                placeholder="5.00"
              />
            </div>

            <div className="mt-2 text-xs text-fg-muted">
              Processing fee is <span className="font-semibold">3%</span>. If
              you don’t tick “Add transaction fee”, it will be deducted from the
              donation amount.
            </div>
          </div>

          {/* Payment method (moved up, Waafi only) */}
          <div className="space-y-3">
            <div className="text-sm font-semibold">Payment method</div>

            <div className="flex w-full items-center gap-3 rounded-2xl border border-primary bg-primary-50 px-4 py-4">
              <span className="relative h-5 w-5 rounded-full border border-primary grid place-items-center">
                <span className="h-2.5 w-2.5 rounded-full bg-primary" />
              </span>

              <div className="flex-1">
                <IconWaafiPay />
              </div>
            </div>
          </div>

          {/* Checkboxes */}
          <div className="rounded-2xl border border-border bg-bg p-4 space-y-2">
            <label className="flex items-center gap-3 text-sm">
              <input
                type="checkbox"
                checked={anonymous}
                onChange={(e) => setAnonymous(e.target.checked)}
                className="h-4 w-4"
              />
              Do not display my name publicly.
            </label>

            <label className="flex items-center gap-3 text-sm">
              <input
                type="checkbox"
                checked={coverFee}
                onChange={(e) => setCoverFee(e.target.checked)}
                className="h-4 w-4"
              />
              Add transaction fee (pay extra so donation is not deducted)
              <span className="ml-auto text-xs text-fg-muted">+3%</span>
            </label>
          </div>

          {/* Summary */}
          <div className="rounded-2xl border border-border bg-bg p-4">
            <div className="text-sm font-semibold mb-3">Your Donation</div>

            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between text-fg-muted">
                <span>Donation amount</span>
                <span className="text-fg">{money(fees.donationAmount)}</span>
              </div>

              <div className="flex items-center justify-between text-fg-muted">
                <span>Processing fee (3%)</span>
                <span className="text-fg">{money(fees.processingFee)}</span>
              </div>

              <div className="mt-2 border-t border-border pt-3 flex items-center justify-between">
                <span className="font-semibold">Total due today</span>
                <span className="text-lg font-semibold">
                  {money(fees.donorPays)}
                </span>
              </div>

              <div className="mt-2 text-xs text-fg-muted">
                Fundraiser receives:{" "}
                <span className="font-semibold text-fg">
                  {money(fees.netToFundraiser)}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            disabled={!canContinue}
            onClick={goNext}
            className={`w-full rounded-2xl px-4 py-3 text-sm font-semibold transition
              ${canContinue ? "bg-primary text-white hover:opacity-95" : "bg-muted text-fg-muted cursor-not-allowed"}`}
          >
            Continue
          </button>

          <div className="text-[12px] text-fg-muted leading-relaxed">
            By continuing, you agree to Taakulo’s terms and privacy.
          </div>
        </div>
      </div>
    </div>
  );
}
