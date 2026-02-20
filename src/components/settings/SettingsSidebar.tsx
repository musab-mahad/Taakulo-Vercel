"use client";

import { useMemo } from "react";
import type { LucideIcon } from "lucide-react";

const cx = (...a: Array<string | false | null | undefined>) =>
  a.filter(Boolean).join(" ");

export type SettingsTab = {
  id: string;
  label: string;
  icon: LucideIcon;
};

export default function SettingsSidebar({
  title,
  tabs,
  active,
  onPick,
}: {
  title: string;
  tabs: SettingsTab[];
  active: string;
  onPick: (next: string) => void;
}) {
  const activeTab = useMemo(
    () => tabs.find((t) => t.id === active),
    [tabs, active],
  );

  return (
    <aside className="rounded-2xl border border-border bg-surface shadow-sm">
      {/* Desktop header */}
      <div className="hidden lg:block border-b border-border px-5 py-4">
        <div className="text-lg font-semibold">{title}</div>
      </div>

      {/* Desktop menu */}
      <div className="hidden lg:block p-2">
        {tabs.map((t) => {
          const Icon = t.icon;
          const isActive = t.id === active;

          return (
            <button
              key={t.id}
              type="button"
              onClick={() => onPick(t.id)}
              className={cx(
                "flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition",
                isActive ? "bg-primary-50" : "hover:bg-muted",
              )}
            >
              <span
                className={cx(
                  "grid h-10 w-10 place-items-center rounded-xl ring-1",
                  isActive
                    ? "bg-primary/10 text-primary ring-primary/15"
                    : "bg-bg text-primary ring-border",
                )}
              >
                <Icon className="h-5 w-5" />
              </span>

              <span className={cx("font-semibold", isActive && "text-fg")}>
                {t.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Mobile sticky menu */}
      <div className="lg:hidden sticky top-16 z-10 border-b border-border bg-bg">
        <div className="px-4 py-3">
          <div className="text-base font-semibold">{title}</div>

          <div className="mt-3 -mx-2 overflow-x-auto no-scrollbar">
            <div className="flex w-max items-center gap-2 px-2 pr-6">
              {tabs.map((t) => {
                const Icon = t.icon;
                const isActive = t.id === active;

                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onPick(t.id)}
                    className={cx(
                      "shrink-0 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition",
                      isActive
                        ? "border-primary bg-primary-50 text-primary"
                        : "border-border bg-surface hover:bg-muted",
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>

          {activeTab ? (
            <div className="mt-2 text-sm text-fg-muted">
              <span className="font-semibold text-fg">{activeTab.label}</span>
            </div>
          ) : null}
        </div>

        <style>{`
          .no-scrollbar::-webkit-scrollbar{ display:none; }
          .no-scrollbar{ -ms-overflow-style:none; scrollbar-width:none; }
        `}</style>
      </div>
    </aside>
  );
}
