"use client";

import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, HandCoins, Landmark, LayoutDashboard } from "lucide-react";

import { ManageProvider } from "./ManageContext";
import { getFundraiserById } from "@/store/fundraisers.store";

const cx = (...a: Array<string | false | null | undefined>) =>
  a.filter(Boolean).join(" ");

function SideItem({
  href,
  icon: Icon,
  children,
}: {
  href: string;
  icon: any;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const active = pathname === href;

  return (
    <Link
      href={href}
      className={cx(
        "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold",
        active ? "bg-primary-50 text-primary" : "text-fg hover:bg-muted",
      )}
    >
      <Icon className="h-5 w-5" />
      {children}
    </Link>
  );
}

export default function ManageLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const params = useParams<{ id: string }>();
  const id = String(params?.id || "");
  const [f, setF] = useState<any>(null);

  useEffect(() => {
    if (!id) return;
    setF(getFundraiserById(id));
  }, [id]);

  const title = useMemo(() => f?.title || "Fundraiser Overview", [f]);

  if (!f) {
    return (
      <section className="mx-auto w-full max-w-6xl">
        <div className="rounded-2xl border border-border bg-surface p-8">
          <div className="text-xl font-semibold">Fundraiser not found</div>
          <p className="mt-2 text-sm text-fg-muted">
            This fundraiser does not exist in localStorage.
          </p>

          <Link
            href="/o/fundraisers"
            className="mt-6 inline-flex items-center gap-2 rounded-xl border border-border bg-bg px-5 py-3 text-sm font-semibold hover:bg-muted"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to My Fundraisers
          </Link>
        </div>
      </section>
    );
  }

  return (
    <ManageProvider value={{ id, fundraiser: f }}>
      <section className="mx-auto w-full max-w-6xl">
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          {/* Sidebar */}
          <aside className="rounded-2xl border border-border bg-surface">
            <div className="border-b border-border px-5 py-5">
              <div className="text-sm text-fg-muted">Dashboard</div>
              <div className="mt-1 truncate text-base font-semibold">
                {title}
              </div>
            </div>

            <nav className="p-3">
              <SideItem
                href={`/o/fundraisers/${id}/manage`}
                icon={LayoutDashboard}
              >
                Overview
              </SideItem>
              <SideItem
                href={`/o/fundraisers/${id}/manage/donations`}
                icon={HandCoins}
              >
                Donations
              </SideItem>
              <SideItem
                href={`/o/fundraisers/${id}/manage/withdrawals`}
                icon={Landmark}
              >
                Withdrawals
              </SideItem>

              <div className="my-3 h-px bg-border" />

              <Link
                href="/o/fundraisers"
                className="block rounded-xl px-4 py-3 text-sm font-semibold text-fg-muted hover:bg-muted hover:text-fg"
              >
                ← Back to My fundraisers
              </Link>
            </nav>
          </aside>

          {/* Content */}
          <div className="min-w-0">{children}</div>
        </div>
      </section>
    </ManageProvider>
  );
}
