import { Search } from "lucide-react";

const CATS = [
  "All",
  "Medical",
  "Education",
  "Emergency",
  "Environment",
  "Family",
];

export default function SearchHero({
  q,
  setQ,
  category,
  setCategory,
  total,
}: {
  q: string;
  setQ: (v: string) => void;
  category: string;
  setCategory: (v: string) => void;
  total: number;
}) {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl lg:text-5xl font-extrabold tracking-tight">
          Explore Fundraising
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-fg-muted">
          Join a global community supporting life-changing causes. Every
          donation, no matter the size, makes a difference.
        </p>
        <p className="mt-1 text-xs text-fg-muted">
          {total} active fundraisings
        </p>
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-4">
        {/* Search input */}
        <div className="relative w-full max-w-xl">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by cause, name, or location..."
            className="h-12 w-full rounded-2xl border border-border bg-bg pl-11 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap gap-2">
          {CATS.map((c) => {
            const active = category === c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition
                  ${
                    active
                      ? "bg-primary text-white shadow-sm"
                      : "bg-surface text-fg-muted ring-1 ring-border hover:bg-muted"
                  }`}
              >
                {c}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
