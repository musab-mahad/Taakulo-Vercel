import Link from "next/link";
import { HeartHandshake, LifeBuoy } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-[calc(100dvh-64px)] grid place-items-center px-6 py-12 bg-white">
      <div className="w-full max-w-3xl text-center">
        <div className="relative mx-auto w-fit">
          <div className="text-[120px] sm:text-[150px] font-extrabold tracking-tight text-primary/15 leading-none">
            404
          </div>

          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="grid h-20 w-20 place-items-center rounded-full bg-white shadow-lg border border-border">
              <HeartHandshake className="h-9 w-9 text-primary" />
            </div>
          </div>
        </div>

        <h1 className="mt-6 text-3xl sm:text-4xl font-semibold">
          Oops! The page you&apos;re looking for can&apos;t be found.
        </h1>

        <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-fg-muted">
          It looks like the link might be broken or the project you are looking
          for has been moved. Let&apos;s get you back to supporting great
          causes.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-sm font-semibold text-white hover:opacity-95"
          >
            Back to Homepage
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary/10 px-8 py-3 text-sm font-semibold text-primary hover:bg-primary/15"
          >
            <LifeBuoy className="h-4 w-4" />
            Contact Support
          </Link>
        </div>

        <div className="mt-10 text-xs text-fg-muted">
          <span className="inline-flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-primary/60" />
            Lost? Browse our featured Fundraisings below.
          </span>
        </div>
      </div>
    </section>
  );
}
