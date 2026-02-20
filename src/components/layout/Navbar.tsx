"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Search, Plus, ChevronDown } from "lucide-react";

import logoImg from "@/assets/react.svg";
import avatarImg from "@/assets/avatar.webp";

import { getAuth, clearAuth, onAuthChange } from "@/store/auth";

const cx = (...a: Array<string | false | null | undefined>) =>
  a.filter(Boolean).join(" ");

function useScrollToTop() {
  const pathname = usePathname();
  const sp = useSearchParams();

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, sp?.toString()]);
}

export default function Navbar() {
  useScrollToTop();
  const router = useRouter();

  const [auth, setAuthState] = useState(() => getAuth());
  const user = auth?.user || null;
  const isAuthed = !!user;

  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthChange((next: any) => {
      setAuthState(next);
      setOpen(false);
    });

    return () => {
      if (typeof unsubscribe === "function") unsubscribe();
    };
  }, []);

  useEffect(() => {
    function onDown(e: MouseEvent) {
      const t = e.target as Node;
      if (btnRef.current?.contains(t)) return;
      if (menuRef.current?.contains(t)) return;
      setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  function goSearch() {
    setOpen(false);
    router.push("/search");
  }

  function goCreate() {
    setOpen(false);
    if (!isAuthed) {
      // React Router state -> query param in Next
      router.push("/login?from=" + encodeURIComponent("/o/fundraisers/new"));
      return;
    }
    router.push("/o/fundraisers/new");
  }

  function signOut() {
    clearAuth();
    setOpen(false);
    router.replace("/");
  }

  const iconBtn =
    "grid h-9 w-9 place-items-center rounded-full hover:bg-muted transition";

  const searchBtn =
    "inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium hover:bg-muted transition";

  // handle asset import whether it becomes string or object with .src
  const logoSrc = typeof logoImg === "string" ? logoImg : (logoImg as any)?.src;
  const avatarSrc =
    typeof avatarImg === "string" ? avatarImg : (avatarImg as any)?.src;

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <img
            src={logoSrc}
            alt="Taakulo logo"
            className="h-9 w-9 object-contain"
            draggable={false}
          />
          <span className="text-2xl font-semibold tracking-tight text-primary">
            Taakulo
          </span>
        </Link>

        {!isAuthed ? (
          // PUBLIC (start fundraiser hidden)
          <div className="flex items-center gap-2 sm:gap-4">
            {/* ✅ Search icon + word */}
            <button
              type="button"
              onClick={goSearch}
              className={searchBtn}
              aria-label="Search"
              title="Search"
            >
              <Search className="h-4 w-4" />
              <span>Search</span>
            </button>

            <Link
              href="/login"
              className="rounded-lg px-3 py-2 text-sm font-medium text-fg hover:bg-muted transition"
            >
              Sign in
            </Link>

            {/* keep but hidden */}
            <button
              type="button"
              onClick={goCreate}
              className="hidden rounded-full border border-primary bg-bg px-5 py-2 text-sm font-semibold text-primary hover:bg-primary-50 transition"
            >
              Start a fundraiser
            </button>
          </div>
        ) : (
          // AUTHED
          <div className="flex items-center gap-2 sm:gap-3">
            {/* ✅ Search icon + word (always visible) */}
            <button
              type="button"
              onClick={goSearch}
              className={searchBtn}
              aria-label="Search"
              title="Search"
            >
              <Search className="h-4 w-4" />
              <span>Search</span>
            </button>

            {/* ✅ Desktop only: + icon button */}
            <button
              type="button"
              onClick={goCreate}
              className={cx(
                iconBtn,
                "hidden sm:grid bg-primary text-white hover:opacity-95 hover:bg-primary",
              )}
              aria-label="Create fundraiser"
              title="Create fundraiser"
            >
              <Plus className="h-5 w-5" />
            </button>

            {/* Profile dropdown */}
            <div className="relative">
              <button
                ref={btnRef}
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="inline-flex items-center gap-2 rounded-full hover:bg-muted transition"
                aria-haspopup="menu"
                aria-expanded={open}
              >
                <span className="grid h-9 w-9 place-items-center overflow-hidden rounded-full bg-muted">
                  <img
                    src={avatarSrc}
                    alt="Profile"
                    className="h-full w-full object-cover"
                    draggable={false}
                  />
                </span>

                <span className="hidden sm:inline text-sm font-medium text-fg">
                  {user?.name || "User"}
                </span>

                <ChevronDown className="hidden sm:block h-4 w-4 text-fg-muted" />
              </button>

              {open && (
                <div
                  ref={menuRef}
                  role="menu"
                  className="absolute right-0 top-full z-[9999] mt-2 w-72 overflow-hidden rounded-xl border border-border bg-surface/100 shadow-xl"
                >
                  {/* ✅ Mobile-only: show Create */}
                  <div className="sm:hidden py-2">
                    <button
                      type="button"
                      onClick={goCreate}
                      className="flex w-full items-center gap-2 px-4 py-2 text-left hover:bg-muted"
                      role="menuitem"
                    >
                      <Plus className="h-4 w-4 text-fg-muted" />
                      Create fundraiser
                    </button>

                    <div className="my-2 h-px bg-border" />
                  </div>

                  <div className="py-2 text-sm">
                    <MenuItem
                      href="/u/donations"
                      label="Donations you've made"
                      onPick={() => setOpen(false)}
                    />
                    <MenuItem
                      href="/o/fundraisers"
                      label="My fundraisers"
                      onPick={() => setOpen(false)}
                    />
                    <MenuItem
                      href="/o/earnings"
                      label="My earnings"
                      onPick={() => setOpen(false)}
                    />

                    <div className="my-2 h-px bg-border" />

                    <MenuItem
                      href="/u/settings"
                      label="Account settings"
                      onPick={() => setOpen(false)}
                    />

                    <button
                      type="button"
                      className="w-full px-4 py-2 text-left hover:bg-muted"
                      role="menuitem"
                      onClick={signOut}
                    >
                      Sign out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

function MenuItem({
  href,
  label,
  onPick,
}: {
  href: string;
  label: string;
  onPick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onPick}
      className="block px-4 py-2 hover:bg-muted"
      role="menuitem"
    >
      {label}
    </Link>
  );
}
