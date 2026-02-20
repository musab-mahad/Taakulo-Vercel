"use client";

export default function FundraiserBottomActions({
  onDonate,
  onShare,
}: {
  onDonate?: () => void;
  onShare?: () => void;
}) {
  return (
    <div className="lg:flex hidden flex-wrap items-center justify-center gap-4 pt-2">
      <button
        type="button"
        onClick={onDonate}
        className="min-w-[180px] rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white hover:opacity-95"
      >
        Donate
      </button>

      <button
        type="button"
        onClick={onShare}
        className="min-w-[180px] rounded-lg border border-primary bg-bg px-6 py-3 text-sm font-semibold text-primary hover:bg-primary-50"
      >
        Share
      </button>
    </div>
  );
}
