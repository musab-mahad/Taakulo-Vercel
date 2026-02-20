"use client";

import { useMemo, useState } from "react";

function safeSrc(input: any): string {
  // string URL or data URL
  if (typeof input === "string" && input.trim()) return input;

  // Next/webpack asset imports sometimes look like { src: "..." }
  if (input && typeof input === "object" && typeof input.src === "string")
    return input.src;

  return "";
}

export default function FundraiserMainImage({
  src,
  alt,
}: {
  src: any; // <-- allow any to normalize
  alt: string;
}) {
  const [broken, setBroken] = useState(false);

  const finalSrc = useMemo(() => safeSrc(src), [src]);

  // fallback image if missing/broken
  const fallback = "https://picsum.photos/1200/700";

  return (
    <div className="overflow-hidden rounded-2xl bg-muted">
      <img
        src={broken || !finalSrc ? fallback : finalSrc}
        alt={alt}
        className="block h-[280px] w-full object-cover sm:h-[360px] md:h-[420px]"
        loading="lazy"
        onError={() => setBroken(true)}
      />
    </div>
  );
}
