"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Mail, ArrowRight } from "lucide-react";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");

    const e1 = String(email || "")
      .trim()
      .toLowerCase();
    if (!e1 || !e1.includes("@")) {
      setErr("Please enter a valid email address.");
      return;
    }

    // ✅ Demo flow
    setSent(true);
  }

  return (
    <section className="min-h-[calc(100dvh-84px)]">
      <div className="grid min-h-[calc(100dvh-100px)] place-items-center px-4 lg:px-6 py-10">
        {/* Soft page bg */}
        <div className="pointer-events-none fixed inset-0 -z-10  from-primary-50 via-bg to-bg" />
        <div className="pointer-events-none fixed inset-x-0 top-[-120px] -z-10 mx-auto h-[340px] w-[340px] rounded-full bg-surface " />

        <div className="w-full lg:max-w-md">
          <div className="rounded-[28px] bg-surface shadow-none lg:shadow-sm lg:border lg:border-border">
            <div className="py-5 lg:px-8 lg:pb-8 lg:pt-10">
              <h1 className="text-center text-2xl font-semibold tracking-tight">
                Forgot Password
              </h1>
              <p className="mt-2 text-center text-sm text-fg-muted">
                Enter your email address and we&apos;ll send you a link to reset
                your password.
              </p>

              {err && (
                <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {err}
                </div>
              )}

              {sent && (
                <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                  Reset link sent (demo). Check your inbox and spam folder.
                </div>
              )}

              <form onSubmit={onSubmit} className="mt-8 space-y-5">
                <div className="space-y-2">
                  <label className="text-sm font-semibold">
                    Email address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-muted" />
                    <input
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      autoComplete="email"
                      className="h-14 w-full rounded-2xl border border-border bg-bg pl-11 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="h-14 w-full rounded-full bg-primary px-6 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 active:scale-[0.99]"
                >
                  <span className="inline-flex items-center justify-center gap-2">
                    Send Reset Link <ArrowRight className="h-4 w-4" />
                  </span>
                </button>

                <div className="flex items-center gap-4 py-2 text-xs text-fg-muted">
                  <div className="h-px flex-1 bg-border" />
                  OR
                  <div className="h-px flex-1 bg-border" />
                </div>

                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => router.push("/login")}
                    className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-primary hover:opacity-80"
                  >
                    ← Back to Sign In
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div className="mt-5 text-center text-xs text-fg-muted">
            Didn&apos;t receive the email? Check your spam folder or{" "}
            <button
              type="button"
              className="font-semibold text-primary hover:opacity-80"
              onClick={() => setSent(false)}
            >
              try again
            </button>
            .
          </div>

          {/* Optional quick link */}
          <div className="mt-3 text-center text-xs text-fg-muted">
            <Link
              href="/signup"
              className="font-semibold text-primary hover:opacity-80"
            >
              Create an account
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
