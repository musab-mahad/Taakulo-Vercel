"use client";

const cx = (...a: Array<string | false | null | undefined>) =>
  a.filter(Boolean).join(" ");

const items = [
  "Fundraiser Info",
  "Fundraiser Media",
  "Fundraiser Story",
  "Verify Fundraiser",
  "Others",
];

export default function StepsSidebar({
  active = 0,
  title,
}: {
  active?: number;
  title?: string;
}) {
  return (
    <aside className="rounded-2xl border border-border bg-surface">
      <div className="border-b border-border bg-muted/50 px-6 py-5 text-lg font-semibold">
        Fundraiser Steps
      </div>

      <div className="p-4">
        <div className="px-2 pb-4 text-sm text-fg-muted truncate">
          {title || "New fundraiser"}
        </div>

        <div className="space-y-2">
          {items.map((label, i) => {
            const isActive = i === active;
            return (
              <div
                key={label}
                className={cx(
                  "flex items-center gap-3 rounded-xl px-3 py-3",
                  isActive ? "bg-primary-50" : "hover:bg-muted",
                )}
              >
                <div
                  className={cx(
                    "grid h-9 w-9 place-items-center rounded-full border text-sm font-semibold",
                    isActive
                      ? "border-primary bg-primary text-white"
                      : "border-primary text-primary",
                  )}
                >
                  {i + 1}
                </div>

                <div className={cx("text-sm", isActive ? "font-semibold" : "")}>
                  {label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
