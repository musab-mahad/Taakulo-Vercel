"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Clock,
  CheckCircle2,
  ShieldCheck,
  User,
  Hand as HandCoins,
  BadgeCheck,
  Ban,
  FileText,
  Power,
  Mail,
  ArrowRight,
} from "lucide-react";

const cx = (...a: Array<string | false | null | undefined>) =>
  a.filter(Boolean).join(" ");

export default function TermsPage() {
  const LAST_UPDATED = "Feb 18, 2026";

  // store a stable scroll container (window OR nearest scrollable parent)
  const scrollRootRef = useRef<any>(null);

  const sections = useMemo(
    () => [
      {
        id: "acceptance",
        num: "01",
        title: "Acceptance of Terms",
        icon: <ShieldCheck className="h-4 w-4" />,
        body: (
          <>
            <p className="text-sm leading-relaxed text-fg-muted">
              By accessing or using Taakulo (the{" "}
              <span className="font-semibold text-fg">“Platform”</span>), you
              agree to be bound by these Terms of Service and all applicable
              laws and regulations. If you do not agree, please do not use the
              Platform.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-fg-muted">
              Taakulo provides a platform for individuals and organizations to
              raise funds for various causes, projects, and personal needs,
              tailored to the Somali community and beyond. These terms form a
              legally binding agreement between you and Taakulo.
            </p>

            <div className="mt-5 rounded-2xl border border-border bg-bg p-4">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-xl bg-primary-50/70 text-primary">
                  <FileText className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-fg">In short</div>
                  <p className="mt-1 text-sm leading-relaxed text-fg-muted">
                    By using Taakulo, you agree to our rules. If you don’t like
                    them, please don’t use the Platform.
                  </p>
                </div>
              </div>
            </div>
          </>
        ),
      },
      {
        id: "responsibilities",
        num: "02",
        title: "User Responsibilities",
        icon: <User className="h-4 w-4" />,
        body: (
          <>
            <p className="text-sm leading-relaxed text-fg-muted">
              As a user of Taakulo, you are responsible for maintaining the
              confidentiality of your account information and for all activity
              that occurs under your account.
            </p>

            <ul className="mt-4 grid gap-2">
              {[
                "Provide accurate, current, and complete information during registration.",
                "Notify us immediately of any unauthorized use of your account.",
                "Ensure that your fundraiser content is truthful and not misleading.",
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
      {
        id: "rules",
        num: "03",
        title: "Fundraising Rules",
        icon: <HandCoins className="h-4 w-4" />,
        body: (
          <>
            <p className="text-sm leading-relaxed text-fg-muted">
              To maintain a trustworthy environment for our donors, all
              organizers must adhere to the following fundraising rules:
            </p>

            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {[
                {
                  title: "Transparency",
                  desc: "Organizers must clearly state how funds will be used and provide regular updates to donors.",
                  icon: <BadgeCheck className="h-4 w-4" />,
                },
                {
                  title: "Verification",
                  desc: "High-value fundraisers may require additional identity and purpose verification documentation.",
                  icon: <ShieldCheck className="h-4 w-4" />,
                },
                {
                  title: "Prohibited Content",
                  desc: "Fundraisers promoting violence, illegal activities, or hate speech are strictly prohibited.",
                  icon: <Ban className="h-4 w-4" />,
                },
                {
                  title: "Reporting",
                  desc: "Organizers must provide a final report or evidence of impact once the goal is reached or the fundraiser ends.",
                  icon: <FileText className="h-4 w-4" />,
                },
              ].map((c) => (
                <div
                  key={c.title}
                  className="rounded-2xl border border-border bg-surface p-5"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-primary-50/60 text-primary">
                      {c.icon}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-fg">
                        {c.title}
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-fg-muted">
                        {c.desc}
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
        id: "payments",
        num: "04",
        title: "Payment Processing",
        icon: <HandCoins className="h-4 w-4" />,
        body: (
          <>
            <p className="text-sm leading-relaxed text-fg-muted">
              Taakulo facilitates payments through third-party processors. By
              using our Platform, you acknowledge:
            </p>

            <ul className="mt-4 grid gap-2">
              {[
                "Platform fees are deducted from the total amount raised (current fee: 2.5%).",
                "Third-party payment processors may charge additional transaction fees.",
                "Payout timelines vary depending on verification status and banking region (typically 3–7 business days).",
                "Refunds are subject to the organizer’s policy unless fraud is detected.",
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
      {
        id: "ip",
        num: "05",
        title: "Intellectual Property",
        icon: <FileText className="h-4 w-4" />,
        body: (
          <>
            <p className="text-sm leading-relaxed text-fg-muted">
              The Taakulo name, logo, and all original content are the exclusive
              property of Taakulo. However, you retain ownership of any content
              you upload to the Platform (fundraiser photos, descriptions,
              videos).
            </p>
            <p className="mt-3 text-sm leading-relaxed text-fg-muted">
              By uploading content, you grant Taakulo a worldwide, royalty-free,
              non-exclusive license to use, display, and distribute your content
              solely to operate and promote your fundraiser and the Platform.
            </p>
          </>
        ),
      },
      {
        id: "termination",
        num: "06",
        title: "Termination",
        icon: <Power className="h-4 w-4" />,
        body: (
          <>
            <p className="text-sm leading-relaxed text-fg-muted">
              We reserve the right to terminate or suspend your account and
              access to the Platform immediately, without prior notice or
              liability, for any reason, including violation of these Terms.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-fg-muted">
              Upon termination, your right to use the Platform will cease
              immediately. If you wish to terminate your account, you may
              discontinue using the Service or contact our support team.
            </p>

            <div className="mt-6 rounded-3xl border border-border bg-primary-50/45 p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="text-sm font-semibold text-fg">
                    Have legal questions?
                  </div>
                  <p className="mt-1 text-sm text-fg-muted">
                    Our support team is here to help you understand these terms.
                  </p>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <a
                    href="mailto:support@taakulo.org"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-fg transition hover:bg-bg"
                  >
                    <Mail className="h-4 w-4" />
                    Email Us
                  </a>

                  <Link
                    href="/v2/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
                  >
                    Contact Support <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </>
        ),
      },
    ],
    [],
  );

  const [active, setActive] = useState(sections[0]?.id || "acceptance");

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

  function getHeaderOffset() {
    const header =
      document.querySelector("[data-site-header]") ||
      document.querySelector("header");
    const h = (header as any)?.getBoundingClientRect?.().height || 0;
    return Math.round(h + 24);
  }

  function scrollToId(id: string) {
    const el = document.getElementById(id);
    if (!el) return;

    window.history.replaceState(null, "", `#${id}`);
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setActive(id);
  }

  // highlight active section while scrolling (works with window OR scroll container)
  useEffect(() => {
    const ids = sections.map((s) => s.id);
    const root = getScrollRoot();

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
                Terms of Service
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                Please read these terms carefully before using the Taakulo
                fundraising platform. These terms govern your use of our
                services and your relationship with Taakulo.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 self-start rounded-2xl border border-border bg-surface px-4 py-2 text-xs font-semibold text-fg-muted">
              <Clock className="h-4 w-4 text-primary" />
              <span>Last Updated: {LAST_UPDATED}</span>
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
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
