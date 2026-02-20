"use client";

import { Dot, Tag } from "lucide-react";

export default function FundraiserMeta({
  organizer,
  createdAgo,
  category,
}: {
  organizer: string;
  createdAgo: string;
  category: string;
}) {
  return (
    <div className="space-y-3 text-sm">
      <div className="text-fg">
        <span className="font-medium">{organizer}</span> is organizing this
        fundraiser
      </div>

      <div className="h-px bg-border" />

      <div className="flex flex-wrap items-center gap-2 text-fg-muted">
        <span>{createdAgo}</span>
        <Dot className="h-4 w-4" />
        <span className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-3 py-1">
          <Tag className="h-3.5 w-3.5" />
          {category}
        </span>
      </div>

      <div className="h-px bg-border" />
    </div>
  );
}
