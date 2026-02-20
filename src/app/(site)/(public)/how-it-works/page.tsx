"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  Play,
  X,
  Plus,
  Minus,
  ShieldCheck,
  Percent,
  Headphones,
  PencilLine,
  Share2,
  Wallet,
  Check,
  ArrowRight,
} from "lucide-react";

import { getAuth } from "@/store/auth";

const cx = (...a: Array<string | false | null | undefined>) =>
  a.filter(Boolean).join(" ");

export default function HowItWorksPage() {
  const [open, setOpen] = useState<number | null>(0);
  const [videoOpen, setVideoOpen] = useState(false);

  const YT_ID = "pfHG6HL1GBw";
  const router = useRouter();

  function goGetStarted() {
    const auth = getAuth();
    const loggedIn = !!auth?.user;

    if (loggedIn) router.push("/o/fundraisers");
    else router.push("/login?from=" + encodeURIComponent("/o/fundraisers"));
  }

  function clearHash() {
    const { pathname, search } = window.location;
    window.history.replaceState(null, "", pathname + search);
  }

  function openVideoAndClearHash() {
    clearHash();
    setVideoOpen(true);
  }

  function closeVideoAndClearHash() {
    clearHash();
    setVideoOpen(false);
  }

  useEffect(() => {
    if (!videoOpen) return;

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeVideoAndClearHash();
    }

    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev || "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [videoOpen]);

  useEffect(() => {
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    if (hash === "#video") openVideoAndClearHash();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const steps = useMemo(
    () => [
      {
        icon: <PencilLine className="h-4 w-4" />,
        title: "1. Create",
        desc: "Start your fundraiser in minutes. Share your story, set a goal, and add photos to inspire others.",
      },
      {
        icon: <Share2 className="h-4 w-4" />,
        title: "2. Share",
        desc: "Spread the word through social media and WhatsApp. Reach donors across the globe instantly.",
      },
      {
        icon: <Wallet className="h-4 w-4" />,
        title: "3. Receive",
        desc: "Collect funds securely and withdraw directly to your bank or mobile money account.",
      },
    ],
    [],
  );

  const reasons = useMemo(
    () => [
      {
        icon: <ShieldCheck className="h-4 w-4" />,
        title: "Secure Payments",
        desc: "Bank-level encryption for every single transaction made on our platform.",
      },
      {
        icon: <Percent className="h-4 w-4" />,
        title: "Low Fees",
        desc: "Industry-leading low fees ensure more money goes to the actual cause.",
      },
      {
        icon: <Headphones className="h-4 w-4" />,
        title: "24/7 Support",
        desc: "Our dedicated team is always here to help you troubleshoot any issues.",
      },
    ],
    [],
  );

  const faqs = useMemo(
    () => [
      {
        q: "Is my financial data safe?",
        a: "Yes. Taakulo uses enterprise-grade encryption and partners with trusted payment processors to help protect your information. We do not store sensitive card data on our servers.",
      },
      {
        q: "How fast are withdrawals?",
        a: "Once initiated, withdrawals typically arrive within 1–3 business days depending on your payout method and local banking institution.",
      },
      {
        q: "What are the transaction fees?",
        a: "We believe in total transparency. Taakulo charges a flat platform fee of 2.5%, plus standard processing fees from payment partners. No hidden costs, ever.",
      },
    ],
    [],
  );

  return (
    <div className="mx-auto w-full max-w-6xl">
      {/* Use ONE spacing system: sections control their own padding */}
      <div className="flex flex-col md:space-y-16">
        {/* HERO (full width bg, aligned content) */}
        <section className="-mx-4 sm:-mx-6 rounded-3xl bg-primary-50/35">
          <div className="px-4 sm:px-6 py-12 md:py-16">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mx-auto inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 text-[11px] font-semibold tracking-wide text-primary">
                CROWDFUNDING MADE EASY
              </div>

              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-fg md:text-5xl">
                Turn Compassion into{" "}
                <span className="block text-primary">Impactful Action</span>
              </h1>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-fg-muted md:text-base">
                The simplest way to fundraise for the causes you care about.
                Join thousands of changemakers today and start making a
                difference.
              </p>

              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={goGetStarted}
                  className="inline-flex w-full items-center justify-center rounded-2xl bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 sm:w-auto"
                >
                  Start Your Fundraiser
                </button>

                <button
                  type="button"
                  onClick={openVideoAndClearHash}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-border bg-surface px-6 py-3 text-sm font-semibold text-fg transition hover:bg-bg sm:w-auto"
                >
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-border bg-bg">
                    <Play className="h-3.5 w-3.5" />
                  </span>
                  See how it works
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* VIDEO */}
        <section id="video" className="scroll-mt-24 md:scroll-mt-28">
          <div className="rounded-3xl border border-border bg-surface p-3 shadow-sm">
            <button
              type="button"
              onClick={openVideoAndClearHash}
              className={cx(
                "relative block w-full overflow-hidden rounded-3xl bg-primary/10 text-left",
                "focus:outline-none focus:ring-2 focus:ring-primary/20",
              )}
              aria-label="Play video"
            >
              <div className="aspect-[16/9] w-full" />
              <span className="absolute left-1/2 top-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 p-4 shadow-sm transition hover:scale-[1.05]">
                <Play className="h-5 w-5 text-primary" />
              </span>
              <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(16,185,129,0.18),transparent_40%),radial-gradient(circle_at_90%_60%,rgba(16,185,129,0.12),transparent_45%)]" />
            </button>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-fg md:text-2xl">
              How Taakulo Works
            </h2>
            <p className="mt-2 text-sm text-fg-muted">
              Three simple steps to start making an impact in your community.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {steps.map((s) => (
              <div
                key={s.title}
                className="rounded-2xl border border-border bg-surface p-6 transition hover:shadow-sm"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-primary-50/60 text-primary">
                  {s.icon}
                </div>
                <div className="mt-4 text-sm font-semibold text-fg">
                  {s.title}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                  {s.desc}
                </p>

                <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-primary">
                  <Check className="h-4 w-4" />
                  Fast to set up
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* WHY CHOOSE */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-fg md:text-2xl">
              Why choose our platform?
            </h2>
            <p className="mt-2 text-sm text-fg-muted">
              We provide a secure and feature-rich environment for your
              fundraising success.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {reasons.map((r) => (
              <div
                key={r.title}
                className="rounded-2xl border border-border bg-surface p-6 transition hover:shadow-sm"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-primary-50/60 text-primary">
                  {r.icon}
                </div>
                <div className="mt-4 text-sm font-semibold text-fg">
                  {r.title}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                  {r.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-fg md:text-2xl">
              Common Questions
            </h2>
            <p className="mt-2 text-sm text-fg-muted">
              Everything you need to know about trust and security.
            </p>
          </div>

          <div className="mx-auto grid max-w-3xl gap-3">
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
                    <span className="mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-bg text-primary">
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
        </section>

        {/* CTA */}
        <section>
          <div className="rounded-3xl bg-primary px-6 py-10 text-center text-white shadow-sm md:px-10 md:py-12">
            <h3 className="text-2xl font-semibold md:text-3xl">
              Ready to start your journey?
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm text-white/85">
              Join thousands of users who trust Taakulo for their simple
              fund-receiving needs.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={goGetStarted}
                className="inline-flex w-full items-center justify-center rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-primary transition hover:opacity-95 sm:w-auto"
              >
                Get Started Now
              </button>

              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/35 bg-transparent px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10 sm:w-auto"
              >
                Contact Support <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* VIDEO MODAL */}
        {videoOpen && (
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-4"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) closeVideoAndClearHash();
            }}
            role="dialog"
            aria-modal="true"
          >
            <div className="w-full max-w-4xl overflow-hidden rounded-2xl border border-border bg-bg shadow-xl">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <div className="text-sm font-semibold text-fg">Video</div>
                <button
                  type="button"
                  onClick={closeVideoAndClearHash}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg hover:bg-surface"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="aspect-video w-full">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube.com/embed/${YT_ID}?autoplay=1`}
                  title="How Taakulo Works"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
