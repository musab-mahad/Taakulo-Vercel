"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import { mockLogin } from "@/store/auth";

export default function LoginPage() {
  const router = useRouter();
  const sp = useSearchParams();

  // ✅ Next replacement for React Router state
  const from = useMemo(() => {
    const raw = sp?.get("from") || "/o/fundraisers";
    // avoid open-redirect: only allow internal paths
    if (!raw.startsWith("/")) return "/o/fundraisers";
    return raw;
  }, [sp]);

  const [email, setEmail] = useState("admin@taakulo.so");
  const [password, setPassword] = useState("HL84gNRIN0");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [err, setErr] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");

    try {
      // ✅ sets localStorage + dispatch EVT (Navbar refresh)
      mockLogin({ email, password });

      // ✅ optional: remember toggle (if you later add sessionStorage support)
      // right now your auth store always uses localStorage, so remember does nothing.

      router.replace(from);
      router.refresh(); // ✅ forces server components to re-render if needed
    } catch (ex: any) {
      setErr(ex?.message || "Login failed");
    }
  }

  return (
    <section className="min-h-[calc(100dvh-100px)]">
      <div className="grid md:min-h-[calc(100dvh-50px)] place-items-center px-4 lg:px-6">
        {/* Soft page bg */}
        <div className="pointer-events-none fixed inset-0 -z-10  from-primary-50 via-bg to-bg" />
        <div className="pointer-events-none fixed inset-x-0 top-[-120px] -z-10 mx-auto h-[340px] w-[340px] rounded-full bg-surface " />
        <div className="w-full lg:max-w-md">
          {/* Card */}
          <div className="lg:rounded-[28px] bg-surface shadow-none lg:shadow-sm lg:border lg:border-border">
            <div className="py-5 lg:px-8 lg:pb-8 lg:pt-10">
              <h1 className="text-center text-2xl lg:text-3xl font-semibold tracking-tight">
                Welcome Back
              </h1>
              <p className="mt-2 text-center text-sm text-fg-muted">
                Sign in to access your account
              </p>

              {err && (
                <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {err}
                </div>
              )}

              <form onSubmit={onSubmit} className="mt-4 space-y-3 lg:space-y-5">
                {/* Email */}
                {/* Email */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-muted" />
                    <input
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      autoComplete="email"
                      required
                      aria-required="true"
                      className="h-14 w-full rounded-2xl border border-border bg-bg pl-11 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold">
                    Password <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-muted" />
                    <input
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      type={show ? "text" : "password"}
                      autoComplete="current-password"
                      required
                      aria-required="true"
                      className="h-14 w-full rounded-2xl border border-border bg-bg pl-11 pr-12 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                    />
                    <button
                      type="button"
                      onClick={() => setShow((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-2 text-fg-muted hover:bg-muted"
                      aria-label="Toggle password"
                    >
                      {show ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Remember + forgot */}
                <div className="flex items-center justify-between">
                  <label className="inline-flex items-center gap-2 text-sm text-fg-muted">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="h-4 w-4 rounded border-border"
                    />
                    Remember me
                  </label>

                  <button
                    type="button"
                    className="text-sm font-semibold text-primary hover:opacity-80"
                    onClick={() => router.push("/forgot-password")}
                  >
                    Forgot password?
                  </button>
                </div>

                {/* Sign in */}
                <button
                  type="submit"
                  className="h-14 w-full rounded-full bg-primary px-6 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 active:scale-[0.99]"
                >
                  Sign In
                </button>

                {/* OR */}
                <div className="flex items-center gap-4 py-2 text-xs text-fg-muted">
                  <div className="h-px flex-1 bg-border" />
                  OR
                  <div className="h-px flex-1 bg-border" />
                </div>

                {/* Google Login (placeholder) */}
                <button
                  type="button"
                  className="flex h-12 w-full items-center justify-center gap-3 rounded-full border border-border bg-white text-sm font-semibold text-gray-700 transition hover:bg-gray-50 active:scale-[0.99]"
                  onClick={() => setErr("Google login is not wired yet.")}
                >
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 48 48"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fill="#FFC107"
                      d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.7 1.1 7.8 3l5.7-5.7C33.5 6.5 29 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20c10 0 19-7.3 19-20 0-1.3-.1-2.4-.4-3.5z"
                    />
                    <path
                      fill="#FF3D00"
                      d="M6.3 14.7l6.6 4.8C14.6 16 18.9 12 24 12c3 0 5.7 1.1 7.8 3l5.7-5.7C33.5 6.5 29 4 24 4 16.3 4 9.6 8.3 6.3 14.7z"
                    />
                    <path
                      fill="#4CAF50"
                      d="M24 44c5.2 0 9.9-2 13.5-5.3l-6.2-5.1C29.1 35.1 26.7 36 24 36c-5.2 0-9.7-3.3-11.3-8l-6.5 5C9.5 39.7 16.2 44 24 44z"
                    />
                    <path
                      fill="#1976D2"
                      d="M43.6 20.5H42V20H24v8h11.3c-1 3-3.1 5.4-5.9 7.1l6.2 5.1C39.9 36.6 43 31 43 24c0-1.3-.1-2.4-.4-3.5z"
                    />
                  </svg>
                  Continue with Google
                </button>

                {/* Sign up */}
                <div className="text-center text-sm text-fg-muted">
                  Don&apos;t have an account?{" "}
                  <Link
                    href="/signup"
                    className="font-semibold text-primary hover:opacity-80"
                  >
                    Sign Up
                  </Link>
                </div>

                {/* Terms */}
                <div className="pt-2 text-center text-[12px] text-fg-muted">
                  By continuing, you agree to Taakulo’s terms and privacy.
                </div>
              </form>
            </div>
          </div>

          {/* Demo creds */}
          <div className="mt-5 text-center text-xs text-fg-muted">
            Admin demo: <b>admin@taakulo.so</b> / <b>HL84gNRIN0</b>
          </div>
        </div>
      </div>
    </section>
  );
}
