const cx = (...a: Array<string | false | null | undefined>) =>
  a.filter(Boolean).join(" ");

export default function FundraiserCard({
  item,
  size = "md",
}: {
  item: any;
  size?: "md" | "lg";
}) {
  const big = size === "lg";

  const goal = Number(item.goal || 0);
  const raised = Number(item.raised || 0);
  const percentage =
    goal > 0 ? Math.min(Math.round((raised / goal) * 100), 100) : 0;

  const formatMoney = (n: number) =>
    new Intl.NumberFormat("en-US").format(Number(n || 0));

  // ✅ fix: handle string OR imported asset object
  const imgSrc =
    typeof item.image === "string"
      ? item.image
      : item.image?.src || "https://picsum.photos/800/600";

  return (
    <article
      className={cx(
        "group overflow-hidden rounded-2xl border border-border bg-surface",
        "transition duration-300 hover:shadow-lg hover:-translate-y-1",
      )}
    >
      <div
        className={cx(
          "relative overflow-hidden",
          big ? "h-[280px]" : "h-[150px]",
        )}
      >
        <img
          src={imgSrc}
          alt={item.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
          draggable={false}
        />

        <div className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur">
          {item.donations} donations
        </div>
      </div>

      <div className="p-4">
        <div
          className={cx(
            "font-semibold leading-snug",
            big ? "text-base" : "text-sm",
          )}
        >
          {item.title}
        </div>

        <div className="mt-3 h-[4px] w-full rounded-full bg-primary-100">
          <div
            className="h-[4px] rounded-full bg-primary transition-all"
            style={{ width: `${percentage}%` }}
          />
        </div>

        <div className="mt-3 text-sm font-semibold">
          ${formatMoney(raised)} raised
        </div>
      </div>
    </article>
  );
}
