import Link from "next/link";
import FundraiserCard from "../home/FundraiserCard";

export default function SearchResultsGrid({
  items = [],
  visible = 6,
  onLoadMore,
  canLoadMore,
}: {
  items: any[];
  visible: number;
  onLoadMore: () => void;
  canLoadMore: boolean;
}) {
  if (!items.length) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-10 text-center">
        <div className="text-lg font-semibold">No Fundraising found</div>
        <div className="mt-2 text-sm text-fg-muted">
          Try a different keyword or category.
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-6">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.slice(0, visible).map((item) => (
          <Link
            key={item.id}
            href={`/fundraisers/${item.id}`}
            className="block"
          >
            <FundraiserCard item={item} />
          </Link>
        ))}
      </div>

      <div className="grid place-items-center gap-2">
        {canLoadMore && (
          <button
            type="button"
            onClick={onLoadMore}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold hover:bg-muted"
          >
            Load More Fundraisings
          </button>
        )}

        <div className="text-xs text-fg-muted">
          Showing {Math.min(visible, items.length)} of {items.length} active
          fundraisings
        </div>
      </div>
    </div>
  );
}
