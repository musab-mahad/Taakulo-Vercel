"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Mail, Lock, User, ArrowRight } from "lucide-react";
import { mockSignup } from "@/store/auth";

export default function SignupPage() {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show1, setShow1] = useState(false);
  const [show2, setShow2] = useState(false);
  const [agree, setAgree] = useState(true);
  const [err, setErr] = useState("");

  const nameParts = useMemo(() => {
    const parts = String(fullName || "")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    const firstName = parts.slice(0, 2).join(" ") || "";
    const lastName = parts.slice(2).join(" ") || "";
    return { firstName, lastName };
  }, [fullName]);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");

    if (!fullName.trim()) return setErr("Full name is required.");
    if (!email.includes("@")) return setErr("Valid email is required.");
    if (pass.length < 4)
      return setErr("Password must be at least 4 characters.");
    if (pass !== confirm) return setErr("Passwords do not match.");
    if (!agree) return setErr("You must agree to the Terms & Conditions.");

    const name = fullName.trim();
    const username =
      (email.split("@")[0] || "user").replace(/[^a-z0-9_]/gi, "") || "user";

    try {
      // ✅ sets localStorage + dispatch EVT (Navbar refresh)
      mockSignup({
        name,
        email,
        password: pass,
        username,
        role: "USER",
        firstName: nameParts.firstName,
        lastName: nameParts.lastName,
      });

      router.replace("/o/fundraisers");
      router.refresh();
    } catch (ex: any) {
      setErr(ex?.message || "Signup failed");
    }
  }

  return (
    <section className="min-h-[calc(100dvh-84px)]">
      <div className="grid min-h-[calc(100dvh-84px)] place-items-center px-4 lg:px-6">
        {/* Soft page bg */}
        <div className="pointer-events-none fixed inset-0 -z-10   bg-surface" />
        <div className="pointer-events-none fixed inset-x-0 top-[-120px] -z-10 mx-auto h-[340px] w-[340px] rounded-full bg-surface " />

        <div className="w-full lg:max-w-md">
          <div className="rounded-[28px] bg-surface shadow-none lg:shadow-sm lg:border lg:border-border">
            <div className="py-5 lg:px-8 lg:pb-8 lg:pt-10">
              <h1 className="text-center text-2xl lg:text-3xl font-semibold tracking-tight">
                Create Your Account
              </h1>
              <p className="mt-1 text-center text-sm text-fg-muted">
                Join Taakulo and start making an impact
              </p>

              {err && (
                <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {err}
                </div>
              )}

              <form onSubmit={onSubmit} className="mt-4 space-y-3 lg:space-y-5">
                {/* Google Signup (placeholder) */}
                <button
                  type="button"
                  className="flex h-12 w-full items-center justify-center gap-3 rounded-full border border-border bg-white text-sm font-semibold text-gray-700 transition hover:bg-gray-50 active:scale-[0.99]"
                  onClick={() => setErr("Google signup is not wired yet.")}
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

                <div className="flex items-center gap-4 text-xs text-fg-muted">
                  <div className="h-px flex-1 bg-border" />
                  OR
                  <div className="h-px flex-1 bg-border" />
                </div>

                {/* Full name */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-muted" />
                    <input
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="John Doe"
                      autoComplete="name"
                      className="h-14 w-full rounded-2xl border border-border bg-bg pl-11 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                    />
                  </div>
                </div>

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
                      placeholder="john@example.com"
                      autoComplete="email"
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
                      value={pass}
                      onChange={(e) => setPass(e.target.value)}
                      placeholder="••••••••"
                      type={show1 ? "text" : "password"}
                      autoComplete="new-password"
                      className="h-14 w-full rounded-2xl border border-border bg-bg pl-11 pr-12 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                    />
                    <button
                      type="button"
                      onClick={() => setShow1((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-2 text-fg-muted hover:bg-muted"
                      aria-label="Toggle password"
                    >
                      {show1 ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Confirm */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold">
                    Confirm Password <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-muted" />
                    <input
                      value={confirm}
                      onChange={(e) => setConfirm(e.target.value)}
                      placeholder="••••••••"
                      type={show2 ? "text" : "password"}
                      autoComplete="new-password"
                      className="h-14 w-full rounded-2xl border border-border bg-bg pl-11 pr-12 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                    />
                    <button
                      type="button"
                      onClick={() => setShow2((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-2 text-fg-muted hover:bg-muted"
                      aria-label="Toggle confirm password"
                    >
                      {show2 ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Agree */}
                <label className="flex items-start gap-3 pt-1 text-sm text-fg-muted">
                  <input
                    type="checkbox"
                    checked={agree}
                    onChange={(e) => setAgree(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-border"
                  />
                  <span>
                    I agree to Taakulo’s{" "}
                    <Link
                      href="/terms"
                      className="font-semibold text-primary hover:opacity-80"
                    >
                      Terms
                    </Link>{" "}
                    and{" "}
                    <Link
                      href="/privacy"
                      className="font-semibold text-primary hover:opacity-80"
                    >
                      Privacy Policy
                    </Link>
                  </span>
                </label>

                {/* CTA */}
                <button
                  type="submit"
                  className="h-14 w-full rounded-full bg-primary px-6 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 active:scale-[0.99]"
                >
                  <span className="inline-flex items-center justify-center gap-2">
                    Create Account <ArrowRight className="h-4 w-4" />
                  </span>
                </button>

                {/* Footer link */}
                <div className="text-center text-sm text-fg-muted">
                  Already have an account?{" "}
                  <Link
                    href="/login"
                    className="font-semibold text-primary hover:opacity-80"
                  >
                    Sign In
                  </Link>
                </div>
              </form>
            </div>
          </div>

          {/* Tiny trust row */}
          <div className="mt-6 flex items-center justify-center gap-6 text-[11px] tracking-wide text-fg-muted">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-primary/60" />
              SECURE
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-primary/60" />
              TRUSTED
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-primary/60" />
              GLOBAL
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
