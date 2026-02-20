"use client";

import { useEffect, useMemo, useState } from "react";
import SearchHero from "@/components/search/SearchHero";
import SearchResultsGrid from "@/components/search/SearchResultsGrid";
import {
  getPublicFundraisers,
  onFundraisersChange,
} from "@/store/fundraisers.store";

function normalize(s: unknown) {
  return String(s || "")
    .toLowerCase()
    .trim();
}

function toCardModel(x: any) {
  const goal = Number(x.goalUsd || 0);
  const raised = Number(x.raisedUsd || 0);

  return {
    id: String(x.id),
    title: x.title || "Untitled fundraiser",
    raised,
    goal,
    donations: Number(x.donationsCount || x.donations?.length || 0),
    image: x.coverDataUrl || x.media?.[0] || "/placeholder.jpg",
    category: x.category || "All",
    location: x.location || "",
    story: x.story || "",
    organizer: x.createdByName || x.createdBy || "",
  };
}

export default function SearchPage() {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("All");
  const [visible, setVisible] = useState(6);
  const [all, setAll] = useState(() => getPublicFundraisers());

  // live updates (publish / approve / edit)
  useEffect(() => {
    const off = onFundraisersChange?.(() => {
      setAll(getPublicFundraisers());
    });
    return () => off?.();
  }, []);

  const cards = useMemo(() => all.map(toCardModel), [all]);

  const filtered = useMemo(() => {
    const qq = normalize(q);

    return cards.filter((x) => {
      const catOk =
        category === "All" || normalize(x.category) === normalize(category);

      if (!catOk) return false;
      if (!qq) return true;

      const hay = normalize(
        [x.title, x.location, x.category, x.organizer, x.story].join(" "),
      );

      return hay.includes(qq);
    });
  }, [cards, q, category]);

  // reset pagination on filter change
  useEffect(() => {
    setVisible(6);
  }, [q, category]);

  return (
    <section className="space-y-8">
      <SearchHero
        q={q}
        setQ={setQ}
        category={category}
        setCategory={setCategory}
        total={filtered.length}
      />

      <SearchResultsGrid
        items={filtered}
        visible={visible}
        canLoadMore={visible < filtered.length}
        onLoadMore={() => setVisible((v) => v + 6)}
      />
    </section>
  );
}
