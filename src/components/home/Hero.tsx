"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import HeroImg from "@/assets/hero.webp";

const cx = (...a: Array<string | false | null | undefined>) =>
  a.filter(Boolean).join(" ");

export default function Hero() {
  const router = useRouter();

  return (
    <section className="relative">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -right-32 top-10 h-[420px] w-[420px] rounded-full bg-emerald-400/10 blur-3xl" />
      </div>

      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div className="max-w-xl space-y-7">
          <Badge />

          <div className="space-y-4">
            <h1 className="text-4xl font-extrabold tracking-tight   md:text-6xl">
              Raise Support.{" "}
              <span className="block text-primary">Change Lives.</span>
            </h1>

            <p className="max-w-lg text-base leading-7 text-fg-muted sm:text-lg">
              Empowering the community through transparent, secure, and
              impactful fundraising. Join us in making a real difference today.
            </p>

            <div className="h-[2px] w-40 rounded-full bg-primary/20" />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => router.push("/o/fundraisers/new")}
              className={cx(
                "h-12 rounded-full bg-primary px-7 text-sm font-semibold text-white",
                "shadow-[0_10px_30px_rgba(0,0,0,0.08)] hover:opacity-95",
              )}
            >
              Start a Fundraising
            </button>

            <Link
              href="/search"
              className={cx(
                "inline-flex h-12 items-center justify-center rounded-full",
                "border border-primary bg-bg px-7 text-sm font-semibold text-primary",
                "hover:bg-primary-50",
              )}
            >
              Explore More
            </Link>
          </div>

          <SupportersLine />
        </div>

        <div className="lg:justify-self-end">
          <div className="relative mx-auto w-full max-w-xl">
            <img
              src={typeof HeroImg === "string" ? HeroImg : (HeroImg as any).src}
              alt="Children smiling and raising hands"
              draggable={false}
              fetchPriority="high"
              className="hidden lg:block h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Badge() {
  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-700">
      <span className="grid h-5 w-5 place-items-center rounded-full bg-emerald-100">
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
      </span>
      TRUSTED BY THOUSANDS IN THE WORLD
    </div>
  );
}

function SupportersLine() {
  return (
    <div className="flex flex-wrap items-center gap-3 pt-2">
      <div className="flex -space-x-2">
        <Avatar initials="A" />
        <Avatar initials="M" />
        <Avatar initials="S" />
      </div>
      <div className="text-sm text-fg-muted">
        <span className="font-semibold text-fg">Joined</span> by 10k+ supporters
        this month
      </div>
    </div>
  );
}

function Avatar({ initials }: { initials: string }) {
  return (
    <div className="grid h-9 w-9 place-items-center overflow-hidden rounded-full border border-bg bg-muted text-xs font-bold text-fg">
      {initials}
    </div>
  );
}
