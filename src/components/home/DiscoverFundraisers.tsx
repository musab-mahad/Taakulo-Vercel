"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import FundraiserCard from "@/components/home/FundraiserCard";

import { getPublicFundraisers } from "@/store/fundraisers.store";

export default function DiscoverFundraisers() {
  const [list, setList] = useState<any[]>([]);

  useEffect(() => {
    setList(getPublicFundraisers());
  }, []);

  if (list.length === 0) return null;

  const big = list[0];
  const rest = list.slice(1, 5);

  return (
    <section>
      <h2 className="text-center text-2xl font-semibold">
        Discover Fundraisers
      </h2>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <Link href={`/fundraisers/${big.id}`} className="block">
          <FundraiserCard size="lg" item={mapToCard(big)} />
        </Link>

        <div className="grid gap-6 sm:grid-cols-2">
          {rest.map((x) => (
            <Link key={x.id} href={`/fundraisers/${x.id}`} className="block">
              <FundraiserCard item={mapToCard(x)} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function mapToCard(x: any) {
  return {
    id: x.id,
    title: x.title,
    raised: Number(x.raisedUsd || 0),
    goal: Number(x.goalUsd || 0),
    donations: Number(x.donationsCount || 0),
    image: x.coverDataUrl || x.media?.[0] || "https://picsum.photos/800/600",
  };
}
