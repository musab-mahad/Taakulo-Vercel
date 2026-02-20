"use client";

import { useMemo, useState } from "react";
import {
  Mail,
  Newspaper,
  MapPin,
  ExternalLink,
  Plus,
  Minus,
  Send,
} from "lucide-react";

const cx = (...a: Array<string | false | null | undefined>) =>
  a.filter(Boolean).join(" ");

export default function ContactPage() {
  const [open, setOpen] = useState<number | null>(null);

  const faqs = useMemo(
    () => [
      {
        q: "How do I start a fundraiser?",
        a: 'Simply click the "Start Fundraising" button in the navigation bar and follow our 3-step setup guide.',
      },
      {
        q: "What are the platform fees?",
        a: "Taakulo keeps pricing simple. Platform fees may vary by payout method and region. You’ll see the exact breakdown before publishing and before withdrawing.",
      },
      {
        q: "How do I withdraw funds?",
        a: "Go to your fundraiser dashboard → Withdraw. Add your payout details, choose an amount, then confirm. We’ll notify you when the transfer is processed.",
      },
      {
        q: "Is my donation tax-deductible?",
        a: "Tax deductibility depends on the organizer and local laws. If your fundraiser is run by an eligible registered nonprofit, you may qualify—check your local regulations.",
      },
    ],
    [],
  );

  function openFaq(i: number) {
    setOpen(i);
  }
  function closeFaq(i: number) {
    setOpen((prev) => (prev === i ? null : prev));
  }
  function toggleFaq(i: number) {
    setOpen((prev) => (prev === i ? null : i));
  }

  return (
    <main>
      {/* Top banner */}
      <section className="pt-2">
        <div className="mx-auto max-w-6xl rounded-2xl border border-border bg-primary-50/40 px-6 py-10 text-center md:px-10">
          <h1 className="text-2xl font-semibold text-fg md:text-3xl">
            How can we help you?
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-fg-muted">
            Our team is here to support your fundraising journey. Reach out to
            us through any of the channels below or browse our common questions.
          </p>
        </div>
      </section>

      {/* Info cards */}
      <section className="pb-10 pt-10">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-4 md:grid-cols-3">
            <InfoCard
              icon={<Mail className="h-4 w-4" />}
              title="Support Email"
              desc="Get help with your fundraiser or account issues."
              value="support@taakulo.org"
              linkText="Email us"
              href="mailto:support@taakulo.org"
            />
            <InfoCard
              icon={<Newspaper className="h-4 w-4" />}
              title="Media inquiries"
              desc="For press kits, interviews, and brand collaboration."
              value="press@taakulo.org"
              linkText="Email press"
              href="mailto:press@taakulo.org"
            />
            <InfoCard
              icon={<MapPin className="h-4 w-4" />}
              title="Office Location"
              desc="123 Philanthropy Way, Suite 100, San Francisco"
              value="View on Map"
              linkText="View on Map"
              href="#"
            />
          </div>

          {/* Form + FAQs */}
          <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_1fr]">
            {/* Form */}
            <section className="rounded-2xl border border-border bg-surface p-6">
              <h2 className="text-base font-semibold text-fg">
                Send us a message
              </h2>

              <form
                className="mt-5 grid gap-4"
                onSubmit={(e) => e.preventDefault()}
              >
                <div className="grid gap-4 md:grid-cols-2">
                  <Field label="Full Name">
                    <input
                      className={inputCls}
                      placeholder="Jane Doe"
                      autoComplete="name"
                    />
                  </Field>

                  <Field label="Email Address">
                    <input
                      className={inputCls}
                      placeholder="jane@example.com"
                      autoComplete="email"
                    />
                  </Field>
                </div>

                <Field label="Subject">
                  <select className={inputCls}>
                    <option>General Support</option>
                    <option>Fundraiser Help</option>
                    <option>Payments & Withdrawals</option>
                    <option>Partnership</option>
                    <option>Report an Issue</option>
                  </select>
                </Field>

                <Field label="Message">
                  <textarea
                    className={cx(inputCls, "min-h-[120px] resize-none")}
                    placeholder="How can we help you today?"
                  />
                </Field>

                <button
                  type="submit"
                  className="inline-flex w-fit items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>
              </form>
            </section>

            {/* FAQs */}
            <section className="rounded-2xl border border-border bg-surface p-6">
              <h2 className="text-xl font-semibold text-fg">
                Frequently Asked Questions
              </h2>
              <p className="mt-1 text-sm text-fg-muted">
                Quick answers to common questions.
              </p>

              <div className="mt-5 grid gap-3">
                {faqs.map((item, i) => {
                  const isOpen = open === i;

                  return (
                    <button
                      key={item.q}
                      type="button"
                      onMouseEnter={() => openFaq(i)}
                      onMouseLeave={() => closeFaq(i)}
                      onFocus={() => openFaq(i)}
                      onBlur={() => closeFaq(i)}
                      onClick={() => toggleFaq(i)}
                      className={cx(
                        "group w-full rounded-2xl border border-border bg-white p-5 text-left transition",
                        "hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/25",
                      )}
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="text-sm font-semibold text-fg md:text-base">
                          {item.q}
                        </div>

                        <span className="mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-surface text-primary transition group-hover:scale-[1.03]">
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
                            {item.a}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}

function InfoCard({
  icon,
  title,
  desc,
  value,
  linkText,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  value: string;
  linkText: string;
  href: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5 transition hover:shadow-sm">
      <div className="flex items-center gap-2 text-primary">
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-primary-50/60">
          {icon}
        </span>
        <div className="text-sm font-semibold text-fg">{title}</div>
      </div>

      <p className="mt-3 text-xs text-fg-muted">{desc}</p>

      <div className="mt-3 text-sm font-medium text-fg">{value}</div>

      <a
        href={href}
        className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:opacity-90"
      >
        {linkText}
        <ExternalLink className="h-3.5 w-3.5" />
      </a>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-2">
      <span className="text-xs font-semibold text-fg-muted">{label}</span>
      {children}
    </label>
  );
}

const inputCls =
  "w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-fg placeholder:text-fg-muted/70 outline-none transition focus:border-primary/40 focus:ring-2 focus:ring-primary/20";
