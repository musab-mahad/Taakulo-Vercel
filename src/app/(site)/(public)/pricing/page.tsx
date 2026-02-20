"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  BadgeCheck,
  Check,
  Gift,
  Plus,
  Minus,
  BarChart3,
  Paintbrush,
  Headphones,
  ArrowRight,
} from "lucide-react";

const cx = (...a: Array<string | false | null | undefined>) =>
  a.filter(Boolean).join(" ");

export default function PricingPage() {
  const [open, setOpen] = useState<number | null>(0);

  const includes = useMemo(
    () => [
      "Unlimited fundraising & fundraising pages",
      "Full Donor Management (CRM) system",
      "Instant mobile payouts to your bank",
      "Basic real-time analytics dashboard",
      "Mobile-optimized checkout experience",
    ],
    [],
  );

  const addons = useMemo(
    () => [
      {
        icon: <BarChart3 className="h-4 w-4" />,
        title: "Advanced Analytics",
        desc: "Deep dive into donor demographics, conversion rates, and fundraising heatmaps.",
      },
      {
        icon: <Paintbrush className="h-4 w-4" />,
        title: "Custom Branding",
        desc: "White-label your fundraiser with custom domains, CSS, and removal of Taakulo logos.",
      },
      {
        icon: <Headphones className="h-4 w-4" />,
        title: "Dedicated Support",
        desc: "Get a dedicated account manager and 24/7 priority response for your major events.",
      },
    ],
    [],
  );

  const faqs = useMemo(
    () => [
      {
        q: "Are there any hidden fees?",
        a: "Absolutely not. Our 2.5% fee is clearly stated. The only other cost is the standard payment processing fee from providers like Stripe or PayPal (varies by region and method). No setup fees, no monthly fees.",
      },
      {
        q: "How do payment processing fees work?",
        a: "Processing fees are charged by the payment provider for handling card/bank payments. They’re separate from Taakulo’s platform fee and are shown transparently during payout setup and withdrawal.",
      },
      {
        q: "When do I get my money?",
        a: "You can request a withdrawal from your dashboard. Transfer speed depends on your payout method and bank, but most payouts are processed quickly once your account is verified.",
      },
    ],
    [],
  );

  return (
    <main>
      {/* HERO */}
      <section className="bg-primary-50/35">
        <div className="mx-auto max-w-6xl py-14 md:py-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-[11px] font-bold tracking-wide text-primary">
              SIMPLE PRICING
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-fg md:text-5xl">
              Simple, Transparent Pricing.
              <br />
              <span className="text-primary">No upfront costs.</span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-fg-muted md:text-base">
              Focus on your mission, not the math. We only succeed when you do.
              Join thousands of changemakers using Taakulo to fund their dreams.
            </p>
          </div>

          {/* MAIN PRICING CARD */}
          <div className="mt-10 flex justify-center">
            <div className="w-full max-w-4xl rounded-3xl border border-border bg-surface p-6 shadow-sm md:p-8">
              <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:gap-8">
                {/* Left */}
                <div className="relative">
                  <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-wide text-primary">
                    <BadgeCheck className="h-4 w-4" />
                    MOST POPULAR MODEL
                  </div>

                  <div className="mt-4 flex items-end gap-2">
                    <div className="text-5xl font-extrabold tracking-tight leading-none text-fg md:text-6xl">
                      2.5%
                    </div>
                    <div className="pb-1 text-sm font-semibold text-fg-muted">
                      Platform Fee
                    </div>
                  </div>

                  <p className="mt-4 max-w-sm text-sm leading-relaxed text-fg-muted">
                    Our platform fee is deducted directly from donations. You
                    never pay a cent out of pocket to get started.
                  </p>

                  <div className="mt-6 inline-flex items-center gap-2 rounded-2xl border border-border bg-white px-4 py-3 text-xs text-fg-muted">
                    <Gift className="h-4 w-4 text-primary" />+ Standard payment
                    processing fees ( Waafi Pay {" :: EvcPlus, Zaad, Sahal"})
                  </div>
                </div>

                {/* Right */}
                <div className="md:border-l md:border-border md:pl-8">
                  <div className="text-sm font-semibold text-fg">
                    Everything you need to grow:
                  </div>

                  <div className="mt-4 grid gap-3">
                    {includes.map((t) => (
                      <div key={t} className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary-50/60 text-primary">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <div className="text-sm text-fg-muted">{t}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DONORS NOTE */}
      <section className="bg-primary-50/35">
        <div className="mx-auto max-w-6xl py-10">
          <div className="mx-auto flex max-w-4xl flex-col items-start gap-5 md:flex-row md:items-center">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-surface shadow-sm">
              <Gift className="h-5 w-5 text-primary" />
            </div>

            <div className="flex-1">
              <div className="text-sm font-semibold text-fg">
                Wait, what about donors?
              </div>
              <p className="mt-1 text-sm leading-relaxed text-fg-muted">
                Donors are{" "}
                <span className="font-semibold text-fg">
                  never charged a fee
                </span>{" "}
                by Taakulo. 100% of their optional tip goes toward supporting
                the platform, or they can choose to give exactly what they
                intended. Transparency for you, and for them.
              </p>

              <button
                type="button"
                className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-primary hover:opacity-90"
              >
                Learn more about donor experience{" "}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ADD-ONS */}
      <section>
        <div className="mx-auto max-w-6xl py-14">
          <h2 className="text-center text-xl font-semibold text-fg md:text-2xl">
            Premium Features (Optional Add-ons)
          </h2>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {addons.map((c) => (
              <div
                key={c.title}
                className="rounded-2xl border border-border bg-surface p-6 transition hover:shadow-sm"
              >
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary-50/60 text-primary">
                  {c.icon}
                </div>

                <div className="mt-4 text-sm font-semibold text-fg">
                  {c.title}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                  {c.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ + CTA */}
      <section>
        <div className="mx-auto max-w-6xl pb-16">
          <h2 className="text-center text-xl font-semibold text-fg md:text-2xl">
            Frequently Asked Questions
          </h2>

          <div className="mx-auto mt-8 grid max-w-2xl gap-3">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <button
                  key={f.q}
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className={cx(
                    "w-full rounded-2xl border border-border bg-surface p-5 text-left transition",
                    "hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20",
                  )}
                  aria-expanded={isOpen}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="text-sm font-semibold text-fg">{f.q}</div>
                    <span className="mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-white text-primary">
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </div>

                  <div
                    className={cx(
                      "grid overflow-hidden transition-all duration-300",
                      isOpen
                        ? "mt-2 grid-rows-[1fr] opacity-100"
                        : "mt-0 grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="min-h-0">
                      <p className="text-sm leading-relaxed text-fg-muted">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* CTA */}
          <div className="mt-14 flex justify-center">
            <div className="w-full max-w-3xl rounded-3xl bg-primary p-8 text-center text-white shadow-sm md:p-10">
              <h3 className="text-2xl font-semibold md:text-3xl">
                Ready to start your first fundraiser?
              </h3>
              <p className="mx-auto mt-3 max-w-xl text-sm text-white/85">
                It takes less than 2 minutes to launch your page and start
                accepting donations globally.
              </p>

              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href="./o/fundraisers/new"
                  className="inline-flex items-center justify-center rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-primary transition hover:opacity-95"
                >
                  Start Fundraising
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
