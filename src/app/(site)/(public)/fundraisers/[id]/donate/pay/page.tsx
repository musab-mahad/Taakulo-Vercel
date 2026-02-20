"use client";

import { useMemo, useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Loader2, ShieldCheck } from "lucide-react";

import { getPublicFundraiserById } from "@/store/fundraisers.store";
import {
  getDonationDraft,
  clearDonationDraft,
} from "@/store/donationDraft.store";
import { createDonation } from "@/store/donations.store";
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

function getMethodDetails() {
  return {
    title: "Waafi Pay",
    lines: [
      { k: "Receiver", v: "Taakulo" },
      { k: "Number", v: "+252 61 000 0000" },
      { k: "Reference", v: "Use fundraiser ID" },
    ],
  };
}

export default function DonatePayPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const fundraiser = useMemo(
    () => (id ? getPublicFundraiserById(id) : null),
    [id],
  );
  const draft = useMemo(() => (id ? getDonationDraft(id) : null), [id]);

  const auth = useMemo(() => getAuth(), []);
  const defaultName = auth?.user?.name || "Donor";

  useEffect(() => {
    if (!id) return;
    if (!draft) router.replace(`/fundraiser/${id}/donate`);
  }, [id, draft, router]);

  useEffect(() => {
    if (!id) return;
    if (fundraiser && fundraiser.status !== "ACTIVE") {
      router.replace(`/fundraiser/${id}`);
    }
  }, [id, fundraiser, router]);

  if (!id) return null;
  if (!draft) return null;

  const amount = draft.amount ?? "0";
  const coverFee = !!draft.coverFee;
  const anonymous = !!draft.anonymous;
  const method: Method = "WAAFI";

  const fees = useMemo(() => calc({ amount, coverFee }), [amount, coverFee]);
  const details = getMethodDetails();

  const [processing, setProcessing] = useState(false);

  async function confirmDonated() {
    if (processing) return;
    setProcessing(true);

    await new Promise((r) => setTimeout(r, 2000));

    const donation = createDonation({
      fundraiserId: id,
      amountUsd: fees.donationAmount,
      tipUsd: 0, // ✅ no tip
      coverFee,
      method,
      isAnonymous: anonymous,
      name: anonymous ? "Anonymous" : defaultName,
      donorEmail: auth?.user?.email,
    });

    clearDonationDraft(id);
    setProcessing(false);

    router.replace(
      `/fundraisers/${id}/donate/status?d=${encodeURIComponent(String((donation as any).id))}`,
    );
  }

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
          <div className="text-xs text-fg-muted">Donate</div>
          <div className="mt-1 text-xl font-semibold">{fundraiser.title}</div>
        </div>

        <div className="p-5 space-y-6">
          <div className="rounded-2xl border border-border bg-bg p-4">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="text-sm font-semibold">Payment method</div>
                <div className="mt-3">
                  <IconWaafiPay />
                </div>
              </div>

              <div className="text-right">
                <div className="text-xs text-fg-muted">You pay</div>
                <div className="text-lg font-semibold">
                  {money(fees.donorPays)}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-bg p-4">
            <div className="text-sm font-semibold">{details.title}</div>
            <div className="mt-3 space-y-2 text-sm">
              {details.lines.map((x, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="text-fg-muted">{x.k}</div>
                  <div className="font-semibold">{x.v}</div>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-xl bg-muted px-3 py-2 text-xs text-fg-muted">
              Use reference: <span className="font-semibold text-fg">{id}</span>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-bg p-4">
            <div className="text-sm font-semibold mb-3">Summary</div>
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
                {coverFee ? (
                  <span className="ml-2 inline-flex items-center gap-1 text-primary">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Fee covered
                  </span>
                ) : null}
              </div>
            </div>
          </div>

          <button
            type="button"
            disabled={processing}
            onClick={confirmDonated}
            className={`w-full rounded-2xl px-4 py-3 text-sm font-semibold transition
              ${processing ? "bg-muted text-fg-muted" : "bg-primary text-white hover:opacity-95"}`}
          >
            {processing ? (
              <span className="flex w-full flex-col items-center gap-2">
                <span className="inline-flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Donating…
                </span>
                <span className="relative h-1 w-full overflow-hidden rounded-full bg-black/10">
                  <span className="absolute inset-y-0 left-0 w-1/2 animate-[progress_900ms_ease-in-out_infinite] rounded-full bg-white/90" />
                </span>

                <style>{`
                  @keyframes progress {
                    0% { transform: translateX(-60%); }
                    50% { transform: translateX(80%); }
                    100% { transform: translateX(180%); }
                  }
                `}</style>
              </span>
            ) : (
              "Donate"
            )}
          </button>

          <div className="text-[12px] text-fg-muted leading-relaxed">
            This is a demo flow. Clicking{" "}
            <span className="font-semibold">Donate</span> will record the
            donation locally and show “Pending approval”.
          </div>
        </div>
      </div>
    </div>
  );
}
