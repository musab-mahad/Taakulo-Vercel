"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  BookOpen,
  Database,
  PieChart,
  Lock,
  Share2,
  LucideHeartHandshake as Handshake,
  UserCheck,
  CheckCircle2,
  Mail,
  MapPin,
  Plus,
  Minus,
} from "lucide-react";

const cx = (...a: Array<string | false | null | undefined>) =>
  a.filter(Boolean).join(" ");

export default function PrivacyPage() {
  const LAST_UPDATED = "Feb 18, 2026";

  const [active, setActive] = useState("introduction");

  // store a stable scroll container (window OR nearest scrollable parent)
  const scrollRootRef = useRef<any>(null);

  const sections = useMemo(
    () => [
      {
        id: "introduction",
        num: "1",
        title: "Introduction",
        icon: <BookOpen className="h-4 w-4" />,
        body: (
          <>
            <p className="text-sm leading-relaxed text-fg-muted">
              Welcome to Taakulo. We respect your privacy and are committed to
              protecting your personal data. This Privacy Policy explains what
              data we collect, why we collect it, and how we use it when you
              visit or use our fundraising platform.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-fg-muted">
              This website is not intended for children, and we do not knowingly
              collect data relating to children. If you believe a child has
              provided us with personal data, please contact us so we can take
              appropriate action.
            </p>
          </>
        ),
      },
      {
        id: "data-collection",
        num: "2",
        title: "Data Collection",
        icon: <Database className="h-4 w-4" />,
        body: (
          <>
            <p className="text-sm leading-relaxed text-fg-muted">
              Personal data means any information that can identify you. We may
              collect, use, store, and transfer different kinds of personal data
              for fundraising operations and platform safety:
            </p>

            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {[
                {
                  title: "Identity Data",
                  desc: "Includes first name, last name, username, or similar identifiers.",
                },
                {
                  title: "Contact Data",
                  desc: "Includes email address, phone number, and messaging identifiers.",
                },
                {
                  title: "Financial Data",
                  desc: "Includes payout account details and transaction metadata needed for donations and withdrawals.",
                },
                {
                  title: "Technical Data",
                  desc: "Includes device info, IP address, browser type, and usage logs for security and analytics.",
                },
              ].map((c) => (
                <div
                  key={c.title}
                  className="rounded-2xl border border-border bg-surface p-5"
                >
                  <div className="text-sm font-semibold text-fg">{c.title}</div>
                  <p className="mt-1 text-sm leading-relaxed text-fg-muted">
                    {c.desc}
                  </p>
                </div>
              ))}
            </div>
          </>
        ),
      },
      {
        id: "how-we-use-data",
        num: "3",
        title: "How We Use Data",
        icon: <PieChart className="h-4 w-4" />,
        body: (
          <>
            <p className="text-sm leading-relaxed text-fg-muted">
              We only use your personal data when the law allows us to. Most
              commonly, we use it to operate the platform, process fundraising
              transactions, and improve the user experience.
            </p>

            <div className="mt-5 grid gap-3">
              {[
                {
                  num: "01",
                  title: "To process and deliver donations",
                  desc: "Managing payments, confirmations, receipts, and payouts for fundraisers.",
                },
                {
                  num: "02",
                  title: "To manage our relationship with you",
                  desc: "Notifying you about updates to policies, and responding to support requests.",
                },
                {
                  num: "03",
                  title: "To administer and protect this website",
                  desc: "Security monitoring, fraud prevention, debugging, and system maintenance.",
                },
              ].map((i) => (
                <div
                  key={i.num}
                  className="rounded-2xl border border-border bg-white p-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-primary-50/60 text-[11px] font-bold text-primary">
                      {i.num}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-fg">
                        {i.title}
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-fg-muted">
                        {i.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ),
      },
      {
        id: "data-security",
        num: "4",
        title: "Data Security",
        icon: <Lock className="h-4 w-4" />,
        body: (
          <>
            <p className="text-sm leading-relaxed text-fg-muted">
              We implement appropriate security measures to help prevent your
              personal data from being accidentally lost, used, accessed in an
              unauthorized way, altered, or disclosed. We also limit access to
              your personal data to those who have a business need to know.
            </p>

            <div className="mt-5 rounded-2xl border border-primary/25 bg-primary-50/50 p-4">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-xl bg-white text-primary shadow-sm">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <p className="text-sm leading-relaxed text-fg-muted">
                  All fundraising transactions are processed through secure,
                  encrypted payment gateways. We do not store full card details
                  on our servers.
                </p>
              </div>
            </div>
          </>
        ),
      },
      {
        id: "third-party-sharing",
        num: "5",
        title: "Third-Party Sharing",
        icon: <Share2 className="h-4 w-4" />,
        body: (
          <>
            <p className="text-sm leading-relaxed text-fg-muted">
              We may share your personal data with third parties where required
              to deliver our services, comply with laws, or protect users from
              fraud and abuse.
            </p>

            <div className="mt-6 grid gap-3 md:grid-cols-3">
              {[
                {
                  title: "Payment Processors",
                  desc: "To facilitate secure transactions and payouts.",
                  icon: <Handshake className="h-4 w-4" />,
                },
                {
                  title: "Analytics Providers",
                  desc: "To improve site performance and usability.",
                  icon: <PieChart className="h-4 w-4" />,
                },
                {
                  title: "Legal Authorities",
                  desc: "When required by law or to prevent fraud.",
                  icon: <ShieldCheck className="h-4 w-4" />,
                },
              ].map((c) => (
                <div
                  key={c.title}
                  className="rounded-2xl border border-border bg-surface p-5 text-center"
                >
                  <div className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-primary-50/60 text-primary">
                    {c.icon}
                  </div>
                  <div className="mt-3 text-sm font-semibold text-fg">
                    {c.title}
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-fg-muted">
                    {c.desc}
                  </p>
                </div>
              ))}
            </div>
          </>
        ),
      },
      {
        id: "your-rights",
        num: "6",
        title: "Your Rights",
        icon: <UserCheck className="h-4 w-4" />,
        body: (
          <>
            <p className="text-sm leading-relaxed text-fg-muted">
              Depending on your location and applicable laws, you may have
              rights related to your personal data, including:
            </p>

            <ul className="mt-4 grid gap-2">
              {[
                "Request access to your personal data.",
                "Request correction of your personal data.",
                "Request deletion of your personal data (where applicable).",
                "Object to processing of your personal data in certain cases.",
                "Request restriction of processing of your personal data.",
                "Request transfer of your personal data.",
                "Withdraw consent where we rely on consent for processing.",
              ].map((t) => (
                <li
                  key={t}
                  className="flex items-start gap-2 text-sm text-fg-muted"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-primary" />
                  <span className="leading-relaxed">{t}</span>
                </li>
              ))}
            </ul>
          </>
        ),
      },
    ],
    [],
  );

  // --------- scroll helpers ---------

  function isScrollable(el: any) {
    if (!el) return false;
    const st = getComputedStyle(el);
    return /(auto|scroll)/.test(st.overflowY || "");
  }

  function getScrollRoot() {
    if (scrollRootRef.current) return scrollRootRef.current;

    let el: any = document.querySelector("main") || document.body;
    while (el && el !== document.body) {
      if (isScrollable(el)) {
        scrollRootRef.current = el;
        return el;
      }
      el = el.parentElement;
    }

    scrollRootRef.current = window;
    return window;
  }

  function scrollToId(id: string) {
    const el = document.getElementById(id);
    if (!el) return;

    // update hash
    window.history.replaceState(null, "", `#${id}`);

    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setActive(id);
  }

  useEffect(() => {
    const ids = sections.map((s) => s.id);
    const root = getScrollRoot();

    function getHeaderOffset() {
      const header =
        document.querySelector("[data-site-header]") ||
        document.querySelector("header");
      const h = (header as any)?.getBoundingClientRect?.().height || 0;
      return Math.round(h + 24);
    }

    function getY() {
      const offset = getHeaderOffset();
      if (root === window) return window.scrollY + offset;
      return root.scrollTop + offset;
    }

    function getElTop(el: HTMLElement) {
      if (root === window) return el.offsetTop;
      const rootTop = root.getBoundingClientRect().top;
      const elTop = el.getBoundingClientRect().top;
      return elTop - rootTop + root.scrollTop;
    }

    function onScroll() {
      const y = getY();
      let current = ids[0];

      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (getElTop(el) <= y) current = id;
      }

      setActive(current);
    }

    onScroll();
    const target = root === window ? window : root;
    target.addEventListener("scroll", onScroll, { passive: true });
    return () => target.removeEventListener("scroll", onScroll);
  }, [sections]);

  // handle initial hash on load
  useEffect(() => {
    const id = (window.location.hash || "").replace("#", "");
    if (!id) return;

    const t = setTimeout(() => {
      const el = document.getElementById(id);
      if (!el) return;
      scrollToId(id);
    }, 0);

    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main>
      {/* Header */}
      <section className="bg-primary-50/35">
        <div className="mx-auto max-w-6xl py-10 md:py-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h1 className="text-3xl font-extrabold tracking-tight text-fg md:text-4xl">
                Privacy Policy
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                <span className="inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 text-primary">
                  LAST UPDATED: {LAST_UPDATED}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 h-px w-full bg-border" />
        </div>
      </section>

      {/* Content */}
      <section>
        <div className="mx-auto max-w-6xl pb-16">
          <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
            {/* Left TOC */}
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-3xl border border-border bg-surface p-5 shadow-sm">
                <div className="text-[11px] font-semibold tracking-wide text-fg-muted">
                  TABLE OF CONTENTS
                </div>

                <div className="mt-4 grid gap-2">
                  {sections.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => scrollToId(s.id)}
                      className={cx(
                        "flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm transition",
                        active === s.id
                          ? "border-primary/30 bg-primary-50/60 text-primary"
                          : "border-border bg-white text-fg hover:bg-surface",
                      )}
                    >
                      <span
                        className={cx(
                          "inline-flex h-8 w-8 items-center justify-center rounded-xl",
                          active === s.id
                            ? "bg-white text-primary shadow-sm"
                            : "bg-surface text-fg-muted",
                        )}
                      >
                        {s.icon}
                      </span>
                      <span className="font-semibold">{s.title}</span>
                    </button>
                  ))}
                </div>

                {/* Need help card */}
                <div className="mt-4 rounded-3xl border border-border bg-primary-50/45 p-5">
                  <div className="text-sm font-semibold text-fg">
                    Need help?
                  </div>
                  <p className="mt-1 text-sm text-fg-muted">
                    Our legal team can help answer questions about privacy.
                  </p>
                  <a
                    href="mailto:privacy@taakulo.com"
                    className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:opacity-90"
                  >
                    <Mail className="h-4 w-4" />
                    privacy@taakulo.com
                  </a>
                </div>
              </div>
            </aside>

            {/* Right Sections */}
            <div className="rounded-3xl bg-surface p-0 md:p-8 lg:border lg:border-border lg:shadow-sm">
              {sections.map((s, idx) => (
                <div key={s.id}>
                  <section id={s.id} className="scroll-mt-28">
                    <div className="flex items-start gap-3">
                      <div className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-primary-50/60 text-sm font-bold text-primary">
                        {s.num}
                      </div>

                      <div className="min-w-0">
                        <h2 className="text-lg font-semibold text-fg md:text-xl">
                          {s.title}
                        </h2>
                        <div className="mt-3">{s.body}</div>
                      </div>
                    </div>
                  </section>

                  {idx !== sections.length - 1 && (
                    <div className="my-8 h-px w-full bg-border" />
                  )}
                </div>
              ))}

              {/* Bottom questions card (final) */}
              <div className="mt-10 rounded-3xl overflow-hidden bg-[#071A14] text-white">
                <div className="relative p-7 md:p-8">
                  <div className="pointer-events-none absolute right-6 top-6 opacity-15">
                    <svg
                      width="88"
                      height="88"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="text-white"
                    >
                      <path
                        d="M14.5 5.5 18.5 9.5M13 7 17 11M9.5 9.5l4-4 6 6-4 4-6-6ZM3 21h8"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  <div className="text-lg font-semibold">
                    Questions about this policy?
                  </div>
                  <p className="mt-2 max-w-2xl text-sm text-white/75">
                    If you have any questions regarding our privacy practices or
                    this document, please reach out to our legal department.
                  </p>

                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-white/10">
                        <Mail className="h-4 w-4 text-emerald-300" />
                      </span>
                      <div>
                        <div className="text-xs font-semibold tracking-wide text-white/85">
                          EMAIL US
                        </div>
                        <a
                          href="mailto:legal@taakulo.com"
                          className="mt-1 inline-block text-sm font-semibold text-emerald-300 hover:opacity-90"
                        >
                          legal@taakulo.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-white/10">
                        <MapPin className="h-4 w-4 text-emerald-300" />
                      </span>
                      <div>
                        <div className="text-xs font-semibold tracking-wide text-white/85">
                          OUR OFFICE
                        </div>
                        <div className="mt-1 text-sm text-white/75">
                          123 Green Valley, Suite 100
                          <br />
                          Mogadishu, Somalia
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <Link
                      href="./contact"
                      className="inline-flex items-center justify-center rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-[#071A14] transition hover:opacity-95"
                    >
                      Contact Support
                    </Link>
                  </div>
                </div>
              </div>

              {/* (Removed your duplicated older dark card to keep it clean) */}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
